#!/usr/bin/env python3
"""Harbour reports. A small, inspectable causal language model in NumPy.

Run python harbour.py --help. All input reports are generated locally.
Shapes use B examples, T positions, D channels and H heads of width K.
The model deliberately uses float64 so we can audit the derivatives.
"""
import argparse
from itertools import product
import json
from pathlib import Path
import platform

import numpy as np

COLOURS = ("amber", "blue", "jade", "red")
PORTS = ("east", "north", "south", "west", "inner", "outer")
TIMES = ("dawn", "noon", "dusk", "night")
POSTS = ("one", "two", "three", "four", "five", "six")
WORDS = ("<bos>", "<eos>", "ferry", "via", "at", "post", "flag") + COLOURS + PORTS + TIMES + POSTS
ID = {word: i for i, word in enumerate(WORDS)}
T, D, H = 11, 16, 2
K = D // H
V = len(WORDS)
SEED = 17
BATCH = 24
UPDATES = 240
RATE = 0.009
BETAS = (0.9, 0.98)
PARAMS = ("embed", "position", "n1", "q", "k", "v", "out", "n2", "up", "down", "n3", "readout")


def report(port, post, time, colour):
    """IDs are zero based. Row 9, 'flag', must predict the colour at column 10."""
    words = ("<bos>", "ferry", COLOURS[colour], "via", PORTS[port], "at", TIMES[time],
             "post", POSTS[post], "flag", COLOURS[colour], "<eos>")
    return [ID[w] for w in words]


def datasets():
    """Split by route BEFORE using the clock or the colour to make variants."""
    parts = {"train": [], "valid": [], "test": []}
    for p, s in product(range(6), repeat=2):
        residue = (p + s) % 6
        split = "test" if residue == 5 else "valid" if residue == 4 else "train"
        for t, c in product(range(4), repeat=2):
            parts[split].append(report(p, s, t, c))
    return {k: np.asarray(v, dtype=np.int64) for k, v in parts.items()}


def subset(train, small):
    """Use one fixed, mixed selection for the deliberate overfitting trial."""
    return train[np.random.default_rng(101).permutation(len(train))[:12]] if small else train


def initialise(seed=SEED):
    rng = np.random.default_rng(seed)
    def normal(rows, cols, scale):
        return rng.standard_normal((rows, cols)) * scale
    w = {"embed": normal(V, D, 0.2), "position": normal(T, D, 0.2), "n1": np.ones(D)}
    for name in ("q", "k", "v", "out"):
        w[name] = normal(D, D, 0.18)
    w.update(n2=np.ones(D), up=normal(D, 2 * D, 0.18),
             down=normal(2 * D, D, 0.13), n3=np.ones(D), readout=normal(D, V, 0.18))
    return w


def rms(x, gain):
    inv = 1.0 / np.sqrt(np.mean(x * x, axis=-1, keepdims=True) + 1e-5)
    z = x * inv
    def backward(dy):
        dz = dy * gain
        dx = inv * (dz - z * np.mean(dz * z, axis=-1, keepdims=True))
        return dx, np.sum(dy * z, axis=(0, 1))
    return z * gain, backward


def heads(x):
    return x.reshape(len(x), T, H, K).transpose(0, 2, 1, 3)


def join(x):
    return x.transpose(0, 2, 1, 3).reshape(len(x), T, D)


def transpose(x):
    return x.swapaxes(-1, -2)


def softmax(x):
    z = x - np.max(x, axis=-1, keepdims=True)
    exp = np.exp(z)
    return exp / np.sum(exp, axis=-1, keepdims=True)


def weight_grad(x, dy):
    """Sum position and sample contributions to a shared linear map."""
    return x.reshape(-1, x.shape[-1]).T @ dy.reshape(-1, dy.shape[-1])


