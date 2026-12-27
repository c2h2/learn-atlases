"""Recompute the reference measurements and deterministic browser inputs.

Run this from a writable folder. Fixed protocol, final-step test, no search.
"""
import json
from pathlib import Path
import platform

import numpy as np

import harbour as h


def write_json(path, obj):
    Path(path).write_text(json.dumps(obj, allow_nan=False, separators=(",", ":")) + "\n",
                          encoding="utf-8")


def record():
    data = h.datasets()
    train = data["train"]
    small = h.subset(train, True)
    valid = data["valid"]
    full_model, full = h.train(train, valid)
    _, reduced = h.train(small, valid)
    probe = np.array([h.report(2, 2, 0, c) for c in range(4)])
    initial = h.initialise()
    measured = h.run(full_model, probe)
    def flag_probs(w):
        # Keep the four colour probabilities on their original 27-token scale.
        return h.run(w, probe)["prob"][:, 9, 7:11].round(10).tolist()
    results = {
        "python": platform.python_version(), "numpy": np.__version__, "seed": h.SEED,
        "batch": h.BATCH, "steps": h.UPDATES, "rate": h.RATE, "counts": list(map(len, data.values())),
        "parameters": sum(a.size for a in initial.values()),
        "full": full, "small": reduced, "attention": measured["attention"].round(9).tolist(),
        "probabilities": [flag_probs(initial), flag_probs(full_model)],
        "head_probes": [h.head_probe(full_model, probe, muted).tolist()
                        for muted in [(), (0,), (1,), (0, 1)]],
        "test": h.test_by_route(full_model, train, data["test"])
    }
    # No test labels or test feedback in the interactive training loop.
    session = {
        "words": h.WORDS, "train": train.tolist(), "valid": valid.tolist(),
        "small": small.tolist(), "steps": h.UPDATES, "batch": h.BATCH, "rate": h.RATE,
        "initial": {k: v.ravel().tolist() for k, v in initial.items()},
        "full_batches": h.batch_plan(len(train), h.SEED).tolist(),
        "small_batches": h.batch_plan(len(small), h.SEED).tolist()
    }
    write_json("measurements.json", results)
    write_json("session.json", session)
    print("Full training run", full[-1])
    print("Small training run", reduced[-1])
    print("Final held-out flag prediction", results["test"])


if __name__ == "__main__":
    record()
