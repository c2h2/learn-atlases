"""Run with python -m unittest -v from this directory."""
import tempfile
from pathlib import Path
import unittest

import numpy as np

import harbour as h


class HarbourChecks(unittest.TestCase):
    def setUp(self):
        self.data = h.datasets()
        self.train = self.data["train"]
        self.w = h.initialise()

    def test_splits_and_baselines(self):
        self.assertEqual([a.shape for a in self.data.values()], [(384, 12), (96, 12), (96, 12)])
        self.assertEqual(len({tuple(r) for a in self.data.values() for r in a}), 576)
        routes = [set(map(tuple, a[:, [4, 8]])) for a in self.data.values()]
        self.assertEqual([len(s) for s in routes], [24, 6, 6])
        self.assertEqual(sum(map(len, routes)), len(set.union(*routes)))
        for rows in self.data.values():
            np.testing.assert_array_equal(rows[:, 2], rows[:, 10])
        scores = h.test_by_route(self.w, self.train, self.data["test"])
        self.assertTrue(all(s["n"] == 16 and s["bigram"] == 4 and s["unigram"] == 0 for s in scores))

    def test_mask_and_normalisation(self):
        rows = self.train[:6].copy()
        a = h.run(self.w, rows)
        np.testing.assert_allclose(a["prob"].sum(-1), 1.0)
        np.testing.assert_allclose(a["attention"].sum(-1), 1.0)
        np.testing.assert_array_equal(np.triu(a["attention"], k=1), 0)
        rows[:, 10] = h.ID["via"]
        b = h.run(self.w, rows)
        np.testing.assert_allclose(a["prob"][:, :10], b["prob"][:, :10], rtol=0, atol=1e-13)
        self.assertFalse(np.allclose(a["prob"][:, 10], b["prob"][:, 10]))

    def test_probe_without_heads(self):
        rows = np.array([h.report(2, 2, 0, c) for c in range(4)])
        original = self.w["out"].copy()
        base = h.run(self.w, rows)["prob"][:, 9]
        np.testing.assert_allclose(h.head_probe(self.w, rows), base)
        for j in range(h.H):
            one = h.head_probe(self.w, rows, (j,))
            self.assertFalse(np.allclose(one, base))
            np.testing.assert_allclose(one.sum(-1), 1.0)
        neither = h.head_probe(self.w, rows, (0, 1))
        np.testing.assert_allclose(neither, np.repeat(neither[:1], 4, axis=0))
        np.testing.assert_array_equal(self.w["out"], original)
        with self.assertRaises(ValueError):
            h.head_probe(self.w, rows, (h.H,))
        scores = h.metrics(self.w, rows)
        self.assertAlmostEqual(np.mean(scores["position"]), scores["loss"])
        self.assertAlmostEqual(scores["position"][9], scores["flag_loss"])

    def test_gradient_every_tensor(self):
        rows = self.train[[0, 19, 117, 372]]
        loss, gradients = h.run(self.w, rows, grad=True)
        self.assertTrue(np.isfinite(loss))
        self.assertEqual(set(gradients), set(self.w))
        self.assertEqual(sum(a.size for a in self.w.values()), 3136)
        eps = 1e-5
        rng = np.random.default_rng(726)
        for k in self.w:
            base = self.w[k].copy()
            directions = [rng.normal(size=base.shape) for _ in range(3)]
            # Also probe one coordinate with a high signal-to-noise ratio.
            unit = np.zeros_like(base)
            unit.flat[np.abs(gradients[k]).argmax()] = 1.0
            for direction in [unit, *directions]:
                direction /= np.linalg.norm(direction)
                self.w[k] = base + eps * direction
                plus = h.run(self.w, rows)["loss"]
                self.w[k] = base - eps * direction
                minus = h.run(self.w, rows)["loss"]
                self.w[k] = base
                numeric = (plus - minus) / (2 * eps)
                analytic = (gradients[k] * direction).sum()
                np.testing.assert_allclose(analytic, numeric, rtol=2e-5, atol=3e-9, err_msg=k)

    def test_resume(self):
        valid = self.data["valid"]
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "trial.npz"
            h.train(self.train, valid, steps=7, save=path)
            resumed, history = h.train(self.train, valid, steps=19, resume=path)
            uninterrupted, expected = h.train(self.train, valid, steps=19)
            for name in h.PARAMS:
                np.testing.assert_array_equal(resumed[name], uninterrupted[name])
            self.assertEqual(history[-1], expected[-1])
            for opts in ({"rate": 0.1}, {"seed": 7}, {"steps": 6}):
                with self.assertRaises(ValueError):
                    h.train(self.train, valid, resume=path, **opts)
            with self.assertRaises(ValueError):
                h.train(self.train[::-1], valid, resume=path)

    def test_learning(self):
        _, history = h.train(self.train, self.data["valid"], steps=60)
        self.assertLess(history[-1]["valid"]["loss"], history[0]["valid"]["loss"] * 0.5)
        self.assertGreater(history[-1]["valid"]["copy"], 0.5)


if __name__ == "__main__":
    unittest.main()