def run(w, rows, grad=False):
    """Teacher-forced next-word predictions with a full backward pass on request."""
    x, targets = rows[:, :-1], rows[:, 1:]
    assert x.shape == (len(rows), T)
    h = w["embed"][x] + w["position"]
    a, back1 = rms(h, w["n1"])
    q, k, v = [heads(a @ w[name]) for name in ("q", "k", "v")]
    scores = q @ transpose(k) / np.sqrt(K)
    future = np.triu(np.ones((T, T), dtype=bool), k=1)
    scores[:, :, future] = -np.inf
    attention = softmax(scores)
    context = join(attention @ v)
    residual = h + context @ w["out"]
    b, back2 = rms(residual, w["n2"])
    hidden = np.tanh(b @ w["up"])
    final, back3 = rms(residual + hidden @ w["down"], w["n3"])
    logits = final @ w["readout"]
    logits -= logits.max(axis=-1, keepdims=True)
    log_prob = logits - np.log(np.exp(logits).sum(axis=-1, keepdims=True))
    prob = np.exp(log_prob)
    b_idx, t_idx = np.arange(len(rows))[:, None], np.arange(T)
    nll = -log_prob[b_idx, t_idx, targets]
    loss = nll.mean()
    if not grad:
        return {"loss": float(loss), "nll": nll, "prob": prob, "attention": attention}

    # Backpropagate the scalar mean loss. Each residual creates two gradient paths.
    g = {}
    dl = prob.copy()
    dl[b_idx, t_idx, targets] -= 1
    dl /= targets.size
    g["readout"] = weight_grad(final, dl)
    df, g["n3"] = back3(dl @ w["readout"].T)
    g["down"] = weight_grad(hidden, df)
    dhidden = (df @ w["down"].T) * (1 - hidden * hidden)
    g["up"] = weight_grad(b, dhidden)
    dr, g["n2"] = back2(dhidden @ w["up"].T)
    dr += df
    g["out"] = weight_grad(context, dr)
    dc = heads(dr @ w["out"].T)
    dv = transpose(attention) @ dc
    da = dc @ transpose(v)
    ds = attention * (da - np.sum(da * attention, axis=-1, keepdims=True))
    # Masked entries have zero attention, therefore zero score derivative.
    dq = (ds @ k) / np.sqrt(K)
    dk = (transpose(ds) @ q) / np.sqrt(K)
    dnorm = np.zeros_like(a)
    for name, derivative in zip(("q", "k", "v"), (dq, dk, dv)):
        d = join(derivative)
        g[name] = weight_grad(a, d)
        dnorm += d @ w[name].T
    dh, g["n1"] = back1(dnorm)
    dh += dr
    g["position"] = dh.sum(axis=0)
    g["embed"] = np.zeros_like(w["embed"])
    np.add.at(g["embed"], x, dh)  # repeated IDs must accumulate
    return float(loss), g


def empty_moments(w):
    return {k: np.zeros_like(v) for k, v in w.items()}


def update(w, grad, first, second, step, rate=RATE):
    """Adam. The counter starts at one, immediately after evaluating the first batch."""
    b1, b2 = BETAS
    for name in PARAMS:
        g = grad[name]
        first[name] *= b1
        first[name] += (1 - b1) * g
        second[name] *= b2
        second[name] += (1 - b2) * g * g
        corrected = first[name] / (1 - b1 ** step)
        scale = np.sqrt(second[name] / (1 - b2 ** step)) + 1e-8
        w[name] -= rate * corrected / scale


def batch_plan(length, seed):
    # Independent of the initial weights. Row indices are sampled with replacement.
    rng = np.random.default_rng(seed + 1)
    return rng.integers(0, length, size=(UPDATES, BATCH))


def metrics(w, rows):
    state = run(w, rows)
    hits = state["prob"][:, 9].argmax(axis=-1) == rows[:, 10]
    return {"loss": state["loss"], "copy": float(hits.mean()),
            "position": state["nll"].mean(axis=0).tolist(),
            "flag_loss": float(state["nll"][:, 9].mean())}


def head_probe(w, rows, muted=()):
    """Row-9 distribution with chosen head outputs removed for this forward pass.

    Each head supplies K rows of the output projection. Zeroing that row block
    is equivalent to zeroing the head before projecting the joined context.
    The original weights, input and other heads remain unaffected.
    """
    out = w["out"].copy()
    for j in muted:
        if j not in range(H):
            raise ValueError("Unknown attention head")
        out[j*K:(j+1)*K, :] = 0
    return run(dict(w, out=out), rows)["prob"][:, 9, :]


