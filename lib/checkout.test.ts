import test from "node:test";
import assert from "node:assert/strict";
import { checkoutSteps, paymentUnavailableMessage } from "./checkout";

test("keeps payment between shipping and review", () => {
  assert.deepEqual(checkoutSteps, ["Contact", "Shipping", "Payment", "Review"]);
});

test("uses explicit unavailable payment copy", () => {
  assert.equal(paymentUnavailableMessage, "Payments are temporarily unavailable. No payment will be processed.");
});
