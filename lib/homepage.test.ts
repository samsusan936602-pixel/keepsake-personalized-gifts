import test from "node:test";
import assert from "node:assert/strict";
import { getGiftPaths } from "./homepage";

test("returns the four selected category slugs", () => {
  const result = getGiftPaths([
    { categorySlug: "custom-jewelry", images: ["https://cdn.shopify.com/jewelry.jpg"] },
  ]);

  assert.deepEqual(result.map((item) => item.slug), ["custom-jewelry", "accessories", "home-decor", "photo-gifts"]);
  assert.equal(result[0].image, "https://cdn.shopify.com/jewelry.jpg");
});