def train(train_rows, valid, seed=SEED, steps=UPDATES, rate=RATE, resume=None, save=None):
    w = initialise(seed)
    m, v = empty_moments(w), empty_moments(w)
    start = 0
    if resume:
        with np.load(resume, allow_pickle=False) as ck:
            if (int(ck["seed"]) != seed or float(ck["rate"]) != rate
                    or not np.array_equal(ck["training_rows"], train_rows)):
                raise ValueError("Checkpoint needs the original seed, rate and training rows in order.")
            start = int(ck["step"])
            if not 0 <= start <= steps:
                raise ValueError("Requested final update precedes the checkpoint.")
            for group, prefix in [(w, "w_"), (m, "m_"), (v, "v_")]:
                for name in PARAMS:
                    group[name][...] = ck[prefix + name]
    schedule = batch_plan(len(train_rows), seed)
    history = []
    for step in range(start, steps + 1):
        if step > start:
            rows = train_rows[schedule[step - 1]]
            loss, gradients = run(w, rows, grad=True)
            if not np.isfinite(loss):
                raise FloatingPointError(f"Non-finite loss at step {step}")
            update(w, gradients, m, v, step, rate)
        if step == start or step % 10 == 0 or step == steps:
            history.append({"step": step, "train": metrics(w, train_rows), "valid": metrics(w, valid)})
    if save:
        arrays = {prefix + name: arr for group, prefix in [(w, "w_"), (m, "m_"), (v, "v_")]
                  for name, arr in group.items()}
        np.savez(save, seed=seed, rate=rate, step=steps, training_rows=train_rows, **arrays)
    return w, history


def test_by_route(w, train_rows, test_rows):
    """Call only after fixing the experiment. Port p occurs with post 5-p on test."""
    after_flag = train_rows[train_rows[:, 9] == ID["flag"], 10]
    bigram = int(np.argmax(np.bincount(after_flag, minlength=V)))
    # A single most frequent token is the independent unigram prediction.
    unigram = int(np.argmax(np.bincount(train_rows[:, 1:].ravel(), minlength=V)))
    scores = []
    for p in range(6):
        rows = test_rows[test_rows[:, 4] == ID[PORTS[p]]]
        pred = run(w, rows)["prob"][:, 9].argmax(axis=-1)
        true = rows[:, 10]
        scores.append({"port": p, "post": 5 - p, "n": len(rows),
                       "model": int((pred == true).sum()),
                       "bigram": int((bigram == true).sum()),
                       "unigram": int((unigram == true).sum())})
    return scores


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--seed", type=int, default=SEED)
    parser.add_argument("--steps", type=int, default=UPDATES, help="final update, including saved steps")
    parser.add_argument("--rate", type=float, default=RATE)
    parser.add_argument("--small", action="store_true", help="train on 12 fixed rows")
    parser.add_argument("--save", type=Path, help="write a checkpoint to PATH.npz")
    parser.add_argument("--resume", type=Path, help="read an existing .npz checkpoint")
    parser.add_argument("--test", action="store_true", help="score the reserved split after fixing the run")
    parser.add_argument("--log", type=Path, help="write metrics as JSON")
    args = parser.parse_args()
    if not 0 <= args.steps <= UPDATES or args.seed < 0 or not 0 < args.rate <= 1:
        parser.error(f"Use a non-negative seed, 0–{UPDATES} updates and a rate in (0, 1].")
    data = datasets()
    train_rows = subset(data["train"], args.small)
    w, history = train(train_rows, data["valid"], args.seed, args.steps, args.rate, args.resume, args.save)
    record = {"python": platform.python_version(), "numpy": np.__version__,
              "seed": args.seed, "steps": args.steps, "rate": args.rate,
              "examples": len(train_rows), "validation": len(data["valid"]),
              "parameters": sum(a.size for a in w.values()), "batch": BATCH, "history": history}
    print("updates  train NLL  valid NLL  valid flag accuracy")
    for obs in history:
        print(f"{obs['step']:7}  {obs['train']['loss']:9.5f}  {obs['valid']['loss']:9.5f}  "
              f"{obs['valid']['copy']:19.2%}")
    if args.test:
        record["test"] = test_by_route(w, train_rows, data["test"])
        print("Held-out flag hits per route:", record["test"])
    if args.log:
        args.log.write_text(json.dumps(record, indent=2, allow_nan=False) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
