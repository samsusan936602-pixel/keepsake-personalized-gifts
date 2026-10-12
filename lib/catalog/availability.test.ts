import test from "node:test";
import assert from "node:assert/strict";
import { getPurchasableVariant } from "./availability";

test("prefers the first available variant", () => {
  const result = getPurchasableVariant({
    id: "ring-1",
    price: 40,
    variants: [
      { id: "v1", title: "Gold", price: 40, available: false },
      { id: "v2", title: "Silver", price: 42, available: true },
    ],
  });

  assert.deepEqual(result, { id: "v2", title: "Silver", price: 42, available: true });
});

test("falls back to the first source variant when all flags are false", () => {
  const result = getPurchasableVariant({
    id: "mug-1",
    price: 22,
    variants: [{ id: "v1", title: "White", price: 22, available: false }],
  });

  assert.deepEqual(result, { id: "v1", title: "White", price: 22, available: false });
});

test("creates a one-size variant when the source has no variants", () => {
  const result = getPurchasableVariant({ id: "gift-1", price: 18, variants: [] });

  assert.deepEqual(result, { id: "gift-1-default", title: "One Size", price: 18, available: true });
});
