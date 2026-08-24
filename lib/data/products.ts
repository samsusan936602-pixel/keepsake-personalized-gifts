export interface ProductVariant { id: string; title: string; price: number; available: boolean; }
export interface Review { id: string; author: string; rating: number; date: string; title: string; body: string; verified: boolean; }
export interface Product { id: string; title: string; slug: string; sku: string; description: string; longDescription: string; price: number; images: string[]; category: string; categorySlug: string; tags: string[]; rating: number; reviewCount: number; variants: ProductVariant[]; materials: string[]; specs: Record<string, string>; shippingInfo: string; returnsInfo: string; reviews: Review[]; }
export const products: Product[] = [
  {
    "id": "personalized-stationery-set-cats-6",
    "title": "Pets Personalized Stationery - Cat 6",
    "slug": "personalized-stationery-set-cats-6",
    "description": "Pets Personalized Stationery - Cat 6",
    "longDescription": "Pets Personalized Stationery - Cat 6",
    "price": 70,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM106-01-R.jpg?v=1762269143",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM106-icon_57670b43-b269-4535-a437-90421b078d7d.jpg?v=1747060068"
    ],
    "category": "Custom Stationery",
    "categorySlug": "stationery",
    "tags": [
      "Cards & Stationery",
      "Cat",
      "Cats & Dogs",
      "Desk & Stationery",
      "DropShip",
      "Non-DropShip",
      "Personalize It",
      "promotions-exclusion",
      "Stationery Sets"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "personalized-stationery-set-cats-6-v1",
        "title": "Cat 6 / 20",
        "price": 70,
        "available": true
      },
      {
        "id": "personalized-stationery-set-cats-6-v2",
        "title": "Cat 6 / 40",
        "price": 110,
        "available": true
      },
      {
        "id": "personalized-stationery-set-cats-6-v3",
        "title": "Cat 6 / 60",
        "price": 150,
        "available": true
      },
      {
        "id": "personalized-stationery-set-cats-6-v4",
        "title": "Cat 6 / 80",
        "price": 190,
        "available": true
      },
      {
        "id": "personalized-stationery-set-cats-6-v5",
        "title": "Cat 6 / 100",
        "price": 230,
        "available": true
      },
      {
        "id": "personalized-stationery-set-cats-6-v6",
        "title": "Cat 6 / 200",
        "price": 380,
        "available": true
      }
    ],
    "materials": [
      "110lb Cardstock"
    ],
    "specs": {
      "Paper": "110lb cardstock",
      "Print": "Digital / Letterpress",
      "Finish": "Matte",
      "Set": "10 cards per set",
      "Personalization": "Custom name and address"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-STA-0001"
  },
  {
    "id": "personalized-stationery-set-cats-8",
    "title": "Pets Personalized Stationery - Cat 8",
    "slug": "personalized-stationery-set-cats-8",
    "description": "Pets Personalized Stationery - Cat 8",
    "longDescription": "Pets Personalized Stationery - Cat 8",
    "price": 70,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM108-01-R.jpg?v=1762269143",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM108-icon_7cc50e54-ce5b-4b19-ae06-f752ed201e24.jpg?v=1747060104"
    ],
    "category": "Custom Stationery",
    "categorySlug": "stationery",
    "tags": [
      "Cards & Stationery",
      "Cat",
      "Cats & Dogs",
      "Desk & Stationery",
      "DropShip",
      "Non-DropShip",
      "Personalize It",
      "promotions-exclusion",
      "Stationery Sets"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "personalized-stationery-set-cats-8-v1",
        "title": "Cat 8 / 20",
        "price": 70,
        "available": true
      },
      {
        "id": "personalized-stationery-set-cats-8-v2",
        "title": "Cat 8 / 40",
        "price": 110,
        "available": true
      },
      {
        "id": "personalized-stationery-set-cats-8-v3",
        "title": "Cat 8 / 60",
        "price": 150,
        "available": true
      },
      {
        "id": "personalized-stationery-set-cats-8-v4",
        "title": "Cat 8 / 80",
        "price": 190,
        "available": true
      },
      {
        "id": "personalized-stationery-set-cats-8-v5",
        "title": "Cat 8 / 100",
        "price": 230,
        "available": true
      },
      {
        "id": "personalized-stationery-set-cats-8-v6",
        "title": "Cat 8 / 200",
        "price": 380,
        "available": true
      }
    ],
    "materials": [
      "110lb Cardstock"
    ],
    "specs": {
      "Paper": "110lb cardstock",
      "Print": "Digital / Letterpress",
      "Finish": "Matte",
      "Set": "10 cards per set",
      "Personalization": "Custom name and address"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-STA-0002"
  },
  {
    "id": "personalized-stationery-set-dogs-7",
    "title": "Pets Personalized Stationery - Dog 7",
    "slug": "personalized-stationery-set-dogs-7",
    "description": "Pets Personalized Stationery - Dog 7",
    "longDescription": "Pets Personalized Stationery - Dog 7",
    "price": 70,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM096-01-R.jpg?v=1762269141",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM096-icon_f28694bd-4e58-432d-9621-421d544c4058.jpg?v=1747060132"
    ],
    "category": "Custom Stationery",
    "categorySlug": "stationery",
    "tags": [
      "Cards & Stationery",
      "Cats & Dogs",
      "Desk & Stationery",
      "DropShip",
      "Non-DropShip",
      "Personalize It",
      "promotions-exclusion",
      "Stationery Sets"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "personalized-stationery-set-dogs-7-v1",
        "title": "Dog 7 / 20",
        "price": 70,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-7-v2",
        "title": "Dog 7 / 40",
        "price": 110,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-7-v3",
        "title": "Dog 7 / 60",
        "price": 150,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-7-v4",
        "title": "Dog 7 / 80",
        "price": 190,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-7-v5",
        "title": "Dog 7 / 100",
        "price": 230,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-7-v6",
        "title": "Dog 7 / 200",
        "price": 380,
        "available": true
      }
    ],
    "materials": [
      "110lb Cardstock"
    ],
    "specs": {
      "Paper": "110lb cardstock",
      "Print": "Digital / Letterpress",
      "Finish": "Matte",
      "Set": "10 cards per set",
      "Personalization": "Custom name and address"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-STA-0003"
  },
  {
    "id": "personalized-stationery-set-dogs-10",
    "title": "Pets Personalized Stationery - Dog 10",
    "slug": "personalized-stationery-set-dogs-10",
    "description": "Pets Personalized Stationery - Dog 10",
    "longDescription": "Pets Personalized Stationery - Dog 10",
    "price": 70,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM099-01-R.jpg?v=1762269141",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM099-icon_dfccb308-19d9-4a24-a1e0-218c484866b1.jpg?v=1747060160"
    ],
    "category": "Custom Stationery",
    "categorySlug": "stationery",
    "tags": [
      "Cards & Stationery",
      "Cats & Dogs",
      "Desk & Stationery",
      "DropShip",
      "Non-DropShip",
      "Personalize It",
      "promotions-exclusion",
      "Stationery Sets"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "personalized-stationery-set-dogs-10-v1",
        "title": "Dog 10 / 20",
        "price": 70,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-10-v2",
        "title": "Dog 10 / 40",
        "price": 110,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-10-v3",
        "title": "Dog 10 / 60",
        "price": 150,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-10-v4",
        "title": "Dog 10 / 80",
        "price": 190,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-10-v5",
        "title": "Dog 10 / 100",
        "price": 230,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-10-v6",
        "title": "Dog 10 / 200",
        "price": 380,
        "available": true
      }
    ],
    "materials": [
      "110lb Cardstock"
    ],
    "specs": {
      "Paper": "110lb cardstock",
      "Print": "Digital / Letterpress",
      "Finish": "Matte",
      "Set": "10 cards per set",
      "Personalization": "Custom name and address"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-STA-0004"
  },
  {
    "id": "personalized-stationery-set-dogs-9",
    "title": "Pets Personalized Stationery - Dog 9",
    "slug": "personalized-stationery-set-dogs-9",
    "description": "Pets Personalized Stationery - Dog 9",
    "longDescription": "Pets Personalized Stationery - Dog 9",
    "price": 70,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM098-01-R.jpg?v=1762269140",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM098-icon_9b5136ed-5773-40a7-8920-28d303f19ea2.jpg?v=1747060203"
    ],
    "category": "Custom Stationery",
    "categorySlug": "stationery",
    "tags": [
      "Cards & Stationery",
      "Cats & Dogs",
      "Desk & Stationery",
      "DropShip",
      "Non-DropShip",
      "Personalize It",
      "promotions-exclusion",
      "Stationery Sets"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "personalized-stationery-set-dogs-9-v1",
        "title": "Dog 9 / 20",
        "price": 70,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-9-v2",
        "title": "Dog 9 / 40",
        "price": 110,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-9-v3",
        "title": "Dog 9 / 60",
        "price": 150,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-9-v4",
        "title": "Dog 9 / 80",
        "price": 190,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-9-v5",
        "title": "Dog 9 / 100",
        "price": 230,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-9-v6",
        "title": "Dog 9 / 200",
        "price": 380,
        "available": true
      }
    ],
    "materials": [
      "110lb Cardstock"
    ],
    "specs": {
      "Paper": "110lb cardstock",
      "Print": "Digital / Letterpress",
      "Finish": "Matte",
      "Set": "10 cards per set",
      "Personalization": "Custom name and address"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-STA-0005"
  },
  {
    "id": "personalized-stationery-set-dogs-5",
    "title": "Pets Personalized Stationery - Dog 5",
    "slug": "personalized-stationery-set-dogs-5",
    "description": "Pets Personalized Stationery - Dog 5",
    "longDescription": "Pets Personalized Stationery - Dog 5",
    "price": 70,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM094-01-R.jpg?v=1762269140",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM094-icon_3db28de7-8336-4e5c-9ea4-62b8cae1d63f.jpg?v=1747060230"
    ],
    "category": "Custom Stationery",
    "categorySlug": "stationery",
    "tags": [
      "Cards & Stationery",
      "Cats & Dogs",
      "Desk & Stationery",
      "DropShip",
      "Non-DropShip",
      "Personalize It",
      "promotions-exclusion",
      "Stationery Sets"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "personalized-stationery-set-dogs-5-v1",
        "title": "Dog 5 / 20",
        "price": 70,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-5-v2",
        "title": "Dog 5 / 40",
        "price": 110,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-5-v3",
        "title": "Dog 5 / 60",
        "price": 150,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-5-v4",
        "title": "Dog 5 / 80",
        "price": 190,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-5-v5",
        "title": "Dog 5 / 100",
        "price": 230,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-5-v6",
        "title": "Dog 5 / 200",
        "price": 380,
        "available": true
      }
    ],
    "materials": [
      "110lb Cardstock"
    ],
    "specs": {
      "Paper": "110lb cardstock",
      "Print": "Digital / Letterpress",
      "Finish": "Matte",
      "Set": "10 cards per set",
      "Personalization": "Custom name and address"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-STA-0006"
  },
  {
    "id": "personalized-stationery-set-cats-7",
    "title": "Pets Personalized Stationery - Cat 7",
    "slug": "personalized-stationery-set-cats-7",
    "description": "Pets Personalized Stationery - Cat 7",
    "longDescription": "Pets Personalized Stationery - Cat 7",
    "price": 70,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM107-01-R.jpg?v=1762269138",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM107-icon_530b0c9e-3e15-4cde-9ea5-5704207cc9f9.jpg?v=1747060256"
    ],
    "category": "Custom Stationery",
    "categorySlug": "stationery",
    "tags": [
      "Cards & Stationery",
      "Cat",
      "Cats & Dogs",
      "Desk & Stationery",
      "DropShip",
      "Non-DropShip",
      "Personalize It",
      "promotions-exclusion",
      "Stationery Sets"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "personalized-stationery-set-cats-7-v1",
        "title": "Cat 7 / 20",
        "price": 70,
        "available": true
      },
      {
        "id": "personalized-stationery-set-cats-7-v2",
        "title": "Cat 7 / 40",
        "price": 110,
        "available": true
      },
      {
        "id": "personalized-stationery-set-cats-7-v3",
        "title": "Cat 7 / 60",
        "price": 150,
        "available": true
      },
      {
        "id": "personalized-stationery-set-cats-7-v4",
        "title": "Cat 7 / 80",
        "price": 190,
        "available": true
      },
      {
        "id": "personalized-stationery-set-cats-7-v5",
        "title": "Cat 7 / 100",
        "price": 230,
        "available": true
      },
      {
        "id": "personalized-stationery-set-cats-7-v6",
        "title": "Cat 7 / 200",
        "price": 380,
        "available": true
      }
    ],
    "materials": [
      "110lb Cardstock"
    ],
    "specs": {
      "Paper": "110lb cardstock",
      "Print": "Digital / Letterpress",
      "Finish": "Matte",
      "Set": "10 cards per set",
      "Personalization": "Custom name and address"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-STA-0007"
  },
  {
    "id": "personalized-stationery-set-cats-1",
    "title": "Pets Personalized Stationery - Cat 1",
    "slug": "personalized-stationery-set-cats-1",
    "description": "Pets Personalized Stationery - Cat 1",
    "longDescription": "Pets Personalized Stationery - Cat 1",
    "price": 70,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM101-01-R.jpg?v=1762269139",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM101-icon_ae70e855-968f-4f6c-96f3-1ebfce411731.jpg?v=1747060287"
    ],
    "category": "Custom Stationery",
    "categorySlug": "stationery",
    "tags": [
      "Animal Lover",
      "Cards & Stationery",
      "Cat",
      "Cats & Dogs",
      "Desk & Stationery",
      "DropShip",
      "Holiday Gifts",
      "Non-DropShip",
      "Personalize It",
      "Personalized Flat Notes"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "personalized-stationery-set-cats-1-v1",
        "title": "Cat 1 / 20",
        "price": 70,
        "available": true
      },
      {
        "id": "personalized-stationery-set-cats-1-v2",
        "title": "Cat 1 / 40",
        "price": 110,
        "available": true
      },
      {
        "id": "personalized-stationery-set-cats-1-v3",
        "title": "Cat 1 / 60",
        "price": 150,
        "available": true
      },
      {
        "id": "personalized-stationery-set-cats-1-v4",
        "title": "Cat 1 / 80",
        "price": 190,
        "available": true
      },
      {
        "id": "personalized-stationery-set-cats-1-v5",
        "title": "Cat 1 / 100",
        "price": 230,
        "available": true
      },
      {
        "id": "personalized-stationery-set-cats-1-v6",
        "title": "Cat 1 / 200",
        "price": 380,
        "available": true
      }
    ],
    "materials": [
      "110lb Cardstock"
    ],
    "specs": {
      "Paper": "110lb cardstock",
      "Print": "Digital / Letterpress",
      "Finish": "Matte",
      "Set": "10 cards per set",
      "Personalization": "Custom name and address"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-STA-0008"
  },
  {
    "id": "personalized-stationery-set-dogs-4",
    "title": "Pets Personalized Stationery - Dog 4",
    "slug": "personalized-stationery-set-dogs-4",
    "description": "Pets Personalized Stationery - Dog 4",
    "longDescription": "Pets Personalized Stationery - Dog 4",
    "price": 70,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM093-01-R.jpg?v=1762269137",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM093-icon_e8b1ffed-2244-4a92-86ab-128bcb1d9cab.jpg?v=1747060321"
    ],
    "category": "Custom Stationery",
    "categorySlug": "stationery",
    "tags": [
      "Cards & Stationery",
      "Cats & Dogs",
      "Desk & Stationery",
      "DropShip",
      "Non-DropShip",
      "Personalize It",
      "promotions-exclusion",
      "Stationery Sets"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "personalized-stationery-set-dogs-4-v1",
        "title": "Dog 4 / 20",
        "price": 70,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-4-v2",
        "title": "Dog 4 / 40",
        "price": 110,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-4-v3",
        "title": "Dog 4 / 60",
        "price": 150,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-4-v4",
        "title": "Dog 4 / 80",
        "price": 190,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-4-v5",
        "title": "Dog 4 / 100",
        "price": 230,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-4-v6",
        "title": "Dog 4 / 200",
        "price": 380,
        "available": true
      }
    ],
    "materials": [
      "110lb Cardstock"
    ],
    "specs": {
      "Paper": "110lb cardstock",
      "Print": "Digital / Letterpress",
      "Finish": "Matte",
      "Set": "10 cards per set",
      "Personalization": "Custom name and address"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-STA-0009"
  },
  {
    "id": "personalized-stationery-set-dogs-1",
    "title": "Pets Personalized Stationery - Dog 1",
    "slug": "personalized-stationery-set-dogs-1",
    "description": "Pets Personalized Stationery - Dog 1",
    "longDescription": "Pets Personalized Stationery - Dog 1",
    "price": 70,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM090-01-R.jpg?v=1762269137",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM090-icon_a4f19f09-74e5-4cc6-8f80-d67f8ae94778.jpg?v=1747060354"
    ],
    "category": "Custom Stationery",
    "categorySlug": "stationery",
    "tags": [
      "Animal Lover",
      "Cards & Stationery",
      "Cats & Dogs",
      "Desk & Stationery",
      "DropShip",
      "Holiday Gifts",
      "Non-DropShip",
      "Personalize It",
      "Personalized Flat Notes",
      "promotions-exclusion"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "personalized-stationery-set-dogs-1-v1",
        "title": "Dog 1 / 20",
        "price": 70,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-1-v2",
        "title": "Dog 1 / 40",
        "price": 110,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-1-v3",
        "title": "Dog 1 / 60",
        "price": 150,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-1-v4",
        "title": "Dog 1 / 80",
        "price": 190,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-1-v5",
        "title": "Dog 1 / 100",
        "price": 230,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-1-v6",
        "title": "Dog 1 / 200",
        "price": 380,
        "available": true
      }
    ],
    "materials": [
      "110lb Cardstock"
    ],
    "specs": {
      "Paper": "110lb cardstock",
      "Print": "Digital / Letterpress",
      "Finish": "Matte",
      "Set": "10 cards per set",
      "Personalization": "Custom name and address"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-STA-0010"
  },
  {
    "id": "personalized-stationery-set-dogs-11",
    "title": "Pets Personalized Stationery - Dog 11",
    "slug": "personalized-stationery-set-dogs-11",
    "description": "Pets Personalized Stationery - Dog 11",
    "longDescription": "Pets Personalized Stationery - Dog 11",
    "price": 70,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM100-01-R.jpg?v=1762269136",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM100-icon_2ed06b21-70f3-426b-8c85-90facfc17b14.jpg?v=1747060380"
    ],
    "category": "Custom Stationery",
    "categorySlug": "stationery",
    "tags": [
      "Cards & Stationery",
      "Cats & Dogs",
      "Desk & Stationery",
      "DropShip",
      "Non-DropShip",
      "Personalize It",
      "promotions-exclusion",
      "Stationery Sets"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "personalized-stationery-set-dogs-11-v1",
        "title": "Dog 11 / 20",
        "price": 70,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-11-v2",
        "title": "Dog 11 / 40",
        "price": 110,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-11-v3",
        "title": "Dog 11 / 60",
        "price": 150,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-11-v4",
        "title": "Dog 11 / 80",
        "price": 190,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-11-v5",
        "title": "Dog 11 / 100",
        "price": 230,
        "available": true
      },
      {
        "id": "personalized-stationery-set-dogs-11-v6",
        "title": "Dog 11 / 200",
        "price": 380,
        "available": true
      }
    ],
    "materials": [
      "110lb Cardstock"
    ],
    "specs": {
      "Paper": "110lb cardstock",
      "Print": "Digital / Letterpress",
      "Finish": "Matte",
      "Set": "10 cards per set",
      "Personalization": "Custom name and address"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-STA-0011"
  },
  {
    "id": "personalized-stationery-set-lobster",
    "title": "Animals Personalized Stationery  - Lobster",
    "slug": "personalized-stationery-set-lobster",
    "description": "Animals Personalized Stationery  - Lobster",
    "longDescription": "Animals Personalized Stationery  - Lobster",
    "price": 70,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM111-01-R.jpg?v=1762268676",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM111-icon_a8b485d7-d304-4aab-939d-f3c9374557a4.jpg?v=1747060411"
    ],
    "category": "Custom Stationery",
    "categorySlug": "stationery",
    "tags": [
      "Cards & Stationery",
      "Desk & Stationery",
      "DropShip",
      "Non-DropShip",
      "Personalize It",
      "Personalized Flat Notes",
      "promotions-exclusion",
      "Seaside",
      "Stationery Sets",
      "Summer Classics"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "personalized-stationery-set-lobster-v1",
        "title": "Lobster / 20",
        "price": 70,
        "available": true
      },
      {
        "id": "personalized-stationery-set-lobster-v2",
        "title": "Lobster / 40",
        "price": 110,
        "available": true
      },
      {
        "id": "personalized-stationery-set-lobster-v3",
        "title": "Lobster / 60",
        "price": 150,
        "available": true
      },
      {
        "id": "personalized-stationery-set-lobster-v4",
        "title": "Lobster / 80",
        "price": 190,
        "available": true
      },
      {
        "id": "personalized-stationery-set-lobster-v5",
        "title": "Lobster / 100",
        "price": 230,
        "available": true
      },
      {
        "id": "personalized-stationery-set-lobster-v6",
        "title": "Lobster / 200",
        "price": 380,
        "available": true
      }
    ],
    "materials": [
      "110lb Cardstock"
    ],
    "specs": {
      "Paper": "110lb cardstock",
      "Print": "Digital / Letterpress",
      "Finish": "Matte",
      "Set": "10 cards per set",
      "Personalization": "Custom name and address"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-STA-0012"
  },
  {
    "id": "personalized-stationery-set-flamingo",
    "title": "Animals Personalized Stationery  - Flamingo",
    "slug": "personalized-stationery-set-flamingo",
    "description": "Animals Personalized Stationery  - Flamingo",
    "longDescription": "Animals Personalized Stationery  - Flamingo",
    "price": 70,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM112-01-R_4f551972-03d4-4996-aa1c-5d2d01f3eba8.jpg?v=1762268676",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM112-icon_5260818a-2d3e-4aac-8117-25fd6260bd85.jpg?v=1747171354"
    ],
    "category": "Custom Stationery",
    "categorySlug": "stationery",
    "tags": [
      "Cards & Stationery",
      "Desk & Stationery",
      "DropShip",
      "Non-DropShip",
      "Personalize It",
      "Personalized Flat Notes",
      "promotions-exclusion",
      "Stationery Sets"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "personalized-stationery-set-flamingo-v1",
        "title": "Flamingo / 20",
        "price": 70,
        "available": true
      },
      {
        "id": "personalized-stationery-set-flamingo-v2",
        "title": "Flamingo / 40",
        "price": 110,
        "available": true
      },
      {
        "id": "personalized-stationery-set-flamingo-v3",
        "title": "Flamingo / 60",
        "price": 150,
        "available": true
      },
      {
        "id": "personalized-stationery-set-flamingo-v4",
        "title": "Flamingo / 80",
        "price": 190,
        "available": true
      },
      {
        "id": "personalized-stationery-set-flamingo-v5",
        "title": "Flamingo / 100",
        "price": 230,
        "available": true
      },
      {
        "id": "personalized-stationery-set-flamingo-v6",
        "title": "Flamingo / 200",
        "price": 380,
        "available": true
      }
    ],
    "materials": [
      "110lb Cardstock"
    ],
    "specs": {
      "Paper": "110lb cardstock",
      "Print": "Digital / Letterpress",
      "Finish": "Matte",
      "Set": "10 cards per set",
      "Personalization": "Custom name and address"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-STA-0013"
  },
  {
    "id": "personalized-stationery-set-canoe",
    "title": "Activities Personalized Stationery  - Canoe",
    "slug": "personalized-stationery-set-canoe",
    "description": "Activities Personalized Stationery  - Canoe",
    "longDescription": "Activities Personalized Stationery  - Canoe",
    "price": 70,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM078-01-R.jpg?v=1762268674",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM078-icon_273e18d2-24e2-4221-9e42-6365342e2b80.jpg?v=1747060474"
    ],
    "category": "Custom Stationery",
    "categorySlug": "stationery",
    "tags": [
      "Cards & Stationery",
      "Desk & Stationery",
      "DropShip",
      "Non-DropShip",
      "Personalize It",
      "Personalized Flat Notes",
      "promotions-exclusion",
      "Stationery Sets"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "personalized-stationery-set-canoe-v1",
        "title": "Canoe / 20",
        "price": 70,
        "available": true
      },
      {
        "id": "personalized-stationery-set-canoe-v2",
        "title": "Canoe / 40",
        "price": 110,
        "available": true
      },
      {
        "id": "personalized-stationery-set-canoe-v3",
        "title": "Canoe / 60",
        "price": 150,
        "available": true
      },
      {
        "id": "personalized-stationery-set-canoe-v4",
        "title": "Canoe / 80",
        "price": 190,
        "available": true
      },
      {
        "id": "personalized-stationery-set-canoe-v5",
        "title": "Canoe / 100",
        "price": 230,
        "available": true
      },
      {
        "id": "personalized-stationery-set-canoe-v6",
        "title": "Canoe / 200",
        "price": 380,
        "available": true
      }
    ],
    "materials": [
      "110lb Cardstock"
    ],
    "specs": {
      "Paper": "110lb cardstock",
      "Print": "Digital / Letterpress",
      "Finish": "Matte",
      "Set": "10 cards per set",
      "Personalization": "Custom name and address"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-STA-0014"
  },
  {
    "id": "personalized-stationery-set-paris",
    "title": "Travel Personalized Stationery  - Paris",
    "slug": "personalized-stationery-set-paris",
    "description": "Travel Personalized Stationery  - Paris",
    "longDescription": "Travel Personalized Stationery  - Paris",
    "price": 70,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM089-01-R.jpg?v=1762268674",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM089-icon_86a51fc1-c3dd-4a40-b332-c66cdb2305e2.jpg?v=1747060527"
    ],
    "category": "Custom Stationery",
    "categorySlug": "stationery",
    "tags": [
      "Cards & Stationery",
      "Desk & Stationery",
      "DropShip",
      "Gifts",
      "Gifts for the Traveler",
      "Non-DropShip",
      "Personalize It",
      "Personalized Flat Notes",
      "promotions-exclusion",
      "Stationery Sets"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "personalized-stationery-set-paris-v1",
        "title": "Paris / 20",
        "price": 70,
        "available": true
      },
      {
        "id": "personalized-stationery-set-paris-v2",
        "title": "Paris / 40",
        "price": 110,
        "available": true
      },
      {
        "id": "personalized-stationery-set-paris-v3",
        "title": "Paris / 60",
        "price": 150,
        "available": true
      },
      {
        "id": "personalized-stationery-set-paris-v4",
        "title": "Paris / 80",
        "price": 190,
        "available": true
      },
      {
        "id": "personalized-stationery-set-paris-v5",
        "title": "Paris / 100",
        "price": 230,
        "available": true
      },
      {
        "id": "personalized-stationery-set-paris-v6",
        "title": "Paris / 200",
        "price": 380,
        "available": true
      }
    ],
    "materials": [
      "110lb Cardstock"
    ],
    "specs": {
      "Paper": "110lb cardstock",
      "Print": "Digital / Letterpress",
      "Finish": "Matte",
      "Set": "10 cards per set",
      "Personalization": "Custom name and address"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-STA-0015"
  },
  {
    "id": "personalized-stationery-set-alligator",
    "title": "Animals Personalized Stationery  - Alligator",
    "slug": "personalized-stationery-set-alligator",
    "description": "Animals Personalized Stationery  - Alligator",
    "longDescription": "Animals Personalized Stationery  - Alligator",
    "price": 70,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM113-01-R.jpg?v=1762268673",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/CSM113-icon_ba7a7f9c-f418-411d-849b-1694a9192f02.jpg?v=1747065451"
    ],
    "category": "Custom Stationery",
    "categorySlug": "stationery",
    "tags": [
      "Cards & Stationery",
      "Desk & Stationery",
      "DropShip",
      "Non-DropShip",
      "Personalize It",
      "Personalized Flat Notes",
      "promotions-exclusion",
      "Stationery Sets"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "personalized-stationery-set-alligator-v1",
        "title": "Alligator / 20",
        "price": 70,
        "available": true
      },
      {
        "id": "personalized-stationery-set-alligator-v2",
        "title": "Alligator / 40",
        "price": 110,
        "available": true
      },
      {
        "id": "personalized-stationery-set-alligator-v3",
        "title": "Alligator / 60",
        "price": 150,
        "available": true
      },
      {
        "id": "personalized-stationery-set-alligator-v4",
        "title": "Alligator / 80",
        "price": 190,
        "available": true
      },
      {
        "id": "personalized-stationery-set-alligator-v5",
        "title": "Alligator / 100",
        "price": 230,
        "available": true
      },
      {
        "id": "personalized-stationery-set-alligator-v6",
        "title": "Alligator / 200",
        "price": 380,
        "available": true
      }
    ],
    "materials": [
      "110lb Cardstock"
    ],
    "specs": {
      "Paper": "110lb cardstock",
      "Print": "Digital / Letterpress",
      "Finish": "Matte",
      "Set": "10 cards per set",
      "Personalization": "Custom name and address"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-STA-0016"
  },
  {
    "id": "sticky-notes-delphine",
    "title": "Sticky Notes - Delphine",
    "slug": "sticky-notes-delphine",
    "description": "Leave a sweet note with this pad of 50 die-cut sticky notes, bordered in charming Delphine blooms.",
    "longDescription": "Leave a sweet note with this pad of 50 die-cut sticky notes, bordered in charming Delphine blooms.",
    "price": 10,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/NPH005-01.jpg?v=1762268748",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/NPH005-02.jpg?v=1741367774",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/NPH005-03.jpg?v=1741367774"
    ],
    "category": "Custom Stationery",
    "categorySlug": "stationery",
    "tags": [
      "Dahlia",
      "gemma",
      "Holiday Gifts",
      "Mainline",
      "Sale Allowed",
      "Sticky Notes",
      "Stocking Stuffer"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "sticky-notes-delphine-v1",
        "title": "Delphine",
        "price": 10,
        "available": true
      }
    ],
    "materials": [
      "110lb Cardstock"
    ],
    "specs": {
      "Paper": "110lb cardstock",
      "Print": "Digital / Letterpress",
      "Finish": "Matte",
      "Set": "10 cards per set",
      "Personalization": "Custom name and address"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-STA-0017"
  },
  {
    "id": "flower-shop-thank-you-cards-boxed-set",
    "title": "Flower Shop Thank You Cards - Boxed Set",
    "slug": "flower-shop-thank-you-cards-boxed-set",
    "description": "Our collection of thoughtful thank-you cards offer a beautiful way to show your appreciation. A blank interior lets your handwritten note take center stage.",
    "longDescription": "Our collection of thoughtful thank-you cards offer a beautiful way to show your appreciation. A blank interior lets your handwritten note take center stage.",
    "price": 28,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/gct068-01.jpg?v=1762200199",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/gct068-02.jpg?v=1716920975"
    ],
    "category": "Custom Stationery",
    "categorySlug": "stationery",
    "tags": [
      "Assorted Card Box",
      "Best Seller",
      "Cards & Occasion Best Seller",
      "Cards & Occasions",
      "Desk & Stationery",
      "Greeting Cards",
      "imported",
      "Mainline",
      "Non-Drop Ship",
      "Non-DropShip"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "flower-shop-thank-you-cards-boxed-set-v1",
        "title": "Boxed set of 8",
        "price": 28,
        "available": true
      }
    ],
    "materials": [
      "110lb Cardstock"
    ],
    "specs": {
      "Paper": "110lb cardstock",
      "Print": "Digital / Letterpress",
      "Finish": "Matte",
      "Set": "10 cards per set",
      "Personalization": "Custom name and address"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-STA-0018"
  },
  {
    "id": "disco-birthday-cards-boxed-set",
    "title": "Disco Birthday Cards - Boxed Set",
    "slug": "disco-birthday-cards-boxed-set",
    "description": "Send your fondest birthday wishes with our Disco Birthday greeting card.",
    "longDescription": "Send your fondest birthday wishes with our Disco Birthday greeting card.",
    "price": 28,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/gcb050-01_8de26354-3e58-42f6-9fa5-a5fb184b2d68.jpg?v=1775746953",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/gcb050-02_1553800c-355d-4d70-9732-fc5306a1a903.jpg?v=1775746953"
    ],
    "category": "Custom Stationery",
    "categorySlug": "stationery",
    "tags": [
      "Assorted Card Box",
      "Birthday Card",
      "Cards & Occasions",
      "Cards & Stationery",
      "Desk & Stationery",
      "Greeting Cards",
      "imported",
      "Mainline",
      "Non-Drop Ship",
      "Non-DropShip"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "disco-birthday-cards-boxed-set-v1",
        "title": "Boxed set of 8",
        "price": 28,
        "available": true
      }
    ],
    "materials": [
      "110lb Cardstock"
    ],
    "specs": {
      "Paper": "110lb cardstock",
      "Print": "Digital / Letterpress",
      "Finish": "Matte",
      "Set": "10 cards per set",
      "Personalization": "Custom name and address"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-STA-0019"
  },
  {
    "id": "apple-thank-you-cards-boxed-set",
    "title": "Apple Thank You Cards - Boxed Set",
    "slug": "apple-thank-you-cards-boxed-set",
    "description": "Our collection of thoughtful thank-you cards offers a beautiful way to show your appreciation. A blank interior lets your handwritten note take center stage.",
    "longDescription": "Our collection of thoughtful thank-you cards offers a beautiful way to show your appreciation. A blank interior lets your handwritten note take center stage.",
    "price": 28,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/GCT076-01.jpg?v=1762269234",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/GCT076-02.jpg?v=1752087753"
    ],
    "category": "Custom Stationery",
    "categorySlug": "stationery",
    "tags": [
      "Assorted Card Box",
      "Cards & Occasions",
      "Cards & Stationery",
      "Desk & Stationery",
      "Fall 2025 Desk",
      "Greeting Cards",
      "Mainline",
      "Non-Drop Ship",
      "Non-DropShip",
      "promotions-exclusion"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "apple-thank-you-cards-boxed-set-v1",
        "title": "Boxed set of 8",
        "price": 28,
        "available": true
      }
    ],
    "materials": [
      "110lb Cardstock"
    ],
    "specs": {
      "Paper": "110lb cardstock",
      "Print": "Digital / Letterpress",
      "Finish": "Matte",
      "Set": "10 cards per set",
      "Personalization": "Custom name and address"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-STA-0020"
  },
  {
    "id": "birthday-girl-birthday-cards-boxed-set",
    "title": "Birthday Girl Birthday Cards - Boxed Set",
    "slug": "birthday-girl-birthday-cards-boxed-set",
    "description": "Send your favorite someone a thoughtful message with one of our festive greeting cards. A blank interior lets your handwritten note take center stage.",
    "longDescription": "Send your favorite someone a thoughtful message with one of our festive greeting cards. A blank interior lets your handwritten note take center stage.",
    "price": 28,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/gcb042-01_2bb7b594-66a7-45c1-a390-05c1c1d2b2d2.jpg?v=1775746954",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/gcb042-02_3245eb43-d228-4cb0-842f-f94755f10810.jpg?v=1775746954"
    ],
    "category": "Custom Stationery",
    "categorySlug": "stationery",
    "tags": [
      "Assorted Card Box",
      "Birthday Card",
      "Birthday Girl",
      "Cards & Occasions",
      "Cards & Stationery",
      "Desk & Stationery",
      "Greeting Cards",
      "imported",
      "Mainline",
      "Non-Drop Ship"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "birthday-girl-birthday-cards-boxed-set-v1",
        "title": "Boxed set of 8",
        "price": 28,
        "available": true
      }
    ],
    "materials": [
      "110lb Cardstock"
    ],
    "specs": {
      "Paper": "110lb cardstock",
      "Print": "Digital / Letterpress",
      "Finish": "Matte",
      "Set": "10 cards per set",
      "Personalization": "Custom name and address"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-STA-0021"
  },
  {
    "id": "groovy-birthday-cards-boxed-set",
    "title": "Groovy Birthday Cards - Boxed Set",
    "slug": "groovy-birthday-cards-boxed-set",
    "description": "Send a thoughtful message with one of our birthday greeting cards. A blank interior lets your handwritten note take center stage.",
    "longDescription": "Send a thoughtful message with one of our birthday greeting cards. A blank interior lets your handwritten note take center stage.",
    "price": 28,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/gcb072-01_bf97166e-fec0-49e1-bdb0-0b9247abea18.jpg?v=1775746956",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/gcb072-02_4d1532c5-bfac-4967-8a07-75c6f97e7d13.jpg?v=1775746956"
    ],
    "category": "Custom Stationery",
    "categorySlug": "stationery",
    "tags": [
      "Assorted Card Box",
      "Birthday Card",
      "Cards & Occasions",
      "Cards & Stationery",
      "Desk & Stationery",
      "Greeting Cards",
      "imported",
      "Mainline",
      "Non-Drop Ship",
      "Non-DropShip"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "groovy-birthday-cards-boxed-set-v1",
        "title": "Boxed set of 8",
        "price": 28,
        "available": true
      }
    ],
    "materials": [
      "110lb Cardstock"
    ],
    "specs": {
      "Paper": "110lb cardstock",
      "Print": "Digital / Letterpress",
      "Finish": "Matte",
      "Set": "10 cards per set",
      "Personalization": "Custom name and address"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-STA-0022"
  },
  {
    "id": "shark-birthday-cards-boxed-set",
    "title": "Shark Birthday Cards - Boxed Set",
    "slug": "shark-birthday-cards-boxed-set",
    "description": "Send your favorite someone a thoughtful message with one of our birthday greeting cards. A blank interior lets your handwritten note take center stage.",
    "longDescription": "Send your favorite someone a thoughtful message with one of our birthday greeting cards. A blank interior lets your handwritten note take center stage.",
    "price": 28,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/gcxb070-01_1_837c6034-7f5f-4cd5-b8f8-38343fc61240.jpg?v=1775746952",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/gcxb070-02_1_4e4c5527-7234-487e-b2da-3791e812bc97.jpg?v=1775746952"
    ],
    "category": "Custom Stationery",
    "categorySlug": "stationery",
    "tags": [
      "Assorted Card Box",
      "Birthday Card",
      "Cards & Occasions",
      "Cards & Stationery",
      "Desk & Stationery",
      "Greeting Cards",
      "imported",
      "Mainline",
      "Non-Drop Ship",
      "Non-DropShip"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shark-birthday-cards-boxed-set-v1",
        "title": "Boxed set of 8",
        "price": 28,
        "available": true
      }
    ],
    "materials": [
      "110lb Cardstock"
    ],
    "specs": {
      "Paper": "110lb cardstock",
      "Print": "Digital / Letterpress",
      "Finish": "Matte",
      "Set": "10 cards per set",
      "Personalization": "Custom name and address"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-STA-0023"
  },
  {
    "id": "birthday-boot-birthday-cards-boxed-set",
    "title": "Birthday Boot Birthday Cards - Boxed Set",
    "slug": "birthday-boot-birthday-cards-boxed-set",
    "description": "Send your favorite someone a thoughtful message with one of our birthday greeting cards. A blank interior lets your handwritten note take center stage.",
    "longDescription": "Send your favorite someone a thoughtful message with one of our birthday greeting cards. A blank interior lets your handwritten note take center stage.",
    "price": 28,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/gcb086-01_7993fd92-b759-4301-aae5-3595f3efb467.jpg?v=1775746952",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/gcb086-02_348064bc-ce7f-423a-a849-02b892a8cdd5.jpg?v=1775746952"
    ],
    "category": "Custom Stationery",
    "categorySlug": "stationery",
    "tags": [
      "Assorted Card Box",
      "Birthday Card",
      "Cards & Occasions",
      "Cards & Stationery",
      "Desk & Stationery",
      "Greeting Cards",
      "imported",
      "Mainline",
      "Non-Drop Ship",
      "Non-DropShip"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "birthday-boot-birthday-cards-boxed-set-v1",
        "title": "Boxed set of 8",
        "price": 28,
        "available": true
      }
    ],
    "materials": [
      "110lb Cardstock"
    ],
    "specs": {
      "Paper": "110lb cardstock",
      "Print": "Digital / Letterpress",
      "Finish": "Matte",
      "Set": "10 cards per set",
      "Personalization": "Custom name and address"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-STA-0024"
  },
  {
    "id": "fiesta-birthday-cards-boxed-set",
    "title": "Fiesta Birthday Cards - Boxed Set",
    "slug": "fiesta-birthday-cards-boxed-set",
    "description": "Send your favorite someone a thoughtful message with one of our birthday greeting cards. A blank interior lets your handwritten note take center stage.",
    "longDescription": "Send your favorite someone a thoughtful message with one of our birthday greeting cards. A blank interior lets your handwritten note take center stage.",
    "price": 28,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/gcb067-01-r_93df35fa-935a-40ef-930c-e3f02b4f5422.jpg?v=1775746954",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/gcb067-02-r_b5539eb7-852f-4297-ba5b-15b6af272689.jpg?v=1775746954"
    ],
    "category": "Custom Stationery",
    "categorySlug": "stationery",
    "tags": [
      "Assorted Card Box",
      "Birthday Card",
      "Cards & Occasion Best Seller",
      "Cards & Occasions",
      "Cards & Stationery",
      "Desk & Stationery",
      "Fiesta Birthday",
      "Greeting Cards",
      "imported",
      "Mainline"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "fiesta-birthday-cards-boxed-set-v1",
        "title": "Boxed set of 8",
        "price": 28,
        "available": true
      }
    ],
    "materials": [
      "110lb Cardstock"
    ],
    "specs": {
      "Paper": "110lb cardstock",
      "Print": "Digital / Letterpress",
      "Finish": "Matte",
      "Set": "10 cards per set",
      "Personalization": "Custom name and address"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-STA-0025"
  },
  {
    "id": "layer-cake-birthday-cards-boxed-set",
    "title": "Layer Cake Birthday Cards - Boxed Set",
    "slug": "layer-cake-birthday-cards-boxed-set",
    "description": "Send your favorite someone a thoughtful message with one of our birthday greeting cards. A blank interior lets your handwritten note take center stage.",
    "longDescription": "Send your favorite someone a thoughtful message with one of our birthday greeting cards. A blank interior lets your handwritten note take center stage.",
    "price": 28,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/gcb060-01_c9312735-7ec9-4ba7-823c-6f5738794670.jpg?v=1775746952",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/gcb060-02_9d04b671-9011-4d0d-b998-d32efc746f20.jpg?v=1775746952"
    ],
    "category": "Custom Stationery",
    "categorySlug": "stationery",
    "tags": [
      "Assorted Card Box",
      "Birthday Card",
      "Cards & Occasion Best Seller",
      "Cards & Occasions",
      "Cards & Stationery",
      "Desk & Stationery",
      "Greeting Cards",
      "imported",
      "Mainline",
      "Non-Drop Ship"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "layer-cake-birthday-cards-boxed-set-v1",
        "title": "Boxed set of 8",
        "price": 28,
        "available": true
      }
    ],
    "materials": [
      "110lb Cardstock"
    ],
    "specs": {
      "Paper": "110lb cardstock",
      "Print": "Digital / Letterpress",
      "Finish": "Matte",
      "Set": "10 cards per set",
      "Personalization": "Custom name and address"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-STA-0026"
  },
  {
    "id": "carnival-birthday-cards-boxed-set",
    "title": "Carnival Birthday Cards - Boxed Set",
    "slug": "carnival-birthday-cards-boxed-set",
    "description": "Send your favorite someone a thoughtful message with one of our birthday greeting cards. A blank interior lets your handwritten note take center stage.",
    "longDescription": "Send your favorite someone a thoughtful message with one of our birthday greeting cards. A blank interior lets your handwritten note take center stage.",
    "price": 28,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/GCB109-01_8541c4b8-8cbb-4bf3-ac51-8be5237a5986.jpg?v=1775746952",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/GCB109-02_0c209ff1-ea64-4b11-8978-06c3a7a7e478.jpg?v=1775746952"
    ],
    "category": "Custom Stationery",
    "categorySlug": "stationery",
    "tags": [
      "Assorted Card Box",
      "Birthday Card",
      "Cards & Occasions",
      "Cards & Stationery",
      "Desk & Stationery",
      "Greeting Cards",
      "Mainline",
      "Non-Drop Ship",
      "Non-DropShip",
      "Sale Allowed"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "carnival-birthday-cards-boxed-set-v1",
        "title": "Boxed Set of 8",
        "price": 28,
        "available": true
      }
    ],
    "materials": [
      "110lb Cardstock"
    ],
    "specs": {
      "Paper": "110lb cardstock",
      "Print": "Digital / Letterpress",
      "Finish": "Matte",
      "Set": "10 cards per set",
      "Personalization": "Custom name and address"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-STA-0027"
  },
  {
    "id": "rosette-birthday-cards-boxed-set",
    "title": "Rosette Birthday Cards - Boxed Set",
    "slug": "rosette-birthday-cards-boxed-set",
    "description": "Send a thoughtful message with one of our birthday greeting cards. A blank interior lets your handwritten note take center stage.",
    "longDescription": "Send a thoughtful message with one of our birthday greeting cards. A blank interior lets your handwritten note take center stage.",
    "price": 28,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/GCB111-01_b8ff06f0-2c66-475f-b80b-c87045964d7c.jpg?v=1775746953",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/GCB111-02_5ce24f45-bd30-4401-b513-8ca433615fc6.jpg?v=1775746953"
    ],
    "category": "Custom Stationery",
    "categorySlug": "stationery",
    "tags": [
      "Assorted Card Box",
      "Birthday Card",
      "Cards & Occasions",
      "Cards & Stationery",
      "Country Home",
      "Desk & Stationery",
      "Fall 2025 Desk",
      "Greeting Cards",
      "Mainline",
      "promotions-exclusion"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "rosette-birthday-cards-boxed-set-v1",
        "title": "Boxed Set of 8",
        "price": 28,
        "available": true
      }
    ],
    "materials": [
      "110lb Cardstock"
    ],
    "specs": {
      "Paper": "110lb cardstock",
      "Print": "Digital / Letterpress",
      "Finish": "Matte",
      "Set": "10 cards per set",
      "Personalization": "Custom name and address"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-STA-0028"
  },
  {
    "id": "cake-slice-birthday-cards-boxed-set",
    "title": "Cake Slice Birthday Cards - Boxed Set",
    "slug": "cake-slice-birthday-cards-boxed-set",
    "description": "Send your favorite someone a thoughtful message with one of our birthday greeting cards. A blank interior lets your handwritten note take center stage.",
    "longDescription": "Send your favorite someone a thoughtful message with one of our birthday greeting cards. A blank interior lets your handwritten note take center stage.",
    "price": 28,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/gcb073-01_ac31bf91-cb92-4cc9-84b5-3828986183c3.jpg?v=1775746956",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/gcb073-02_ecc0b4ee-8fd5-429e-a1e8-60c8c1515333.jpg?v=1775746956"
    ],
    "category": "Custom Stationery",
    "categorySlug": "stationery",
    "tags": [
      "Assorted Card Box",
      "Birthday Card",
      "Cards & Occasion Best Seller",
      "Cards & Occasions",
      "Cards & Stationery",
      "Desk & Stationery",
      "Greeting Cards",
      "imported",
      "Mainline",
      "Non-Drop Ship"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "cake-slice-birthday-cards-boxed-set-v1",
        "title": "Boxed set of 8",
        "price": 28,
        "available": true
      }
    ],
    "materials": [
      "110lb Cardstock"
    ],
    "specs": {
      "Paper": "110lb cardstock",
      "Print": "Digital / Letterpress",
      "Finish": "Matte",
      "Set": "10 cards per set",
      "Personalization": "Custom name and address"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-STA-0029"
  },
  {
    "id": "ditsy-dahlia-thank-you-cards-boxed-set",
    "title": "Ditsy Dahlia Thank You Cards - Boxed Set",
    "slug": "ditsy-dahlia-thank-you-cards-boxed-set",
    "description": "Our collection of thoughtful thank-you cards offer a beautiful way to show your appreciation. A blank interior lets your handwritten note take center stage.",
    "longDescription": "Our collection of thoughtful thank-you cards offer a beautiful way to show your appreciation. A blank interior lets your handwritten note take center stage.",
    "price": 28,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/GCT073-01_0ea66df8-2f58-403d-b882-9651ddb6a533.jpg?v=1775746961",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/GCT073-02_b8caab99-a4e6-464a-9e0d-9993430589dd.jpg?v=1775746961"
    ],
    "category": "Custom Stationery",
    "categorySlug": "stationery",
    "tags": [
      "Assorted Card Box",
      "Cards & Occasions",
      "Cards & Stationery",
      "Dahlia",
      "Desk & Stationery",
      "Greeting Cards",
      "Mainline",
      "Non-Drop Ship",
      "Non-DropShip",
      "Sale Allowed"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "ditsy-dahlia-thank-you-cards-boxed-set-v1",
        "title": "Boxed Set of 8",
        "price": 28,
        "available": true
      }
    ],
    "materials": [
      "110lb Cardstock"
    ],
    "specs": {
      "Paper": "110lb cardstock",
      "Print": "Digital / Letterpress",
      "Finish": "Matte",
      "Set": "10 cards per set",
      "Personalization": "Custom name and address"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-STA-0030"
  },
  {
    "id": "cupcake-kit-americana",
    "title": "Cupcake Kit - Americana",
    "slug": "cupcake-kit-americana",
    "description": "This summer, our Americana cupcake kit makes homemade treats all the more special. The kit contains 24 assorted gingham cupcake liners and 24 cherry toppers.",
    "longDescription": "This summer, our Americana cupcake kit makes homemade treats all the more special. The kit contains 24 assorted gingham cupcake liners and 24 cherry toppers.",
    "price": 18,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PSN004-01_7e88cbc9-3f03-4e58-a57b-ba8eab045733.jpg?v=1776365901",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/2026.044280.jpg?v=1777481943",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/2026.044283.jpg?v=1777481943",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/2026.044515.jpg?v=1777481943",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PSN004-02.jpg?v=1776365901"
    ],
    "category": "Personalized Drinkware",
    "categorySlug": "drinkware",
    "tags": [
      "5/1 Americana",
      "Americana",
      "Cards & Occasions",
      "Cherries",
      "Gifts",
      "Gifts for the Hostess",
      "Hostess",
      "Mainline",
      "Party Supplies",
      "Summer Classics"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "cupcake-kit-americana-v1",
        "title": "Americana",
        "price": 18,
        "available": true
      }
    ],
    "materials": [
      "Ceramic"
    ],
    "specs": {
      "Material": "Ceramic",
      "Capacity": "12-20 oz",
      "Dishwasher Safe": "Yes (top rack)",
      "Microwave Safe": "Varies by product",
      "Personalization": "Laser engraved or printed"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-DRI-0001"
  },
  {
    "id": "porcelain-mug-pink-hydrangea",
    "title": "Porcelain Mug - Pink Hydrangea",
    "slug": "porcelain-mug-pink-hydrangea",
    "description": "Delicate pink hydrangeas and a forest green handle and rim make this porcelain mug an everyday favorite.",
    "longDescription": "Delicate pink hydrangeas and a forest green handle and rim make this porcelain mug an everyday favorite.",
    "price": 24,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/MUG029-01_db3fa274-ef73-4e58-b9d3-da6b040c0559.jpg?v=1776366399",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PinkHydrangea-PorcelainMug-Styled_1.jpg?v=1781218842",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/MUG029-03.jpg?v=1776697552",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/MUG029-04.jpg?v=1776697552",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/MUG029-02.jpg?v=1776697552"
    ],
    "category": "Personalized Drinkware",
    "categorySlug": "drinkware",
    "tags": [
      "5/1 Americana",
      "Drinkware",
      "Gifts",
      "Gifts for Mom",
      "Gifts Under $25",
      "Kitchen & Dining",
      "Mainline",
      "Mug",
      "sets: Everyday"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "porcelain-mug-pink-hydrangea-v1",
        "title": "Pink Hydrangea",
        "price": 24,
        "available": true
      }
    ],
    "materials": [
      "Ceramic"
    ],
    "specs": {
      "Material": "Ceramic",
      "Capacity": "12-20 oz",
      "Dishwasher Safe": "Yes (top rack)",
      "Microwave Safe": "Varies by product",
      "Personalization": "Laser engraved or printed"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-DRI-0002"
  },
  {
    "id": "cupcake-birthday-cards-boxed-set",
    "title": "Cupcake Birthday Cards - Boxed Set",
    "slug": "cupcake-birthday-cards-boxed-set",
    "description": "Send your favorite someone a thoughtful message with one of our birthday greeting cards. A blank interior lets your handwritten note take center stage.",
    "longDescription": "Send your favorite someone a thoughtful message with one of our birthday greeting cards. A blank interior lets your handwritten note take center stage.",
    "price": 28,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/gcb051-01_1f43a3a5-1682-4f2a-8e57-cb3113646f3d.jpg?v=1775746960",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/gcb051-02_62197b1f-8958-4024-a7c6-22328960989d.jpg?v=1775746960"
    ],
    "category": "Personalized Drinkware",
    "categorySlug": "drinkware",
    "tags": [
      "Assorted Card Box",
      "Birthday Card",
      "Cards & Occasion Best Seller",
      "Cards & Occasions",
      "Cards & Stationery",
      "Desk & Stationery",
      "Greeting Cards",
      "imported",
      "Mainline",
      "Non-Drop Ship"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "cupcake-birthday-cards-boxed-set-v1",
        "title": "Boxed set of 8",
        "price": 28,
        "available": true
      }
    ],
    "materials": [
      "Ceramic"
    ],
    "specs": {
      "Material": "Ceramic",
      "Capacity": "12-20 oz",
      "Dishwasher Safe": "Yes (top rack)",
      "Microwave Safe": "Varies by product",
      "Personalization": "Laser engraved or printed"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-DRI-0003"
  },
  {
    "id": "porcelain-mug-garden-study",
    "title": "Porcelain Mug - Garden Study",
    "slug": "porcelain-mug-garden-study",
    "description": "Detailed Garden Study florals bloom across this porcelain mug, featuring a gilded rim and handle.",
    "longDescription": "Detailed Garden Study florals bloom across this porcelain mug, featuring a gilded rim and handle.",
    "price": 24,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/MUG027-01_310f810d-1a0b-404b-8e20-a6dcd3aee5d8.jpg?v=1774282022",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/mug027-garden-study-porcelain-mug-lifestyle.jpg?v=1775171023",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/MUG027-GardenStudyPorcelainMug-Lifestyle-Web.jpg?v=1775171023",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/MUG027-03.jpg?v=1775171023",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/MUG027-04.jpg?v=1775171023"
    ],
    "category": "Personalized Drinkware",
    "categorySlug": "drinkware",
    "tags": [
      "Best Seller",
      "Drinkware",
      "Garden Study",
      "Gifts",
      "Gifts for Mom",
      "Gifts for Teachers",
      "Gifts for the Gardener",
      "Gifts Under $25",
      "Kitchen & Dining",
      "Mainline"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "porcelain-mug-garden-study-v1",
        "title": "Garden Study",
        "price": 24,
        "available": true
      }
    ],
    "materials": [
      "Ceramic"
    ],
    "specs": {
      "Material": "Ceramic",
      "Capacity": "12-20 oz",
      "Dishwasher Safe": "Yes (top rack)",
      "Microwave Safe": "Varies by product",
      "Personalization": "Laser engraved or printed"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-DRI-0004"
  },
  {
    "id": "umbrella-garden-study",
    "title": "Umbrella - Garden Study",
    "slug": "umbrella-garden-study",
    "description": "This clear Garden Study umbrella will brighten any rainy day. With an illustrated transparent canopy, the classic style is equipped with a hooked wood handle and an auto open function.",
    "longDescription": "This clear Garden Study umbrella will brighten any rainy day. With an illustrated transparent canopy, the classic style is equipped with a hooked wood handle and an auto open function.",
    "price": 50,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/UMB018-01.jpg?v=1774282045",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/UMB018-GardenStudyClearUmbrella-Lifestyle-Web.jpg?v=1774289089",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/UMB018-garden-study-umbrella-maine-lifestyle-1.jpg?v=1780495896",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/UMB018-02.jpg?v=1774289089",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/UMB018-03.jpg?v=1774289089"
    ],
    "category": "Personalized Drinkware",
    "categorySlug": "drinkware",
    "tags": [
      "Accessories & Apparel",
      "Best Seller",
      "Garden",
      "Garden Study",
      "Gifts",
      "Gifts for Teachers",
      "Gifts for the Gardener",
      "Gifts Under $25",
      "Gifts Under $50",
      "Mainline"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "umbrella-garden-study-v1",
        "title": "Garden Study",
        "price": 50,
        "available": true
      }
    ],
    "materials": [
      "Ceramic"
    ],
    "specs": {
      "Material": "Ceramic",
      "Capacity": "12-20 oz",
      "Dishwasher Safe": "Yes (top rack)",
      "Microwave Safe": "Varies by product",
      "Personalization": "Laser engraved or printed"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-DRI-0005"
  },
  {
    "id": "new-york-porcelain-mug",
    "title": "Porcelain Mug - New York",
    "slug": "new-york-porcelain-mug",
    "description": "A cup of coffee for the city that never sleeps. Our porcelain mugs feature illustrated designs to add a little something special to your favorite beverage.",
    "longDescription": "A cup of coffee for the city that never sleeps. Our porcelain mugs feature illustrated designs to add a little something special to your favorite beverage.",
    "price": 24,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/MUG018-01.jpg?v=1762200900",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/MUG018-02.jpg?v=1720719299"
    ],
    "category": "Personalized Drinkware",
    "categorySlug": "drinkware",
    "tags": [
      "Gifts",
      "Gifts for the Traveler",
      "imported",
      "Kitchen & Dining",
      "Mainline",
      "Mug",
      "Sale Allowed",
      "sets: Everyday",
      "Take10"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "new-york-porcelain-mug-v1",
        "title": "New York",
        "price": 24,
        "available": true
      }
    ],
    "materials": [
      "Ceramic"
    ],
    "specs": {
      "Material": "Ceramic",
      "Capacity": "12-20 oz",
      "Dishwasher Safe": "Yes (top rack)",
      "Microwave Safe": "Varies by product",
      "Personalization": "Laser engraved or printed"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-DRI-0006"
  },
  {
    "id": "tea-towel-helena",
    "title": "Tea Towel - Helena",
    "slug": "tea-towel-helena",
    "description": "With charming illustrations and rick rack trim, this printed tea towel is perfect for lining a bread basket, drying dishes, or adding a bit of color to the kitchen.",
    "longDescription": "With charming illustrations and rick rack trim, this printed tea towel is perfect for lining a bread basket, drying dishes, or adding a bit of color to the kitchen.",
    "price": 22,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TEA023-01_e3c93aca-9416-4a32-b726-7bed1d8d9090.jpg?v=1772551952",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TEA023-24-04.jpg?v=1772551962",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TEA023-02.jpg?v=1772551962",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TEA023-03.jpg?v=1772551962"
    ],
    "category": "Personalized Drinkware",
    "categorySlug": "drinkware",
    "tags": [
      "3/10 Country Farm Launch",
      "Country Home",
      "Garden Study",
      "Gifts",
      "Gifts for Friends",
      "Gifts for Mom",
      "Gifts for Newlyweds",
      "Gifts for the Gardener",
      "Gifts for the Hostess",
      "Gifts Under $25"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "tea-towel-helena-v1",
        "title": "Helena",
        "price": 22,
        "available": true
      }
    ],
    "materials": [
      "Ceramic"
    ],
    "specs": {
      "Material": "Ceramic",
      "Capacity": "12-20 oz",
      "Dishwasher Safe": "Yes (top rack)",
      "Microwave Safe": "Varies by product",
      "Personalization": "Laser engraved or printed"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-DRI-0007"
  },
  {
    "id": "tea-towel-country-farm-gingham",
    "title": "Tea Towel - Country Farm Gingham",
    "slug": "tea-towel-country-farm-gingham",
    "description": "With embroidered farm illustrations and rick rack trim, this printed tea towel is perfect for lining a bread basket, drying dishes, or adding a bit of color to the kitchen.",
    "longDescription": "With embroidered farm illustrations and rick rack trim, this printed tea towel is perfect for lining a bread basket, drying dishes, or adding a bit of color to the kitchen.",
    "price": 26,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TEA024-01_f34f7534-f3ea-4c80-8001-f4945db25765.jpg?v=1772552355",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/tea024-country-farm-gingham-tea-towel-lifestyle.jpg?v=1775171495",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/2026.023072.jpg?v=1775171495",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TEA024-02.jpg?v=1775171495",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TEA024-03.jpg?v=1775171495"
    ],
    "category": "Personalized Drinkware",
    "categorySlug": "drinkware",
    "tags": [
      "3/10 Country Farm Launch",
      "Country Home",
      "Gifts",
      "Gifts Under $25",
      "Gifts Under $50",
      "Home Sweet Home",
      "Hostess",
      "Kitchen & Dining",
      "Kitchen Accessories",
      "Mainline"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "tea-towel-country-farm-gingham-v1",
        "title": "Country Farm Gingham",
        "price": 26,
        "available": true
      }
    ],
    "materials": [
      "Ceramic"
    ],
    "specs": {
      "Material": "Ceramic",
      "Capacity": "12-20 oz",
      "Dishwasher Safe": "Yes (top rack)",
      "Microwave Safe": "Varies by product",
      "Personalization": "Laser engraved or printed"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-DRI-0008"
  },
  {
    "id": "grateful-harvest-tea-towel",
    "title": "Tea Towel - Grateful Harvest",
    "slug": "grateful-harvest-tea-towel",
    "description": "Introduce color to your kitchen with our vibrant printed tea towels. Line a basket, dry dishes, or simply display to serve up serious culinary style.",
    "longDescription": "Introduce color to your kitchen with our vibrant printed tea towels. Line a basket, dry dishes, or simply display to serve up serious culinary style.",
    "price": 22,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TEA016-01.jpg?v=1762200921",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TEA016-04.jpg?v=1778257835",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TEA016-03.jpg?v=1772125882",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TEA016-02.jpg?v=1772125882"
    ],
    "category": "Personalized Drinkware",
    "categorySlug": "drinkware",
    "tags": [
      "Fall Collection",
      "Harvest",
      "Harvest Only",
      "Kitchen & Dining",
      "Kitchen Accessories",
      "Mainline",
      "Sale Allowed",
      "sets: Seasonal",
      "Take10",
      "Tea Towel"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "grateful-harvest-tea-towel-v1",
        "title": "Grateful Harvest",
        "price": 22,
        "available": true
      }
    ],
    "materials": [
      "Ceramic"
    ],
    "specs": {
      "Material": "Ceramic",
      "Capacity": "12-20 oz",
      "Dishwasher Safe": "Yes (top rack)",
      "Microwave Safe": "Varies by product",
      "Personalization": "Laser engraved or printed"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-DRI-0009"
  },
  {
    "id": "paper-cocktail-napkins-garden-party",
    "title": "Paper Cocktail Napkins - Garden Party",
    "slug": "paper-cocktail-napkins-garden-party",
    "description": "Our cocktail napkins feature signature Rifle Paper Co. florals and gold foil details—the perfect way to spruce up your special punch with a little something pretty.",
    "longDescription": "Our cocktail napkins feature signature Rifle Paper Co. florals and gold foil details—the perfect way to spruce up your special punch with a little something pretty.",
    "price": 8,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PSI001-01_a3620633-ec4e-437b-a22e-cc573fac2d53.jpg?v=1771434784",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PSI001-02_19fc267a-6130-4551-a5c9-8dbf6df7525b.jpg?v=1771434784",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/Plate_Napkins_1462337e-3f9b-47cd-b0cd-8031199facc5.jpg?v=1771434784"
    ],
    "category": "Personalized Drinkware",
    "categorySlug": "drinkware",
    "tags": [
      "2/19 Occasion Launch",
      "Affiliate Sale",
      "Cards & Occasions",
      "Cocktail Napkins",
      "Garden Party",
      "Gift Wrap & Occasions",
      "imported",
      "Mainline",
      "Napkins",
      "Non-Drop Ship"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "paper-cocktail-napkins-garden-party-v1",
        "title": "Garden Party",
        "price": 8,
        "available": true
      }
    ],
    "materials": [
      "Ceramic"
    ],
    "specs": {
      "Material": "Ceramic",
      "Capacity": "12-20 oz",
      "Dishwasher Safe": "Yes (top rack)",
      "Microwave Safe": "Varies by product",
      "Personalization": "Laser engraved or printed"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-DRI-0010"
  },
  {
    "id": "great-fellow-blueberry",
    "title": "Great Jones x Fellow EKG Pro Kettle",
    "slug": "great-fellow-blueberry",
    "description": "Meet our newest, custom Stagg EKG Pro electric kettle made in collaboration with Fellow. We married their award-winning design with Great Jones’s signature colors (Blueberry with pops of Raspberry and",
    "longDescription": "Meet our newest, custom Stagg EKG Pro electric kettle made in collaboration with Fellow. We married their award-winning design with Great Jones’s signature colors (Blueberry with pops of Raspberry and Mustard) to create a playful countertop companion.\nWhy It’s Special:\n\nPrecision-pour spout specifically designed for pour-over coffee (though it's tea-friendly, too).\nBuilt-in temperature control system to keep your hands free while water comes to temperature.\nNow with configurable menu options, including scheduling, altitude, and temperature-guide mode.\nWe're the only ones in the world to carry the Stagg in this colorway (warning: it's limited-edition!)",
    "price": 225,
    "images": [
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/great-fellow_blueberry_01.png?v=1762451911",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/great-fellow_blueberry_05.png?v=1714504374",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/great-fellow_blueberry_04.png?v=1714504374",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/great-fellow_blueberry_03.png?v=1714504374",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/great-fellow_blueberry_02.png?v=1714504374"
    ],
    "category": "Personalized Drinkware",
    "categorySlug": "drinkware",
    "tags": [
      "exclude_from_tiered_promotion"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "great-fellow-blueberry-v1",
        "title": "Blueberry",
        "price": 225,
        "available": true
      }
    ],
    "materials": [
      "Ceramic"
    ],
    "specs": {
      "Material": "Ceramic",
      "Capacity": "12-20 oz",
      "Dishwasher Safe": "Yes (top rack)",
      "Microwave Safe": "Varies by product",
      "Personalization": "Laser engraved or printed"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-DRI-0011"
  },
  {
    "id": "tie-5875-0608",
    "title": "Dabu Floral Deep Indigo Tie",
    "slug": "tie-5875-0608",
    "description": "Introducing a fresh lineup of handcrafted 100% woven silk neckties, blending timeless patterns with vibrant hues. Whether you’re stepping into the office or dressing up for an occasion, these ties bri",
    "longDescription": "Introducing a fresh lineup of handcrafted 100% woven silk neckties, blending timeless patterns with vibrant hues. Whether you’re stepping into the office or dressing up for an occasion, these ties bring effortless style to every look.",
    "price": 28,
    "images": [
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q125_tie-5875-0608_main.jpg?v=1740100429",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q125_tie-5875-0608_1.jpg?v=1740100429",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q125_tie-5875-0608_2.jpg?v=1740100429",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q125_tie-5875-0608_swatch.jpg?v=1740100429",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q125_tie-5875-0608_3.jpg?v=1741112518"
    ],
    "category": "Personalized Drinkware",
    "categorySlug": "drinkware",
    "tags": [
      "b2b",
      "Color:Blue",
      "cybersale",
      "Design:Dabu Floral",
      "Discount:20",
      "Event:Wedding",
      "Matching Blazer:Navy",
      "Matching Pants:Blue",
      "Matching Shirt:Pink",
      "Matching Suit:Golden"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "tie-5875-0608-v1",
        "title": "Modern",
        "price": 28,
        "available": true
      }
    ],
    "materials": [
      "Ceramic"
    ],
    "specs": {
      "Material": "Ceramic",
      "Capacity": "12-20 oz",
      "Dishwasher Safe": "Yes (top rack)",
      "Microwave Safe": "Varies by product",
      "Personalization": "Laser engraved or printed"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-DRI-0012"
  },
  {
    "id": "shr-6138-0009",
    "title": "Pinpoint Hairline Stripe - Point Collar Blue Non-Iron Dress Shirt",
    "slug": "shr-6138-0009",
    "description": "A blue pinpoint hairline stripe shirt with a classic point collar, delivering subtle pattern and everyday versatility.",
    "longDescription": "A blue pinpoint hairline stripe shirt with a classic point collar, delivering subtle pattern and everyday versatility.",
    "price": 68,
    "images": [
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q226_shr-6138-0009_main_1_0e282183-72fe-4869-80a5-e2485fe2fe94.jpg?v=1782226990",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q226_shr-6138-0009_2_1.jpg?v=1782227020",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q226_shr-6138-0009_1_2b359f01-bcfa-4a87-86e6-0c39c5bd9667.jpg?v=1782934448",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q226_shr-6138-0009_3_2_35c9d5f7-ff83-4eec-8381-2c4fae371a87.jpg?v=1782226989",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q226_shr-6138-0009_swatch_1_1cc435f3-2a37-49a5-b6a5-07e78d9b7fe9.jpg?v=1782226990"
    ],
    "category": "Personalized Drinkware",
    "categorySlug": "drinkware",
    "tags": [
      "3SHIRTSFOR160",
      "Collar Style:Point",
      "Color:Blue",
      "Cuff Style:Mitered",
      "cybersale",
      "Design:Pinpoint Solid - Point Collar",
      "Discount:20",
      "Event:Wedding",
      "Material:Cotton",
      "Occasion:Cocktail"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shr-6138-0009-v1",
        "title": "Trim / 14.5 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v2",
        "title": "Trim / 14.5 / 34/35",
        "price": 68,
        "available": false
      },
      {
        "id": "shr-6138-0009-v3",
        "title": "Trim / 15 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v4",
        "title": "Trim / 15 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v5",
        "title": "Trim / 15.5 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v6",
        "title": "Trim / 15.5 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v7",
        "title": "Trim / 15.5 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v8",
        "title": "Trim / 16 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v9",
        "title": "Trim / 16 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v10",
        "title": "Trim / 16 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v11",
        "title": "Trim / 16.5 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v12",
        "title": "Trim / 16.5 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v13",
        "title": "Trim / 16.5 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v14",
        "title": "Trim / 17 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v15",
        "title": "Trim / 17 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v16",
        "title": "Trim / 17 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v17",
        "title": "Trim / 17.5 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v18",
        "title": "Trim / 17.5 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v19",
        "title": "Trim / 18 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v20",
        "title": "Trim / 18.5 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v21",
        "title": "Standard / 14.5 / 32/33",
        "price": 68,
        "available": false
      },
      {
        "id": "shr-6138-0009-v22",
        "title": "Standard / 14.5 / 34/35",
        "price": 68,
        "available": false
      },
      {
        "id": "shr-6138-0009-v23",
        "title": "Standard / 15 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v24",
        "title": "Standard / 15 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v25",
        "title": "Standard / 15.5 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v26",
        "title": "Standard / 15.5 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v27",
        "title": "Standard / 15.5 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v28",
        "title": "Standard / 16 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v29",
        "title": "Standard / 16 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v30",
        "title": "Standard / 16 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v31",
        "title": "Standard / 16.5 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v32",
        "title": "Standard / 16.5 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v33",
        "title": "Standard / 16.5 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v34",
        "title": "Standard / 17 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v35",
        "title": "Standard / 17 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v36",
        "title": "Standard / 17 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v37",
        "title": "Standard / 17.5 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v38",
        "title": "Standard / 17.5 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v39",
        "title": "Standard / 18 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6138-0009-v40",
        "title": "Standard / 18.5 / 36/37",
        "price": 68,
        "available": true
      }
    ],
    "materials": [
      "Ceramic"
    ],
    "specs": {
      "Material": "Ceramic",
      "Capacity": "12-20 oz",
      "Dishwasher Safe": "Yes (top rack)",
      "Microwave Safe": "Varies by product",
      "Personalization": "Laser engraved or printed"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-DRI-0013"
  },
  {
    "id": "shr-6137-0009",
    "title": "Pinpoint Hairline Stripe Blue Non-Iron Dress Shirt",
    "slug": "shr-6137-0009",
    "description": "A blue pinpoint hairline stripe shirt with a streamlined design, offering subtle pattern and everyday polish.",
    "longDescription": "A blue pinpoint hairline stripe shirt with a streamlined design, offering subtle pattern and everyday polish.",
    "price": 68,
    "images": [
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q226_shr-6137-0009_main_1.jpg?v=1782227275",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q226_shr-6137-0009_1_8d5c47aa-3605-49c4-af5c-e010bde1eab7.jpg?v=1782227275",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q226_shr-6137-0009_2_1.jpg?v=1782227275",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q226_shr-6137-0009_3_c3f737d8-3579-41bf-aebb-9a9bda6b2c66.jpg?v=1782227275",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q226_shr-6137-0009_swatch_1.jpg?v=1782227299"
    ],
    "category": "Personalized Drinkware",
    "categorySlug": "drinkware",
    "tags": [
      "3SHIRTSFOR160",
      "Collar Style:Semi-Spread",
      "Color:Blue",
      "Cuff Style:Mitered",
      "cybersale",
      "Design:Pinpoint Solid",
      "Discount:20",
      "Event:Wedding",
      "Material:Cotton",
      "Occasion:Cocktail"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shr-6137-0009-v1",
        "title": "Trim / 14.5 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v2",
        "title": "Trim / 14.5 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v3",
        "title": "Trim / 15 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v4",
        "title": "Trim / 15 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v5",
        "title": "Trim / 15.5 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v6",
        "title": "Trim / 15.5 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v7",
        "title": "Trim / 15.5 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v8",
        "title": "Trim / 16 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v9",
        "title": "Trim / 16 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v10",
        "title": "Trim / 16 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v11",
        "title": "Trim / 16.5 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v12",
        "title": "Trim / 16.5 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v13",
        "title": "Trim / 16.5 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v14",
        "title": "Trim / 17 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v15",
        "title": "Trim / 17 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v16",
        "title": "Trim / 17 / 36/37",
        "price": 68,
        "available": false
      },
      {
        "id": "shr-6137-0009-v17",
        "title": "Trim / 17.5 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v18",
        "title": "Trim / 17.5 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v19",
        "title": "Trim / 18 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v20",
        "title": "Trim / 18.5 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v21",
        "title": "Standard / 14.5 / 32/33",
        "price": 68,
        "available": false
      },
      {
        "id": "shr-6137-0009-v22",
        "title": "Standard / 14.5 / 34/35",
        "price": 68,
        "available": false
      },
      {
        "id": "shr-6137-0009-v23",
        "title": "Standard / 15 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v24",
        "title": "Standard / 15 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v25",
        "title": "Standard / 15.5 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v26",
        "title": "Standard / 15.5 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v27",
        "title": "Standard / 15.5 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v28",
        "title": "Standard / 16 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v29",
        "title": "Standard / 16 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v30",
        "title": "Standard / 16 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v31",
        "title": "Standard / 16.5 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v32",
        "title": "Standard / 16.5 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v33",
        "title": "Standard / 16.5 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v34",
        "title": "Standard / 17 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v35",
        "title": "Standard / 17 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v36",
        "title": "Standard / 17 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v37",
        "title": "Standard / 17.5 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v38",
        "title": "Standard / 17.5 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v39",
        "title": "Standard / 18 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6137-0009-v40",
        "title": "Standard / 18.5 / 36/37",
        "price": 68,
        "available": true
      }
    ],
    "materials": [
      "Ceramic"
    ],
    "specs": {
      "Material": "Ceramic",
      "Capacity": "12-20 oz",
      "Dishwasher Safe": "Yes (top rack)",
      "Microwave Safe": "Varies by product",
      "Personalization": "Laser engraved or printed"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-DRI-0014"
  },
  {
    "id": "shr-6013-0201",
    "title": "Pinpoint Solid - Long Point Collar Light Blue Non-Iron Dress Shirt",
    "slug": "shr-6013-0201",
    "description": "A light blue pinpoint solid shirt with a long point collar, offering a clean, elongated silhouette and classic appeal.",
    "longDescription": "A light blue pinpoint solid shirt with a long point collar, offering a clean, elongated silhouette and classic appeal.",
    "price": 68,
    "images": [
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q226_shr-6013-0201_main.jpg?v=1781638430",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q226_shr-6013-0201_1.jpg?v=1781638430",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q226_shr-6013-0201_2.jpg?v=1781638429",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q226_shr-6013-0201_3.jpg?v=1781638429",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q226_shr-6013-0201_swatch.jpg?v=1781638559"
    ],
    "category": "Personalized Drinkware",
    "categorySlug": "drinkware",
    "tags": [
      "3SHIRTSFOR160",
      "Collar Style:Point",
      "Color:Blue",
      "Cuff Style:Mitered",
      "cybersale",
      "Design:Pinpoint Solid - Long Point Collar",
      "Discount:20",
      "Event:Wedding",
      "Material:Cotton",
      "Occasion:Cocktail"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shr-6013-0201-v1",
        "title": "Trim / 14.5 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v2",
        "title": "Trim / 14.5 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v3",
        "title": "Trim / 15 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v4",
        "title": "Trim / 15 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v5",
        "title": "Trim / 15.5 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v6",
        "title": "Trim / 15.5 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v7",
        "title": "Trim / 15.5 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v8",
        "title": "Trim / 16 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v9",
        "title": "Trim / 16 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v10",
        "title": "Trim / 16 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v11",
        "title": "Trim / 16.5 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v12",
        "title": "Trim / 16.5 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v13",
        "title": "Trim / 16.5 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v14",
        "title": "Trim / 17 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v15",
        "title": "Trim / 17 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v16",
        "title": "Trim / 17 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v17",
        "title": "Trim / 17.5 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v18",
        "title": "Trim / 17.5 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v19",
        "title": "Trim / 18 / 36/37",
        "price": 68,
        "available": false
      },
      {
        "id": "shr-6013-0201-v20",
        "title": "Trim / 18.5 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v21",
        "title": "Standard / 14.5 / 32/33",
        "price": 68,
        "available": false
      },
      {
        "id": "shr-6013-0201-v22",
        "title": "Standard / 14.5 / 34/35",
        "price": 68,
        "available": false
      },
      {
        "id": "shr-6013-0201-v23",
        "title": "Standard / 15 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v24",
        "title": "Standard / 15 / 34/35",
        "price": 68,
        "available": false
      },
      {
        "id": "shr-6013-0201-v25",
        "title": "Standard / 15.5 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v26",
        "title": "Standard / 15.5 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v27",
        "title": "Standard / 15.5 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v28",
        "title": "Standard / 16 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v29",
        "title": "Standard / 16 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v30",
        "title": "Standard / 16 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v31",
        "title": "Standard / 16.5 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v32",
        "title": "Standard / 16.5 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v33",
        "title": "Standard / 16.5 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v34",
        "title": "Standard / 17 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v35",
        "title": "Standard / 17 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v36",
        "title": "Standard / 17 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v37",
        "title": "Standard / 17.5 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v38",
        "title": "Standard / 17.5 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v39",
        "title": "Standard / 18 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6013-0201-v40",
        "title": "Standard / 18.5 / 36/37",
        "price": 68,
        "available": true
      }
    ],
    "materials": [
      "Ceramic"
    ],
    "specs": {
      "Material": "Ceramic",
      "Capacity": "12-20 oz",
      "Dishwasher Safe": "Yes (top rack)",
      "Microwave Safe": "Varies by product",
      "Personalization": "Laser engraved or printed"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-DRI-0015"
  },
  {
    "id": "shr-6136-0009",
    "title": "Pinpoint Hairline Stripe - Long Point Collar Blue Non-Iron Dress Shirt",
    "slug": "shr-6136-0009",
    "description": "A blue pinpoint hairline stripe shirt with a long point collar, offering crisp structure and a clean, tailored look.",
    "longDescription": "A blue pinpoint hairline stripe shirt with a long point collar, offering crisp structure and a clean, tailored look.",
    "price": 68,
    "images": [
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q226_shr-6136-0009_main.jpg?v=1781637676",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q226_shr-6136-0009_1.jpg?v=1781637724",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q226_shr-6136-0009_2.jpg?v=1781637717",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q226_shr-6136-0009_3.jpg?v=1781637676",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q226_shr-6136-0009_swatch_2dab2c34-1d8a-412f-8845-6bef7b0f5fb3.jpg?v=1782934387"
    ],
    "category": "Personalized Drinkware",
    "categorySlug": "drinkware",
    "tags": [
      "3SHIRTSFOR160",
      "Collar Style:Point",
      "Color:Blue",
      "Cuff Style:Mitered",
      "cybersale",
      "Design:Pinpoint Solid - Long Point Collar",
      "Discount:20",
      "Event:Wedding",
      "Material:Cotton",
      "Occasion:Cocktail"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "shr-6136-0009-v1",
        "title": "Trim / 14.5 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v2",
        "title": "Trim / 14.5 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v3",
        "title": "Trim / 15 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v4",
        "title": "Trim / 15 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v5",
        "title": "Trim / 15.5 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v6",
        "title": "Trim / 15.5 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v7",
        "title": "Trim / 15.5 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v8",
        "title": "Trim / 16 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v9",
        "title": "Trim / 16 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v10",
        "title": "Trim / 16 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v11",
        "title": "Trim / 16.5 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v12",
        "title": "Trim / 16.5 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v13",
        "title": "Trim / 16.5 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v14",
        "title": "Trim / 17 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v15",
        "title": "Trim / 17 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v16",
        "title": "Trim / 17 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v17",
        "title": "Trim / 17.5 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v18",
        "title": "Trim / 17.5 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v19",
        "title": "Trim / 18 / 36/37",
        "price": 68,
        "available": false
      },
      {
        "id": "shr-6136-0009-v20",
        "title": "Trim / 18.5 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v21",
        "title": "Standard / 14.5 / 32/33",
        "price": 68,
        "available": false
      },
      {
        "id": "shr-6136-0009-v22",
        "title": "Standard / 14.5 / 34/35",
        "price": 68,
        "available": false
      },
      {
        "id": "shr-6136-0009-v23",
        "title": "Standard / 15 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v24",
        "title": "Standard / 15 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v25",
        "title": "Standard / 15.5 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v26",
        "title": "Standard / 15.5 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v27",
        "title": "Standard / 15.5 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v28",
        "title": "Standard / 16 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v29",
        "title": "Standard / 16 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v30",
        "title": "Standard / 16 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v31",
        "title": "Standard / 16.5 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v32",
        "title": "Standard / 16.5 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v33",
        "title": "Standard / 16.5 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v34",
        "title": "Standard / 17 / 32/33",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v35",
        "title": "Standard / 17 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v36",
        "title": "Standard / 17 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v37",
        "title": "Standard / 17.5 / 34/35",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v38",
        "title": "Standard / 17.5 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v39",
        "title": "Standard / 18 / 36/37",
        "price": 68,
        "available": true
      },
      {
        "id": "shr-6136-0009-v40",
        "title": "Standard / 18.5 / 36/37",
        "price": 68,
        "available": true
      }
    ],
    "materials": [
      "Ceramic"
    ],
    "specs": {
      "Material": "Ceramic",
      "Capacity": "12-20 oz",
      "Dishwasher Safe": "Yes (top rack)",
      "Microwave Safe": "Varies by product",
      "Personalization": "Laser engraved or printed"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-DRI-0016"
  },
  {
    "id": "tie-5959-0251",
    "title": "Genoa Paisley Navy Tie",
    "slug": "tie-5959-0251",
    "description": "An Italian-made silk tie with a classic paisley motif in rich navy tones.",
    "longDescription": "An Italian-made silk tie with a classic paisley motif in rich navy tones.",
    "price": 58,
    "images": [
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q325_tie-5959-0251_main.jpg?v=1755536700",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q325_tie-5959-0251_1.jpg?v=1755536700",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q325_tie-5959-0251_2.jpg?v=1755536700",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q325_tie-5959-0251_swatch.jpg?v=1755536671",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q325_tie-5959-0251_3.jpg?v=1757341886"
    ],
    "category": "Personalized Drinkware",
    "categorySlug": "drinkware",
    "tags": [
      "b2b",
      "Collection:Italian Ties",
      "Color:Blue",
      "cybersale",
      "Design:Genoa Paisley",
      "Discount:20",
      "Event:Wedding",
      "HO25",
      "Matching Suit:Grey",
      "Matching Suit:Khaki"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "tie-5959-0251-v1",
        "title": "Modern",
        "price": 58,
        "available": true
      }
    ],
    "materials": [
      "Ceramic"
    ],
    "specs": {
      "Material": "Ceramic",
      "Capacity": "12-20 oz",
      "Dishwasher Safe": "Yes (top rack)",
      "Microwave Safe": "Varies by product",
      "Personalization": "Laser engraved or printed"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-DRI-0017"
  },
  {
    "id": "cfl-5954-0002",
    "title": "Barrel Silver Cufflinks",
    "slug": "cfl-5954-0002",
    "description": "Classic with a modern twist, the Barrel Silver Cufflinks offer clean, cylindrical lines and a timeless polished finish.",
    "longDescription": "Classic with a modern twist, the Barrel Silver Cufflinks offer clean, cylindrical lines and a timeless polished finish.",
    "price": 25,
    "images": [
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PrideScarf_accessories4_1.jpg?v=1745431959"
    ],
    "category": "Personalized Drinkware",
    "categorySlug": "drinkware",
    "tags": [
      "b2b",
      "Color:Silver",
      "cybersale",
      "Design:Barrel",
      "Discount:20",
      "Material:Metal",
      "Occasion:Cocktail",
      "Pattern:Geometric",
      "Primary Color:Silver",
      "Status:NCF"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "cfl-5954-0002-v1",
        "title": "White / 16oz",
        "price": 25,
        "available": true
      }
    ],
    "materials": [
      "Ceramic"
    ],
    "specs": {
      "Material": "Ceramic",
      "Capacity": "12-20 oz",
      "Dishwasher Safe": "Yes (top rack)",
      "Microwave Safe": "Varies by product",
      "Personalization": "Laser engraved or printed"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-DRI-0018"
  },
  {
    "id": "tie-6112-0644",
    "title": "Frank Lloyd Wright Midway Gardens Facia Stone Blue Tie",
    "slug": "tie-6112-0644",
    "description": "Inspired by Frank Lloyd Wright’s Midway Gardens, this limited collection translates Prairie geometry and architectural detail into refined accessories for modern style.",
    "longDescription": "Inspired by Frank Lloyd Wright’s Midway Gardens, this limited collection translates Prairie geometry and architectural detail into refined accessories for modern style.",
    "price": 58,
    "images": [
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q126_tie-6112-0644_main.jpg?v=1774018951",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q126_tie-6112-0644_1_1.jpg?v=1774534744",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q126_tie-6112-0644_2_1.jpg?v=1774534744",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q126_tie-6112-0644_swatch.jpg?v=1774534744",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_tieboxFLW_1611d4c5-54cd-4bc4-a763-93655a847922.jpg?v=1774534744"
    ],
    "category": "Personalized Drinkware",
    "categorySlug": "drinkware",
    "tags": [
      "b2b",
      "Color:Blue",
      "cybersale",
      "Design:FLW Facia",
      "Discount:20",
      "Matching Suit:Grey",
      "Matching Suit:Khaki",
      "Matching Suit:Navy",
      "Material:Silk",
      "Pattern:Geometric"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "tie-6112-0644-v1",
        "title": "Modern",
        "price": 58,
        "available": true
      }
    ],
    "materials": [
      "Ceramic"
    ],
    "specs": {
      "Material": "Ceramic",
      "Capacity": "12-20 oz",
      "Dishwasher Safe": "Yes (top rack)",
      "Microwave Safe": "Varies by product",
      "Personalization": "Laser engraved or printed"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-DRI-0019"
  },
  {
    "id": "pullman-paisley-tie-set",
    "title": "Pullman Paisley Tie Set",
    "slug": "pullman-paisley-tie-set",
    "description": "Classic silk paisley with a retro twist, styled together for timeless versatility.",
    "longDescription": "Classic silk paisley with a retro twist, styled together for timeless versatility.",
    "price": 35,
    "images": [
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/bndl-10052.jpg?v=1757548743",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q325_tie-6014-0344_main_1_3b5c89f5-18bb-4bcc-9485-fc943eb722cc.jpg?v=1757548743",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PP1371.jpg?v=1757548743",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q325_tie-6014-0344_1_1_9f2c2264-8175-4e9a-82ec-c81ba1072b27.jpg?v=1757548743",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q325_tie-6014-0344_4_9937d9d1-7ca1-4b4c-96ef-628f81f2ad54.jpg?v=1757548743"
    ],
    "category": "Personalized Drinkware",
    "categorySlug": "drinkware",
    "tags": [
      "Bundle Item:Pocket Square",
      "Bundle Item:Tie",
      "Color:Green",
      "Color:Orange",
      "cybersale",
      "Design:Pullman Paisley Tie Set",
      "Discount:20",
      "FA25",
      "Material:Silk",
      "Pattern:Paisley"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "pullman-paisley-tie-set-v1",
        "title": "White / 16oz",
        "price": 35,
        "available": true
      }
    ],
    "materials": [
      "Ceramic"
    ],
    "specs": {
      "Material": "Ceramic",
      "Capacity": "12-20 oz",
      "Dishwasher Safe": "Yes (top rack)",
      "Microwave Safe": "Varies by product",
      "Personalization": "Laser engraved or printed"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-DRI-0020"
  },
  {
    "id": "bndl-10019",
    "title": "High Life Vintage Set",
    "slug": "bndl-10019",
    "description": "A nod to nostalgic style, perfect for beer enthusiasts.",
    "longDescription": "A nod to nostalgic style, perfect for beer enthusiasts.",
    "price": 27,
    "images": [
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/Bundles_1_33.jpg?v=1741805983",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/CFL-5340-0162.jpg?v=1741805983",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/TBR-5340-0162.jpg?v=1741805983",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/CFL-5340-0162_1_retouched.jpg?v=1741805983",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/TBR-5340-0162_1.jpg?v=1741805983"
    ],
    "category": "Personalized Drinkware",
    "categorySlug": "drinkware",
    "tags": [
      "b2b",
      "Bundle Item:Cufflinks",
      "Bundle Item:Tie Bar",
      "bundles",
      "Color:Yellow",
      "cybersale",
      "design:High Life Vintage Set",
      "Discount:20",
      "Event:Fathers Day",
      "Event:Holiday"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "bndl-10019-v1",
        "title": "White / 16oz",
        "price": 27,
        "available": true
      }
    ],
    "materials": [
      "Ceramic"
    ],
    "specs": {
      "Material": "Ceramic",
      "Capacity": "12-20 oz",
      "Dishwasher Safe": "Yes (top rack)",
      "Microwave Safe": "Varies by product",
      "Personalization": "Laser engraved or printed"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-DRI-0021"
  },
  {
    "id": "tie-6094-0344",
    "title": "Summers In The Sun Floral Teal Tie",
    "slug": "tie-6094-0344",
    "description": "A vibrant teal floral tie designed for warm-weather dressing in breathable Liberty fabric.",
    "longDescription": "A vibrant teal floral tie designed for warm-weather dressing in breathable Liberty fabric.",
    "price": 58,
    "images": [
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q126_tie-6094-0344_main.jpg?v=1778001631",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q126_tie-6094-0344_1.jpg?v=1778001631",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q126_tie-6094-0344_2.jpg?v=1778001631",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q126_tie-6094-0344_swatch.jpg?v=1778001631",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Tiebox_d48c7365-392c-43f7-95b8-91ea7f7571d2.jpg?v=1778002650"
    ],
    "category": "Personalized Drinkware",
    "categorySlug": "drinkware",
    "tags": [
      "Collection:Liberty",
      "Color:Blue",
      "cybersale",
      "Design:Summers In The Sun Floral",
      "Discount:20",
      "Matching Suit:Grey",
      "Matching Suit:Khaki",
      "Matching Suit:Navy",
      "Material:Cotton",
      "Pattern:Floral"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "tie-6094-0344-v1",
        "title": "Modern",
        "price": 58,
        "available": true
      }
    ],
    "materials": [
      "Ceramic"
    ],
    "specs": {
      "Material": "Ceramic",
      "Capacity": "12-20 oz",
      "Dishwasher Safe": "Yes (top rack)",
      "Microwave Safe": "Varies by product",
      "Personalization": "Laser engraved or printed"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-DRI-0022"
  },
  {
    "id": "bwt-6129-0649",
    "title": "Laura Ashley x The Tie Bar Foscot Damask Juniper Bow Tie",
    "slug": "bwt-6129-0649",
    "description": "Deep juniper tones meet classic damask for a bold yet timeless statement.",
    "longDescription": "Deep juniper tones meet classic damask for a bold yet timeless statement.",
    "price": 38,
    "images": [
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q126_bwt-6129-0649_main.jpg?v=1776892524",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q126_bwt-6129-0649_1.jpg?v=1776892524",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q126_bwt-6129-0649_swatch.jpg?v=1776892525",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/LauraAshley-bowtiePackaging2.jpg?v=1778084633"
    ],
    "category": "Personalized Drinkware",
    "categorySlug": "drinkware",
    "tags": [
      "b2b",
      "Collection:Laura Ashley",
      "Color:Green",
      "cybersale",
      "Design:Foscot Damask",
      "Discount:20",
      "Matching Suit:Grey",
      "Matching Suit:Khaki",
      "Matching Suit:Navy",
      "Material:Silk"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "bwt-6129-0649-v1",
        "title": "Self-Tie",
        "price": 38,
        "available": true
      }
    ],
    "materials": [
      "Ceramic"
    ],
    "specs": {
      "Material": "Ceramic",
      "Capacity": "12-20 oz",
      "Dishwasher Safe": "Yes (top rack)",
      "Microwave Safe": "Varies by product",
      "Personalization": "Laser engraved or printed"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-DRI-0023"
  },
  {
    "id": "tie-6129-0649",
    "title": "Laura Ashley x The Tie Bar Foscot Damask Juniper Tie",
    "slug": "tie-6129-0649",
    "description": "Deep juniper tones meet classic damask for a bold yet timeless statement.",
    "longDescription": "Deep juniper tones meet classic damask for a bold yet timeless statement.",
    "price": 38,
    "images": [
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q126_tie-6129-0649_main.jpg?v=1777046792",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q126_tie-6129-0649_1.jpg?v=1777046792",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q126_tie-6129-0649_2.jpg?v=1777046792",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q126_tie-6129-0649_swatch.jpg?v=1777046792",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/LauraAshley-Tie-Packaging3_bc554336-c9be-4406-bf76-3628ad27b648.jpg?v=1777046792"
    ],
    "category": "Personalized Drinkware",
    "categorySlug": "drinkware",
    "tags": [
      "b2b",
      "Collection:Laura Ashley",
      "Color:Green",
      "cybersale",
      "Design:Foscot Damask",
      "Discount:20",
      "Matching Suit:Grey",
      "Matching Suit:Khaki",
      "Matching Suit:Navy",
      "Material:Silk"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "tie-6129-0649-v1",
        "title": "Modern",
        "price": 38,
        "available": true
      }
    ],
    "materials": [
      "Ceramic"
    ],
    "specs": {
      "Material": "Ceramic",
      "Capacity": "12-20 oz",
      "Dishwasher Safe": "Yes (top rack)",
      "Microwave Safe": "Varies by product",
      "Personalization": "Laser engraved or printed"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-DRI-0024"
  },
  {
    "id": "tie-6105-0377",
    "title": "Ivy Stripe Grenadine Wine Tie",
    "slug": "tie-6105-0377",
    "description": "A wine ivy stripe grenadine tie in 100% silk, offering bold color with classic striped texture.",
    "longDescription": "A wine ivy stripe grenadine tie in 100% silk, offering bold color with classic striped texture.",
    "price": 88,
    "images": [
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q126_tie-6105-0377_main.jpg?v=1777473312",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q126_tie-6105-0377_1.jpg?v=1777473312",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q126_tie-6105-0377_2.jpg?v=1777473312",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q126_tie-6105-0377_swatch.jpg?v=1777473312",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q126_tie-6105-0377_3.jpg?v=1777474822"
    ],
    "category": "Personalized Drinkware",
    "categorySlug": "drinkware",
    "tags": [
      "b2b",
      "Color:Burgundy",
      "cybersale",
      "Design:Ivy Stripe Grenadine",
      "Discount:20",
      "Matching Suit:Grey",
      "Matching Suit:Khaki",
      "Matching Suit:Navy",
      "Material:Silk",
      "Pattern:Striped"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "tie-6105-0377-v1",
        "title": "Modern",
        "price": 88,
        "available": true
      }
    ],
    "materials": [
      "Glass"
    ],
    "specs": {
      "Material": "Glass",
      "Capacity": "12-20 oz",
      "Dishwasher Safe": "Yes (top rack)",
      "Microwave Safe": "Varies by product",
      "Personalization": "Laser engraved or printed"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-DRI-0025"
  },
  {
    "id": "chateau-layered-necklace",
    "title": "Chateau Layered Necklace",
    "slug": "chateau-layered-necklace",
    "description": "Layers you don’t have to think about. The Chateau Layered Necklace features three unique necklaces in a pre-layered design that will have you ready and out the door in no time. Featuring reconstituted",
    "longDescription": "Layers you don’t have to think about. The Chateau Layered Necklace features three unique necklaces in a pre-layered design that will have you ready and out the door in no time. Featuring reconstituted malachite accents for a rich pop of color, this necklace will transition your look from spring into summer and even summer into fall. Want more layered styles that will make getting ready effortless? Shop all of our pre-layered jewelry.",
    "price": 145,
    "images": [
      "https://cdn.shopify.com/s/files/1/1847/2245/files/J25N-CHATEAULAYER-GOLD-C1.jpg?v=1779673333",
      "https://cdn.shopify.com/s/files/1/1847/2245/files/J25N-CHATEAULAYER-GOLD-1.jpg?v=1779673333",
      "https://cdn.shopify.com/s/files/1/1847/2245/files/J25N-CHATEAULAYER-GOLD-2.jpg?v=1779673333",
      "https://cdn.shopify.com/s/files/1/1847/2245/files/J25N-CHATEAULAYER-GOLD-M1.jpg?v=1779673333",
      "https://cdn.shopify.com/s/files/1/1847/2245/files/J25N-CHATEAULAYER-GOLD-M2.jpg?v=1779673333"
    ],
    "category": "Personalized Drinkware",
    "categorySlug": "drinkware",
    "tags": [
      "all_bestsellers",
      "badge: NEW",
      "Necklaces",
      "NewArrival",
      "UJ Italian Summer '26"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "chateau-layered-necklace-v1",
        "title": "Gold",
        "price": 145,
        "available": true
      }
    ],
    "materials": [
      "Ceramic"
    ],
    "specs": {
      "Material": "Ceramic",
      "Capacity": "12-20 oz",
      "Dishwasher Safe": "Yes (top rack)",
      "Microwave Safe": "Varies by product",
      "Personalization": "Laser engraved or printed"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-DRI-0026"
  },
  {
    "id": "beachy-teardrop-stud-earrings",
    "title": "Beachy Teardrop Stud Earrings",
    "slug": "beachy-teardrop-stud-earrings",
    "description": "The earrings you need to pack for every beach trip. Our Beachy Teardrop Stud Earrings are made to look good with all your summer outfits, whether you’re in a bikini headed to the beach or dressed up f",
    "longDescription": "The earrings you need to pack for every beach trip. Our Beachy Teardrop Stud Earrings are made to look good with all your summer outfits, whether you’re in a bikini headed to the beach or dressed up for dinner with the girls. These resin teardrop earrings look so good on their own and paired with all of your other Uncommon James earrings.",
    "price": 35,
    "images": [
      "https://cdn.shopify.com/s/files/1/1847/2245/files/J25E-BEACHYEAR-TAN-1.jpg?v=1775667348",
      "https://cdn.shopify.com/s/files/1/1847/2245/files/J25E-BEACHYEAR-TAN-M1.jpg?v=1775667348",
      "https://cdn.shopify.com/s/files/1/1847/2245/files/J25E-BEACHYEAR-TAN-C1.jpg?v=1775667348",
      "https://cdn.shopify.com/s/files/1/1847/2245/files/J25E-BEACHYEAR-TAN-2.jpg?v=1775667348",
      "https://cdn.shopify.com/s/files/1/1847/2245/files/J25E-BEACHYEAR-TAN-M2.jpg?v=1775499560"
    ],
    "category": "Personalized Drinkware",
    "categorySlug": "drinkware",
    "tags": [
      "badge: NEW",
      "Earrings",
      "NewArrival",
      "Sunkissed '26"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "beachy-teardrop-stud-earrings-v1",
        "title": "Neutral",
        "price": 35,
        "available": true
      }
    ],
    "materials": [
      "Ceramic"
    ],
    "specs": {
      "Material": "Ceramic",
      "Capacity": "12-20 oz",
      "Dishwasher Safe": "Yes (top rack)",
      "Microwave Safe": "Varies by product",
      "Personalization": "Laser engraved or printed"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-DRI-0027"
  },
  {
    "id": "coffee-scrub",
    "title": "Coffee Scrub",
    "slug": "coffee-scrub",
    "description": "Our Coffee Scrub buffs and polishes skin to reveal a newer, smoother you. Not only is the ground coffee in this dry body scrub going to leave your bathroom smelling like your favorite coffee shop, but",
    "longDescription": "Our Coffee Scrub buffs and polishes skin to reveal a newer, smoother you. Not only is the ground coffee in this dry body scrub going to leave your bathroom smelling like your favorite coffee shop, but it also gently exfoliates to remove dry, dead skin cells. This scrub also works to cleanse, tone, soothe, and hydrate skin so you’re left with a healthy glow.",
    "price": 28,
    "images": [
      "https://cdn.shopify.com/s/files/1/1847/2245/files/S03-COFFEESCRUB-256G_1.jpg?v=1739209374",
      "https://cdn.shopify.com/s/files/1/1847/2245/files/CoffeeScrub_Ecom_02.jpg?v=1758903002",
      "https://cdn.shopify.com/s/files/1/1847/2245/files/CoffeeScrub_Ecom_03.jpg?v=1758903034",
      "https://cdn.shopify.com/s/files/1/1847/2245/files/CoffeeScrub_Ecom_04.jpg?v=1758902975",
      "https://cdn.shopify.com/s/files/1/1847/2245/files/S03-COFFEESCRUB-256G_6.jpg?v=1758902968"
    ],
    "category": "Personalized Drinkware",
    "categorySlug": "drinkware",
    "tags": [
      "Beauty",
      "HTS Sale",
      "mothersday",
      "sale",
      "WH Sale Icons",
      "WHS2026",
      "WHS2026 Lifestyle"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "coffee-scrub-v1",
        "title": "256 g // 9 oz",
        "price": 28,
        "available": true
      }
    ],
    "materials": [
      "Ceramic"
    ],
    "specs": {
      "Material": "Ceramic",
      "Capacity": "12-20 oz",
      "Dishwasher Safe": "Yes (top rack)",
      "Microwave Safe": "Varies by product",
      "Personalization": "Laser engraved or printed"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-DRI-0028"
  },
  {
    "id": "chateau-statement-ring-set-of-2",
    "title": "Chateau Statement Ring (Set of 2)",
    "slug": "chateau-statement-ring-set-of-2",
    "description": "The statement ring stack you’re going to be obsessed with. Our Chateau Statement Ring (Set of 2) features a chunky ribbed band and an everyday band with some added shine. For a full look, pair this go",
    "longDescription": "The statement ring stack you’re going to be obsessed with. Our Chateau Statement Ring (Set of 2) features a chunky ribbed band and an everyday band with some added shine. For a full look, pair this gold ring stack with any of your other Uncommon James rings.",
    "price": 78,
    "images": [
      "https://cdn.shopify.com/s/files/1/1847/2245/files/J25R-CHATEAURING-GOLD-1.jpg?v=1771540585",
      "https://cdn.shopify.com/s/files/1/1847/2245/files/J25R-CHATEAURING-GOLD-m1_e8927738-7340-4a8a-99d2-73710fb3fbde.jpg?v=1773955594",
      "https://cdn.shopify.com/s/files/1/1847/2245/files/J25R-CHATEAURING-GOLD-2.jpg?v=1773955594",
      "https://cdn.shopify.com/s/files/1/1847/2245/files/J25R-CHATEAURING-GOLD-m2_34264f16-2a9d-4b54-9738-1688c7008e59.jpg?v=1773955594",
      "https://cdn.shopify.com/s/files/1/1847/2245/files/J25R-CHATEAURING-GOLD-3.jpg?v=1773955594"
    ],
    "category": "Personalized Drinkware",
    "categorySlug": "drinkware",
    "tags": [
      "Afterglow + Vermeil Collection",
      "Afterglow Collection",
      "all_bestsellers",
      "mothersday",
      "Rings"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "chateau-statement-ring-set-of-2-v1",
        "title": "Gold / 5",
        "price": 78,
        "available": true
      },
      {
        "id": "chateau-statement-ring-set-of-2-v2",
        "title": "Gold / 6",
        "price": 78,
        "available": true
      },
      {
        "id": "chateau-statement-ring-set-of-2-v3",
        "title": "Gold / 7",
        "price": 78,
        "available": true
      },
      {
        "id": "chateau-statement-ring-set-of-2-v4",
        "title": "Gold / 8",
        "price": 78,
        "available": true
      },
      {
        "id": "chateau-statement-ring-set-of-2-v5",
        "title": "Gold / 9",
        "price": 78,
        "available": true
      }
    ],
    "materials": [
      "Ceramic"
    ],
    "specs": {
      "Material": "Ceramic",
      "Capacity": "12-20 oz",
      "Dishwasher Safe": "Yes (top rack)",
      "Microwave Safe": "Varies by product",
      "Personalization": "Laser engraved or printed"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-DRI-0029"
  },
  {
    "id": "cc-moonrise",
    "title": "Moonrise",
    "slug": "cc-moonrise",
    "description": "Moonrise is crafted to showcase the harmony that comes from blending washed and naturally processed coffees. It yields a syrupy, full-bodied cup with layered sweetness and ripe fruit character, offeri",
    "longDescription": "Moonrise is crafted to showcase the harmony that comes from blending washed and naturally processed coffees. It yields a syrupy, full-bodied cup with layered sweetness and ripe fruit character, offering both depth and balance. Equally rewarding as espresso or a pourover, Moonrise delivers brightness and lingering sweetness in every cup.",
    "price": 25,
    "images": [
      "https://cdn.shopify.com/s/files/1/0057/6235/1219/files/Camber_2025_Moonrise_Site-600x600-SeanBeszhak_111fe5a2-c0ce-4743-8302-4b8d5fdeeff5.png?v=1785267285"
    ],
    "category": "Personalized Drinkware",
    "categorySlug": "drinkware",
    "tags": [
      "CC",
      "Shopify Collective",
      "Use: Coffee Beans",
      "Vendor: CC"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "cc-moonrise-v1",
        "title": "Whole Bean",
        "price": 25,
        "available": true
      },
      {
        "id": "cc-moonrise-v2",
        "title": "Drip Grind",
        "price": 25,
        "available": true
      }
    ],
    "materials": [
      "Ceramic"
    ],
    "specs": {
      "Material": "Ceramic",
      "Capacity": "12-20 oz",
      "Dishwasher Safe": "Yes (top rack)",
      "Microwave Safe": "Varies by product",
      "Personalization": "Laser engraved or printed"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-DRI-0030"
  },
  {
    "id": "enamel-keychain-sardines",
    "title": "Enamel Keychain - Sardines",
    "slug": "enamel-keychain-sardines",
    "description": "Add a playful touch to your bag or keys with this Sardines keychain, featuring a glossy finish and an extra fish charm.",
    "longDescription": "Add a playful touch to your bag or keys with this Sardines keychain, featuring a glossy finish and an extra fish charm.",
    "price": 24,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/EKM014-02.jpg?v=1776365981",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/EKM014-sardines-enamel-keychain-lifestyle-2.jpg?v=1780495655",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/EKM014-sardines-enamel-keychain-lifestyle-1.jpg?v=1780495655",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/EKM014-01.jpg?v=1776365981"
    ],
    "category": "Custom Jewelry",
    "categorySlug": "custom-jewelry",
    "tags": [
      "5/1 Americana",
      "Accessories & Apparel",
      "Gifts for Friends",
      "Gifts Under $25",
      "Mainline",
      "New",
      "Seaside",
      "Summer Classics"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "enamel-keychain-sardines-v1",
        "title": "Sardines",
        "price": 24,
        "available": true
      }
    ],
    "materials": [
      "925 Sterling Silver"
    ],
    "specs": {
      "Metal": "925 Sterling Silver",
      "Finish": "Polished",
      "Hypoallergenic": "Yes",
      "Nickel-free": "Yes",
      "Engraving": "Laser engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-CUS-0001"
  },
  {
    "id": "enamel-keychain-chicken",
    "title": "Enamel Keychain - Chicken",
    "slug": "enamel-keychain-chicken",
    "description": "Add a playful touch to your bag or keys with this chicken-shaped keychain, featuring a glossy finish and an extra egg charm.",
    "longDescription": "Add a playful touch to your bag or keys with this chicken-shaped keychain, featuring a glossy finish and an extra egg charm.",
    "price": 24,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/EKM015-02_6d83d1a2-d111-4b08-b519-93b13ef8d32e.jpg?v=1776365999",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/EKM015-01.jpg?v=1776365999"
    ],
    "category": "Custom Jewelry",
    "categorySlug": "custom-jewelry",
    "tags": [
      "5/1 Americana",
      "Accessories & Apparel",
      "Country Home",
      "Home Sweet Home",
      "Mainline"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "enamel-keychain-chicken-v1",
        "title": "Chicken",
        "price": 24,
        "available": true
      }
    ],
    "materials": [
      "925 Sterling Silver"
    ],
    "specs": {
      "Metal": "925 Sterling Silver",
      "Finish": "Polished",
      "Hypoallergenic": "Yes",
      "Nickel-free": "Yes",
      "Engraving": "Laser engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-CUS-0002"
  },
  {
    "id": "enamel-keychain-butter-not-lose-em",
    "title": "Enamel Keychain - Butter Not Lose 'Em",
    "slug": "enamel-keychain-butter-not-lose-em",
    "description": "Add a playful touch to your bag or keys with this butter-shaped keychain, crafted in enamel with a glossy finish.",
    "longDescription": "Add a playful touch to your bag or keys with this butter-shaped keychain, crafted in enamel with a glossy finish.",
    "price": 24,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/EKM016-02_d0eec004-fdaa-428b-90dc-a8cb7a73e1d9.jpg?v=1776366023",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/EKM016-01.jpg?v=1776366023"
    ],
    "category": "Custom Jewelry",
    "categorySlug": "custom-jewelry",
    "tags": [
      "5/1 Americana",
      "Accessories & Apparel",
      "Country Home",
      "Gifts",
      "Gifts for Friends",
      "Gifts Under $25",
      "Home Sweet Home",
      "Mainline",
      "Seaside",
      "Summer Classics"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "enamel-keychain-butter-not-lose-em-v1",
        "title": "Butter Not Lose 'Em",
        "price": 24,
        "available": true
      }
    ],
    "materials": [
      "925 Sterling Silver"
    ],
    "specs": {
      "Metal": "925 Sterling Silver",
      "Finish": "Polished",
      "Hypoallergenic": "Yes",
      "Nickel-free": "Yes",
      "Engraving": "Laser engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-CUS-0003"
  },
  {
    "id": "spiral-notebook-pink-hydrangea",
    "title": "Spiral Notebook - Pink Hydrangea",
    "slug": "spiral-notebook-pink-hydrangea",
    "description": "Printed on heavy-weight textured paper, this softcover spiral notebook features an illustrated cover with Pink Hydrangea florals and gold foil accents. The notebook has 150 ruled, perforated pages, a ",
    "longDescription": "Printed on heavy-weight textured paper, this softcover spiral notebook features an illustrated cover with Pink Hydrangea florals and gold foil accents. The notebook has 150 ruled, perforated pages, a sturdy double-spiral binding, and pockets for extra storage.",
    "price": 18,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/JSM024-01_0884233a-c407-4a4e-9376-ca97e226bff3.jpg?v=1767039104",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/JSM024_StyledPDP_01.jpg?v=1767039104",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PinkHydrangea_StyledPDP_Group.jpg?v=1767039284",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/JSM024-04.jpg?v=1767979041",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/JSM024-05.jpg?v=1767979050"
    ],
    "category": "Custom Jewelry",
    "categorySlug": "custom-jewelry",
    "tags": [
      "Desk & Stationery",
      "force-sold-out",
      "Garden Study",
      "Gifts",
      "Gifts for Mom",
      "Gifts for the Gardener",
      "Gifts Under $25",
      "Gifts Under $50",
      "Mainline",
      "Spring 2026"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "spiral-notebook-pink-hydrangea-v1",
        "title": "Pink Hydrangea",
        "price": 18,
        "available": true
      }
    ],
    "materials": [
      "925 Sterling Silver"
    ],
    "specs": {
      "Metal": "925 Sterling Silver",
      "Finish": "Polished",
      "Hypoallergenic": "Yes",
      "Nickel-free": "Yes",
      "Engraving": "Laser engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-CUS-0004"
  },
  {
    "id": "pink-hydrangea-thank-you-cards-boxed-set",
    "title": "Pink Hydrangea Thank You Cards - Boxed Set",
    "slug": "pink-hydrangea-thank-you-cards-boxed-set",
    "description": "Our collection of thoughtful thank-you cards offers a beautiful way to show your appreciation. A blank interior lets your handwritten note take center stage.",
    "longDescription": "Our collection of thoughtful thank-you cards offers a beautiful way to show your appreciation. A blank interior lets your handwritten note take center stage.",
    "price": 28,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/GCT078-01_251a8080-0bab-4ea1-9c33-840d089ec3c3.jpg?v=1767902555",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/GCT078-02.jpg?v=1767902555"
    ],
    "category": "Custom Jewelry",
    "categorySlug": "custom-jewelry",
    "tags": [
      "Assorted Card Box",
      "Cards & Occasions",
      "Cards & Stationery",
      "Desk & Stationery",
      "Garden Study",
      "Greeting Cards",
      "Mainline",
      "Non-Drop Ship",
      "Non-DropShip",
      "Spring 2026"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "pink-hydrangea-thank-you-cards-boxed-set-v1",
        "title": "Boxed set of 8",
        "price": 28,
        "available": true
      }
    ],
    "materials": [
      "925 Sterling Silver"
    ],
    "specs": {
      "Metal": "925 Sterling Silver",
      "Finish": "Polished",
      "Hypoallergenic": "Yes",
      "Nickel-free": "Yes",
      "Engraving": "Laser engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-CUS-0005"
  },
  {
    "id": "monarch-thank-you-cards-boxed-set",
    "title": "Monarch Thank You Cards - Boxed Set",
    "slug": "monarch-thank-you-cards-boxed-set",
    "description": "One thing we love about greeting cards: for the price of a small stamp you can brighten someone else’s day. A fluttering of butterflies helps our Monarch Thank You take flight.",
    "longDescription": "One thing we love about greeting cards: for the price of a small stamp you can brighten someone else’s day. A fluttering of butterflies helps our Monarch Thank You take flight.",
    "price": 28,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/gct038-01_ce5c7bb0-3364-4f0d-be0b-1074351895cd.jpg?v=1775746954",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/gct038-02_24b2979a-bbd3-423d-984f-bdb1254ed5af.jpg?v=1775746954"
    ],
    "category": "Custom Jewelry",
    "categorySlug": "custom-jewelry",
    "tags": [
      "Assorted Card Box",
      "Cards & Occasions",
      "Cards & Stationery",
      "Curio",
      "Desk & Stationery",
      "Garden Study",
      "Greeting Cards",
      "imported",
      "Mainline",
      "Non-Drop Ship"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "monarch-thank-you-cards-boxed-set-v1",
        "title": "Boxed set of 8",
        "price": 28,
        "available": true
      }
    ],
    "materials": [
      "925 Sterling Silver"
    ],
    "specs": {
      "Metal": "925 Sterling Silver",
      "Finish": "Polished",
      "Hypoallergenic": "Yes",
      "Nickel-free": "Yes",
      "Engraving": "Laser engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-CUS-0006"
  },
  {
    "id": "curio-thank-you-cards-boxed-set",
    "title": "Curio Thank You Cards - Boxed Set",
    "slug": "curio-thank-you-cards-boxed-set",
    "description": "Our collection of thoughtful thank-you cards offer a beautiful way to show your appreciation. A blank interior lets your handwritten note take center stage.",
    "longDescription": "Our collection of thoughtful thank-you cards offer a beautiful way to show your appreciation. A blank interior lets your handwritten note take center stage.",
    "price": 28,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/gct065-01_33b2dce1-4f12-4dce-a212-f20eb6311871.jpg?v=1775746955",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/gct065-02_022241c5-5721-4e49-9640-09033d499209.jpg?v=1775746955"
    ],
    "category": "Custom Jewelry",
    "categorySlug": "custom-jewelry",
    "tags": [
      "Assorted Card Box",
      "Cards & Occasions",
      "Cards & Stationery",
      "Curio",
      "Desk & Stationery",
      "Garden Study",
      "Greeting Cards",
      "imported",
      "Mainline",
      "Museum Edit"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "curio-thank-you-cards-boxed-set-v1",
        "title": "Boxed set of 8",
        "price": 28,
        "available": true
      }
    ],
    "materials": [
      "925 Sterling Silver"
    ],
    "specs": {
      "Metal": "925 Sterling Silver",
      "Finish": "Polished",
      "Hypoallergenic": "Yes",
      "Nickel-free": "Yes",
      "Engraving": "Laser engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-CUS-0007"
  },
  {
    "id": "hot-air-balloon-birthday-cards-boxed-set",
    "title": "Hot Air Balloon Birthday Cards - Boxed Set",
    "slug": "hot-air-balloon-birthday-cards-boxed-set",
    "description": "Send a thoughtful message with one of our birthday greeting cards. A blank interior lets your handwritten note take center stage.",
    "longDescription": "Send a thoughtful message with one of our birthday greeting cards. A blank interior lets your handwritten note take center stage.",
    "price": 28,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/GCB113-01_6070b8d3-4cdf-49fa-b3e3-05d5a1604b0e.jpg?v=1775746952",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/GCB113-02_e59013ab-04ec-4d98-b3af-97efe4ac3bcd.jpg?v=1775746952"
    ],
    "category": "Custom Jewelry",
    "categorySlug": "custom-jewelry",
    "tags": [
      "Assorted Card Box",
      "Birthday Card",
      "Cards & Occasions",
      "Cards & Stationery",
      "Desk & Stationery",
      "Greeting Cards",
      "Mainline",
      "Non-Drop Ship",
      "Non-DropShip",
      "Spring 2026"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "hot-air-balloon-birthday-cards-boxed-set-v1",
        "title": "Boxed Set of 8",
        "price": 28,
        "available": true
      }
    ],
    "materials": [
      "925 Sterling Silver"
    ],
    "specs": {
      "Metal": "925 Sterling Silver",
      "Finish": "Polished",
      "Hypoallergenic": "Yes",
      "Nickel-free": "Yes",
      "Engraving": "Laser engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-CUS-0008"
  },
  {
    "id": "trellis-mother-s-day-card",
    "title": "Trellis Mother's Day Card - Single Card",
    "slug": "trellis-mother-s-day-card",
    "description": "Let Mom know you're thinking of her on Mother's Day with our thoughtful greeting cards. A blank interior lets your handwritten note take center stage.",
    "longDescription": "Let Mom know you're thinking of her on Mother's Day with our thoughtful greeting cards. A blank interior lets your handwritten note take center stage.",
    "price": 6.5,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/GCHM30-01_1.jpg?v=1771425853",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/GCHM30-MothersDayTrellisCard-Lifestyle-Web.jpg?v=1774289595",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/GCHM30-02.jpg?v=1774289595"
    ],
    "category": "Custom Jewelry",
    "categorySlug": "custom-jewelry",
    "tags": [
      "Cards & Occasions",
      "Cards & Stationery",
      "Desk & Stationery",
      "Greeting Cards",
      "Mainline",
      "Mother's Day",
      "Mother's Day Gifts by Price",
      "Spring 2026"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "trellis-mother-s-day-card-v1",
        "title": "Single Card",
        "price": 6.5,
        "available": true
      }
    ],
    "materials": [
      "925 Sterling Silver"
    ],
    "specs": {
      "Metal": "925 Sterling Silver",
      "Finish": "Polished",
      "Hypoallergenic": "Yes",
      "Nickel-free": "Yes",
      "Engraving": "Laser engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-CUS-0009"
  },
  {
    "id": "place-cards-garden-study",
    "title": "Place Cards - Garden Study",
    "slug": "place-cards-garden-study",
    "description": "Illustrated with unique Garden Study florals, this set of 8 printed place cards (2 of each design) brightens every seat at the table.",
    "longDescription": "Illustrated with unique Garden Study florals, this set of 8 printed place cards (2 of each design) brightens every seat at the table.",
    "price": 10,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/KPC005-01_3bf14cfe-6ac3-4123-984a-347ff73f6c21.jpg?v=1774281548",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/KPC005-02_f343c11e-33ec-4c49-8c32-5e1b236d0b40.jpg?v=1774288591",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/KPC005-03_d261a547-2f2a-4685-960b-70a0afb1c24a.jpg?v=1774288591",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/KPC005-04_fac0c7da-753f-46b2-bfc9-e3aef4355570.jpg?v=1774288591",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/KPC005-05.jpg?v=1774288591"
    ],
    "category": "Custom Jewelry",
    "categorySlug": "custom-jewelry",
    "tags": [
      "Dinnerware",
      "Garden Study",
      "Kitchen & Dining",
      "Mainline",
      "Mother's Day",
      "Mother's Day Gifts by Price",
      "Party Supplies",
      "Party Tableware",
      "Serveware",
      "Table Linens"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "place-cards-garden-study-v1",
        "title": "Garden Study",
        "price": 10,
        "available": true
      }
    ],
    "materials": [
      "925 Sterling Silver"
    ],
    "specs": {
      "Metal": "925 Sterling Silver",
      "Finish": "Polished",
      "Hypoallergenic": "Yes",
      "Nickel-free": "Yes",
      "Engraving": "Laser engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-CUS-0010"
  },
  {
    "id": "packable-rain-poncho-rose-study",
    "title": "Packable Rain Poncho - Rose Study",
    "slug": "packable-rain-poncho-rose-study",
    "description": "Rainy days have met their match: This water-resistant rain poncho features illustrated roses and packs neatly into an included pouch.",
    "longDescription": "Rainy days have met their match: This water-resistant rain poncho features illustrated roses and packs neatly into an included pouch.",
    "price": 50,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TRP003-01.jpg?v=1774281575",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/trp003-rose-study-packable-rain-poncho-lifestyle-front.jpg?v=1775170922",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/trp003-rose-study-packable-rain-poncho-lifestyle-back.jpg?v=1775170922",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TRP003-02.jpg?v=1775170922",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TRP003-03.jpg?v=1775170922"
    ],
    "category": "Custom Jewelry",
    "categorySlug": "custom-jewelry",
    "tags": [
      "Accessories & Apparel",
      "Garden",
      "Garden Study",
      "Gifts",
      "Gifts for the Gardener",
      "Gifts Under $25",
      "Gifts Under $50",
      "Mainline",
      "Mother's Day",
      "Mother's Day Gifts by Price"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "packable-rain-poncho-rose-study-v1",
        "title": "Rose Study",
        "price": 50,
        "available": true
      }
    ],
    "materials": [
      "925 Sterling Silver"
    ],
    "specs": {
      "Metal": "925 Sterling Silver",
      "Finish": "Polished",
      "Hypoallergenic": "Yes",
      "Nickel-free": "Yes",
      "Engraving": "Laser engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-CUS-0011"
  },
  {
    "id": "baseball-cap-garden-study",
    "title": "Baseball Cap - Garden Study",
    "slug": "baseball-cap-garden-study",
    "description": "This classic, six-panel baseball cap is complete with three embroidered motifs—an illustrated rose on the front, a bunch of sunflowers on the back, and a ladybug on the brim. An adjustable strap allow",
    "longDescription": "This classic, six-panel baseball cap is complete with three embroidered motifs—an illustrated rose on the front, a bunch of sunflowers on the back, and a ladybug on the brim. An adjustable strap allows for the perfect fit.",
    "price": 38,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HBC015-01.jpg?v=1774281605",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HBC015-GardenStudyBaseballCap-OnModel-Web.jpg?v=1774560124",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/hbc015-garden-study-baseball-cap-lifestyle-back.jpg?v=1778698792",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HBC015-GardenStudyBaseballCap-Lifestyle-Web.jpg?v=1774560124",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HBC015-03.jpg?v=1774560124"
    ],
    "category": "Custom Jewelry",
    "categorySlug": "custom-jewelry",
    "tags": [
      "Accessories & Apparel",
      "Apparel",
      "Best Seller",
      "Garden",
      "Garden Study",
      "Gifts",
      "Gifts for Mom",
      "Gifts for the Gardener",
      "Gifts Under $25",
      "Gifts Under $50"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "baseball-cap-garden-study-v1",
        "title": "Garden Study",
        "price": 38,
        "available": true
      }
    ],
    "materials": [
      "925 Sterling Silver"
    ],
    "specs": {
      "Metal": "925 Sterling Silver",
      "Finish": "Polished",
      "Hypoallergenic": "Yes",
      "Nickel-free": "Yes",
      "Engraving": "Laser engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-CUS-0012"
  },
  {
    "id": "bucket-garden-study",
    "title": "Bucket - Garden Study",
    "slug": "bucket-garden-study",
    "description": "A gardener’s best friend, this multipurpose garden bucket is a sturdy, 3.5-gallon style with illustrated florals and a metal handle.",
    "longDescription": "A gardener’s best friend, this multipurpose garden bucket is a sturdy, 3.5-gallon style with illustrated florals and a metal handle.",
    "price": 28,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/GBG001-01.jpg?v=1774281703",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/GBG001-BucketLifestyle-Web.jpg?v=1774288713",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/GBG001-03.jpg?v=1774288713",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/GBG001-02.jpg?v=1774288713"
    ],
    "category": "Custom Jewelry",
    "categorySlug": "custom-jewelry",
    "tags": [
      "Best Seller",
      "Decor",
      "Garden",
      "Garden Study",
      "Gifts",
      "Gifts for the Gardener",
      "Gifts Under $25",
      "Gifts Under $50",
      "Mainline",
      "Mother's Day"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "bucket-garden-study-v1",
        "title": "Garden Study",
        "price": 28,
        "available": true
      }
    ],
    "materials": [
      "925 Sterling Silver"
    ],
    "specs": {
      "Metal": "925 Sterling Silver",
      "Finish": "Polished",
      "Hypoallergenic": "Yes",
      "Nickel-free": "Yes",
      "Engraving": "Laser engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-CUS-0013"
  },
  {
    "id": "gardening-tool-set-garden-study",
    "title": "Gardening Tool Set - Garden Study",
    "slug": "gardening-tool-set-garden-study",
    "description": "Gardening essentials with a little extra charm. Crafted in durable stainless steel with smooth wooden handles, our three-piece tool set includes an illustrated fork, shovel, and pruner.",
    "longDescription": "Gardening essentials with a little extra charm. Crafted in durable stainless steel with smooth wooden handles, our three-piece tool set includes an illustrated fork, shovel, and pruner.",
    "price": 68,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/GTS001-01_22cf9542-c064-4c86-9d29-69ac7bcaf3f6.jpg?v=1774281926",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/GTS001-GardenStudyToolSet-Lifestyle1-Web.jpg?v=1774288461",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/GTS001-GardenStudyToolSet-Lifestyle2-Web.jpg?v=1774288461",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/GTS001-02.jpg?v=1774288461",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/GTS001-03.jpg?v=1774288461"
    ],
    "category": "Custom Jewelry",
    "categorySlug": "custom-jewelry",
    "tags": [
      "Decor",
      "Garden",
      "Garden Study",
      "Gifts",
      "Gifts for the Gardener",
      "Gifts Under $100",
      "Gifts Under $25",
      "Gifts Under $50",
      "Mainline",
      "Mother's Day"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "gardening-tool-set-garden-study-v1",
        "title": "Garden Study",
        "price": 68,
        "available": true
      }
    ],
    "materials": [
      "925 Sterling Silver"
    ],
    "specs": {
      "Metal": "925 Sterling Silver",
      "Finish": "Polished",
      "Hypoallergenic": "Yes",
      "Nickel-free": "Yes",
      "Engraving": "Laser engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-CUS-0014"
  },
  {
    "id": "cotton-napkin-set-garden-study",
    "title": "Cotton Napkin Set - Garden Study",
    "slug": "cotton-napkin-set-garden-study",
    "description": "Elevate each place setting with this set of four cotton napkins, featuring unique embroidered florals and contrasting trim.",
    "longDescription": "Elevate each place setting with this set of four cotton napkins, featuring unique embroidered florals and contrasting trim.",
    "price": 54,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TLNP08-06.jpg?v=1774281957",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/tlnp08-garden-study-napkin-set-lifestyle.jpg?v=1775170963",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TLNP08-GardenStudyEmbroideredCottonNapkins-Lifestyle-Web.jpg?v=1775170963",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TLNP08-07.jpg?v=1775170963",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TLNP08-02_90d33102-a98e-4add-a5fa-137a2285a129.jpg?v=1775170963"
    ],
    "category": "Custom Jewelry",
    "categorySlug": "custom-jewelry",
    "tags": [
      "Garden Study",
      "Gifts",
      "Gifts for Newlyweds",
      "Gifts for the Gardener",
      "Gifts for the Hostess",
      "Hostess",
      "Kitchen & Dining",
      "Mainline",
      "Mother's Day",
      "Mother's Day Gifts by Price"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "cotton-napkin-set-garden-study-v1",
        "title": "Garden Study",
        "price": 54,
        "available": true
      }
    ],
    "materials": [
      "925 Sterling Silver"
    ],
    "specs": {
      "Metal": "925 Sterling Silver",
      "Finish": "Polished",
      "Hypoallergenic": "Yes",
      "Nickel-free": "Yes",
      "Engraving": "Laser engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-CUS-0015"
  },
  {
    "id": "cotton-tablecloth-garden-study",
    "title": "Cotton Tablecloth - Garden Study",
    "slug": "cotton-tablecloth-garden-study",
    "description": "Available in 2 sizes, this 100% cotton tablecloth elevates your dining table with detailed Garden Study florals and metallic accents.",
    "longDescription": "Available in 2 sizes, this 100% cotton tablecloth elevates your dining table with detailed Garden Study florals and metallic accents.",
    "price": 109,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TLTC05-02.jpg?v=1774281981",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TLTC05-03.jpg?v=1774281981",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TLTC05-01.jpg?v=1774281981"
    ],
    "category": "Custom Jewelry",
    "categorySlug": "custom-jewelry",
    "tags": [
      "Garden Study",
      "Gifts",
      "Gifts for the Hostess",
      "Gifts Under $100",
      "Gifts Under $25",
      "Gifts Under $50",
      "Hostess",
      "Kitchen & Dining",
      "Mainline",
      "Mother's Day"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "cotton-tablecloth-garden-study-v1",
        "title": "Garden Study / Small",
        "price": 109,
        "available": true
      },
      {
        "id": "cotton-tablecloth-garden-study-v2",
        "title": "Garden Study / Large",
        "price": 119,
        "available": true
      }
    ],
    "materials": [
      "925 Sterling Silver"
    ],
    "specs": {
      "Metal": "925 Sterling Silver",
      "Finish": "Polished",
      "Hypoallergenic": "Yes",
      "Nickel-free": "Yes",
      "Engraving": "Laser engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-CUS-0016"
  },
  {
    "id": "large-porcelain-serving-platter-garden-study",
    "title": "Large Porcelain Serving Platter - Garden Study",
    "slug": "large-porcelain-serving-platter-garden-study",
    "description": "Serve hors d'oeuvres or family-style dishes on this elegant porcelain platter, featuring a collection of Garden Study illustrations, metallic gold accents, and a gold-painted edge.",
    "longDescription": "Serve hors d'oeuvres or family-style dishes on this elegant porcelain platter, featuring a collection of Garden Study illustrations, metallic gold accents, and a gold-painted edge.",
    "price": 68,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TST007-01_95b999ec-9563-403e-bf35-02dacac8f343.jpg?v=1774281998",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/tst007-garden-study-porcelain-serving-platter-lifestyle.jpg?v=1775171000",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/tlnp08-garden-study-napkin-set-lifestyle_1578d9d5-cb01-417c-9923-9b36b552acd2.jpg?v=1775171000",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TST007-GardenStudyServingPlatter-Lifestyle-Web.jpg?v=1775171000",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TST007-03.jpg?v=1775171000"
    ],
    "category": "Custom Jewelry",
    "categorySlug": "custom-jewelry",
    "tags": [
      "Garden Study",
      "Gifts",
      "Gifts for Newlyweds",
      "Gifts for the Gardener",
      "Gifts for the Hostess",
      "Gifts Under $100",
      "Gifts Under $25",
      "Gifts Under $50",
      "Hostess",
      "Kitchen & Dining"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "large-porcelain-serving-platter-garden-study-v1",
        "title": "Garden Study",
        "price": 68,
        "available": true
      }
    ],
    "materials": [
      "925 Sterling Silver"
    ],
    "specs": {
      "Metal": "925 Sterling Silver",
      "Finish": "Polished",
      "Hypoallergenic": "Yes",
      "Nickel-free": "Yes",
      "Engraving": "Laser engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-CUS-0017"
  },
  {
    "id": "wax-seal-set-garden-study",
    "title": "Wax Seal Set - Garden Study",
    "slug": "wax-seal-set-garden-study",
    "description": "Give your letters a lovely finish with this set of 32 wax seals. Stowed in a decorative tin, the seals are pre-stamped and attach to your notes with adhesive backing.",
    "longDescription": "Give your letters a lovely finish with this set of 32 wax seals. Stowed in a decorative tin, the seals are pre-stamped and attach to your notes with adhesive backing.",
    "price": 26,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/ESW001-02.jpg?v=1774282131",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/esw001-garden-study-wax-seal-set-lifestyle.jpg?v=1775171109",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/ESW001-GardenStudyWaxSealSet-Lifestyle-Web.jpg?v=1775171109",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/ESW001-04.jpg?v=1775171109",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/ESW001-03.jpg?v=1775171109"
    ],
    "category": "Custom Jewelry",
    "categorySlug": "custom-jewelry",
    "tags": [
      "Cards & Stationery",
      "Desk & Stationery",
      "Garden Study",
      "Gifts",
      "Gifts for the Gardener",
      "Mainline",
      "Mother's Day",
      "Mother's Day Gifts by Price",
      "Spring 2026",
      "Stationery Accessories"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "wax-seal-set-garden-study-v1",
        "title": "Garden Study",
        "price": 26,
        "available": true
      }
    ],
    "materials": [
      "925 Sterling Silver"
    ],
    "specs": {
      "Metal": "925 Sterling Silver",
      "Finish": "Polished",
      "Hypoallergenic": "Yes",
      "Nickel-free": "Yes",
      "Engraving": "Laser engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-CUS-0018"
  },
  {
    "id": "taxi-enamel-keychain",
    "title": "Enamel Keychain - Taxi",
    "slug": "taxi-enamel-keychain",
    "description": "Beep beep! Get across town with our yellow taxi enamel keychain, featuring a glossy finish.",
    "longDescription": "Beep beep! Get across town with our yellow taxi enamel keychain, featuring a glossy finish.",
    "price": 24,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/EKM012-01.jpg?v=1762200913",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/EKM012-02.jpg?v=1720721064"
    ],
    "category": "Custom Jewelry",
    "categorySlug": "custom-jewelry",
    "tags": [
      "Accessories & Apparel",
      "Gifts",
      "Gifts for the Traveler",
      "imported",
      "Mainline",
      "Sale Allowed",
      "Take10"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "taxi-enamel-keychain-v1",
        "title": "Taxi",
        "price": 24,
        "available": true
      }
    ],
    "materials": [
      "925 Sterling Silver"
    ],
    "specs": {
      "Metal": "925 Sterling Silver",
      "Finish": "Polished",
      "Hypoallergenic": "Yes",
      "Nickel-free": "Yes",
      "Engraving": "Laser engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-CUS-0019"
  },
  {
    "id": "porcelain-dinner-plate-set-rosette",
    "title": "Porcelain Dinner Plate Set - Rosette",
    "slug": "porcelain-dinner-plate-set-rosette",
    "description": "Elevate your table with these charming, blush-colored dinner plates, featuring detailed Rosette florals, shimmering gold accents, and gold-painted edges.",
    "longDescription": "Elevate your table with these charming, blush-colored dinner plates, featuring detailed Rosette florals, shimmering gold accents, and gold-painted edges.",
    "price": 108,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TPD004-01.jpg?v=1772551825",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TPD004-rosette-porcelain-dinner-plate-lifestyle.jpg?v=1775488535",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RosetteTablecloth-Lifestyle-Web.jpg?v=1775488563",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TPD004-04.jpg?v=1775488535",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TPD004-02_5bdcdcb6-a2c7-4a84-bfdf-37d8654d576f.jpg?v=1775488535"
    ],
    "category": "Custom Jewelry",
    "categorySlug": "custom-jewelry",
    "tags": [
      "3/10 Country Farm Launch",
      "Country Home",
      "Dinnerware",
      "Gifts",
      "Gifts for Newlyweds",
      "Gifts for the Hostess",
      "Gifts Under $100",
      "Gifts Under $25",
      "Gifts Under $50",
      "Hostess"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "porcelain-dinner-plate-set-rosette-v1",
        "title": "Rosette",
        "price": 108,
        "available": true
      }
    ],
    "materials": [
      "925 Sterling Silver"
    ],
    "specs": {
      "Metal": "925 Sterling Silver",
      "Finish": "Polished",
      "Hypoallergenic": "Yes",
      "Nickel-free": "Yes",
      "Engraving": "Laser engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-CUS-0020"
  },
  {
    "id": "porcelain-dessert-plate-set-rosette",
    "title": "Porcelain Dessert Plate Set - Rosette",
    "slug": "porcelain-dessert-plate-set-rosette",
    "description": "Detailed Rosette florals adorn this set of porcelain dessert plates, featuring four unique colorways, shimmering gold accents, and gold-painted edges.",
    "longDescription": "Detailed Rosette florals adorn this set of porcelain dessert plates, featuring four unique colorways, shimmering gold accents, and gold-painted edges.",
    "price": 78,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TPS008-01.jpg?v=1772553483",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TPD004-RosettePlates-Lifestyle-Web.jpg?v=1775488563",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TPS008-rosette-porcelain-dessert-plates-lifestyle.jpg?v=1775488563",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TPS008-10.jpg?v=1775488563"
    ],
    "category": "Custom Jewelry",
    "categorySlug": "custom-jewelry",
    "tags": [
      "3/10 Country Farm Launch",
      "Country Home",
      "Dinnerware",
      "Gifts",
      "Gifts for the Hostess",
      "Gifts Under $100",
      "Gifts Under $25",
      "Gifts Under $50",
      "Hostess",
      "Kitchen & Dining"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "porcelain-dessert-plate-set-rosette-v1",
        "title": "Rosette",
        "price": 78,
        "available": true
      }
    ],
    "materials": [
      "925 Sterling Silver"
    ],
    "specs": {
      "Metal": "925 Sterling Silver",
      "Finish": "Polished",
      "Hypoallergenic": "Yes",
      "Nickel-free": "Yes",
      "Engraving": "Laser engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-CUS-0021"
  },
  {
    "id": "cotton-napkin-set-rosette",
    "title": "Cotton Napkin Set - Rosette",
    "slug": "cotton-napkin-set-rosette",
    "description": "Elevate each place setting with this cotton napkin set, featuring charming Rosette florals and contrasting rick rack trim.",
    "longDescription": "Elevate each place setting with this cotton napkin set, featuring charming Rosette florals and contrasting rick rack trim.",
    "price": 54,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TLNP09-06.jpg?v=1772821879",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/2026.023035.jpg?v=1772821879",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/2026.023032.jpg?v=1772821879",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TLNP09-09.jpg?v=1772821879",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TLNP09-08.jpg?v=1772821879"
    ],
    "category": "Custom Jewelry",
    "categorySlug": "custom-jewelry",
    "tags": [
      "3/10 Country Farm Launch",
      "Country Home",
      "Gifts",
      "Gifts for the Hostess",
      "Gifts Under $100",
      "Gifts Under $25",
      "Gifts Under $50",
      "Hostess",
      "Kitchen & Dining",
      "Mainline"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "cotton-napkin-set-rosette-v1",
        "title": "Rosette",
        "price": 54,
        "available": true
      }
    ],
    "materials": [
      "925 Sterling Silver"
    ],
    "specs": {
      "Metal": "925 Sterling Silver",
      "Finish": "Polished",
      "Hypoallergenic": "Yes",
      "Nickel-free": "Yes",
      "Engraving": "Laser engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-CUS-0022"
  },
  {
    "id": "porcelain-measuring-spoons-home-sweet-home",
    "title": "Porcelain Measuring Spoons - Home Sweet Home",
    "slug": "porcelain-measuring-spoons-home-sweet-home",
    "description": "A charming yet functional kitchen essential, this set of four porcelain measuring spoons features 1 Tbsp, 1 tsp, 1/2 tsp, and 1/4 tsp measurements, with unique illustrations on each spoon.",
    "longDescription": "A charming yet functional kitchen essential, this set of four porcelain measuring spoons features 1 Tbsp, 1 tsp, 1/2 tsp, and 1/4 tsp measurements, with unique illustrations on each spoon.",
    "price": 38,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/KMS001-01.jpg?v=1772552394",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/2026.023000.jpg?v=1775487298",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/2026.022986.jpg?v=1775487298",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/KMS001-03_1df06af7-c662-4100-8b90-daa07300ee73.jpg?v=1775487298",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/KMS001-04_4d8465ae-1fdd-471e-8421-b5533043af47.jpg?v=1775487298"
    ],
    "category": "Custom Jewelry",
    "categorySlug": "custom-jewelry",
    "tags": [
      "3/10 Country Farm Launch",
      "Country Home",
      "Gifts",
      "Gifts Under $25",
      "Gifts Under $50",
      "Home Sweet Home",
      "Hostess",
      "Kitchen & Dining",
      "Kitchen Accessories",
      "Mainline"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "porcelain-measuring-spoons-home-sweet-home-v1",
        "title": "Home Sweet Home",
        "price": 38,
        "available": true
      }
    ],
    "materials": [
      "925 Sterling Silver"
    ],
    "specs": {
      "Metal": "925 Sterling Silver",
      "Finish": "Polished",
      "Hypoallergenic": "Yes",
      "Nickel-free": "Yes",
      "Engraving": "Laser engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-CUS-0023"
  },
  {
    "id": "cotton-tablecloth-rosette",
    "title": "Cotton Tablecloth - Rosette",
    "slug": "cotton-tablecloth-rosette",
    "description": "Available in 2 sizes, this 100% cotton tablecloth elevates your dining table with a border of charming Rosette florals and contrasting rick rack trim.",
    "longDescription": "Available in 2 sizes, this 100% cotton tablecloth elevates your dining table with a border of charming Rosette florals and contrasting rick rack trim.",
    "price": 109,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TLTC06-02.jpg?v=1772552504",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TLTC06-03.jpg?v=1774289697",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TLTC06-70x90-01.jpg?v=1774289697"
    ],
    "category": "Custom Jewelry",
    "categorySlug": "custom-jewelry",
    "tags": [
      "3/10 Country Farm Launch",
      "Country Home",
      "Gifts",
      "Gifts for the Hostess",
      "Gifts Under $100",
      "Gifts Under $25",
      "Gifts Under $50",
      "Hostess",
      "Kitchen & Dining",
      "Mainline"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "cotton-tablecloth-rosette-v1",
        "title": "Rosette / Small",
        "price": 109,
        "available": true
      },
      {
        "id": "cotton-tablecloth-rosette-v2",
        "title": "Rosette / Large",
        "price": 119,
        "available": true
      }
    ],
    "materials": [
      "925 Sterling Silver"
    ],
    "specs": {
      "Metal": "925 Sterling Silver",
      "Finish": "Polished",
      "Hypoallergenic": "Yes",
      "Nickel-free": "Yes",
      "Engraving": "Laser engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-CUS-0024"
  },
  {
    "id": "umbrella-home-sweet-home",
    "title": "Umbrella - Home Sweet Home",
    "slug": "umbrella-home-sweet-home",
    "description": "No rainy day blues here. Easily portable, our Home Sweet Home umbrella has an illustrated sleeve, an auto open function, a wrist strap, and a classic wooden duck handle for an extra dose of charm.",
    "longDescription": "No rainy day blues here. Easily portable, our Home Sweet Home umbrella has an illustrated sleeve, an auto open function, a wrist strap, and a classic wooden duck handle for an extra dose of charm.",
    "price": 40,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/UMB017-01_3bb34899-5bba-4c3e-bf48-a172f26b7c1b.jpg?v=1772552655",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/2026.020210.jpg?v=1772562900",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/UMB017-02.jpg?v=1772562900",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/UMB017-03.jpg?v=1772562900",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/UMB017-04.jpg?v=1772562900"
    ],
    "category": "Custom Jewelry",
    "categorySlug": "custom-jewelry",
    "tags": [
      "3/10 Country Farm Launch",
      "Accessories & Apparel",
      "Country Home",
      "Gifts",
      "Gifts Under $25",
      "Gifts Under $50",
      "Home Sweet Home",
      "Mainline",
      "Spring 2026",
      "Travel Accessories"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "umbrella-home-sweet-home-v1",
        "title": "Home Sweet Home",
        "price": 40,
        "available": true
      }
    ],
    "materials": [
      "925 Sterling Silver"
    ],
    "specs": {
      "Metal": "925 Sterling Silver",
      "Finish": "Polished",
      "Hypoallergenic": "Yes",
      "Nickel-free": "Yes",
      "Engraving": "Laser engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-CUS-0025"
  },
  {
    "id": "embroidered-guest-book-home-sweet-home",
    "title": "Embroidered Guest Book - Home Sweet Home",
    "slug": "embroidered-guest-book-home-sweet-home",
    "description": "A one-of-a-kind keepsake, our embroidered guest book is a large hardcover journal with 144 interior pages, half lined and half blank so guests can write a note, add a sketch, or paste a photo. The cov",
    "longDescription": "A one-of-a-kind keepsake, our embroidered guest book is a large hardcover journal with 144 interior pages, half lined and half blank so guests can write a note, add a sketch, or paste a photo. The cover is wrapped in book cloth and embroidered with nostalgic, cross stitch-inspired illustrations and text. A grosgrain ribbon bookmark saves your place.",
    "price": 52,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/JGB004-01_3a951b6a-9749-4faa-bffe-9082d9145170.jpg?v=1772552745",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/2026.022955.jpg?v=1772563120",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/2026.020210_0771e1bf-5fd9-4a57-9a57-82763448f255.jpg?v=1772563120",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/JGB004-04.jpg?v=1772563120",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/JGB004-02_8b27012e-dd96-4166-9b48-f517147aea54.jpg?v=1772563120"
    ],
    "category": "Custom Jewelry",
    "categorySlug": "custom-jewelry",
    "tags": [
      "3/10 Country Farm Launch",
      "Country Home",
      "Desk & Stationery",
      "Gifts",
      "Gifts for Newlyweds",
      "Gifts Under $100",
      "Gifts Under $25",
      "Gifts Under $50",
      "Home Sweet Home",
      "Hostess"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "embroidered-guest-book-home-sweet-home-v1",
        "title": "Home Sweet Home",
        "price": 52,
        "available": true
      }
    ],
    "materials": [
      "925 Sterling Silver"
    ],
    "specs": {
      "Metal": "925 Sterling Silver",
      "Finish": "Polished",
      "Hypoallergenic": "Yes",
      "Nickel-free": "Yes",
      "Engraving": "Laser engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-CUS-0026"
  },
  {
    "id": "checklist-notepad-home-sweet-home",
    "title": "Checklist Notepad - Home Sweet Home",
    "slug": "checklist-notepad-home-sweet-home",
    "description": "An illustrated notepad with a playful title and tear-off sheets, ideal for notes and to-do lists alike.",
    "longDescription": "An illustrated notepad with a playful title and tear-off sheets, ideal for notes and to-do lists alike.",
    "price": 14,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/NPM054-01_1b545d52-b7a3-41f8-86df-672a99e79ca3.jpg?v=1772552775",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/npm054-home-sweet-home-checklist-notepad-lifestyle.jpg?v=1775171437",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/2026.023051.jpg?v=1775171437",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/NPM054-03.jpg?v=1775171437",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/NPM054-02.jpg?v=1775171437"
    ],
    "category": "Custom Jewelry",
    "categorySlug": "custom-jewelry",
    "tags": [
      "3/10 Country Farm Launch",
      "Country Home",
      "Desk & Stationery",
      "Gifts",
      "Gifts Under $25",
      "Home Sweet Home",
      "Mainline",
      "sets: Lined",
      "Spring 2026"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "checklist-notepad-home-sweet-home-v1",
        "title": "Home Sweet Home",
        "price": 14,
        "available": true
      }
    ],
    "materials": [
      "925 Sterling Silver"
    ],
    "specs": {
      "Metal": "925 Sterling Silver",
      "Finish": "Polished",
      "Hypoallergenic": "Yes",
      "Nickel-free": "Yes",
      "Engraving": "Laser engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-CUS-0027"
  },
  {
    "id": "pocket-notebook-set-home-sweet-home",
    "title": "Pocket Notebook Set - Home Sweet Home",
    "slug": "pocket-notebook-set-home-sweet-home",
    "description": "Never lose track of an idea with this set of notebooks, perfectly sized for tucking into bags, backpacks, and back pockets. Each notebook features gold foil accents and 32 unlined pages.",
    "longDescription": "Never lose track of an idea with this set of notebooks, perfectly sized for tucking into bags, backpacks, and back pockets. Each notebook features gold foil accents and 32 unlined pages.",
    "price": 12,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/JPM027-01_aa930f81-7fc0-451f-ad8b-7c6c143cea42.jpg?v=1772553526",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/2026.023016.jpg?v=1772563518",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/JPM027-02.jpg?v=1772563518",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/JPM027-03.jpg?v=1772563518",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/JPM027-04.jpg?v=1772563518"
    ],
    "category": "Custom Jewelry",
    "categorySlug": "custom-jewelry",
    "tags": [
      "3/10 Country Farm Launch",
      "Country Home",
      "Desk & Stationery",
      "Gifts",
      "Gifts Under $25",
      "Home Sweet Home",
      "Journals & Notebooks Sets",
      "Mainline",
      "Spring 2026"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "pocket-notebook-set-home-sweet-home-v1",
        "title": "Home Sweet Home",
        "price": 12,
        "available": true
      }
    ],
    "materials": [
      "925 Sterling Silver"
    ],
    "specs": {
      "Metal": "925 Sterling Silver",
      "Finish": "Polished",
      "Hypoallergenic": "Yes",
      "Nickel-free": "Yes",
      "Engraving": "Laser engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-CUS-0028"
  },
  {
    "id": "tie-6151-0001",
    "title": "Brendan Fernandes X The Tie Bar Black Pretty Studs Peekaboo Tie",
    "slug": "tie-6151-0001",
    "description": "A sharp black tie with unexpected detail, designed to shift classic tailoring into new territory.",
    "longDescription": "A sharp black tie with unexpected detail, designed to shift classic tailoring into new territory.",
    "price": 38,
    "images": [
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q226_tie-6151-0001_main.jpg?v=1782329869",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q226_tie-6151-0001_1.jpg?v=1782329869",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q226_tie-6151-0001_2.jpg?v=1782329869",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q226_tie-6151-0001_swatch.jpg?v=1782329869"
    ],
    "category": "Custom Jewelry",
    "categorySlug": "custom-jewelry",
    "tags": [
      "b2b",
      "Collection:Artist Collaborations",
      "Color:Black",
      "cybersale",
      "Design:Brendan Fernandes x The Tie Bar Pretty Studs Peekaboo",
      "Discount:20",
      "Matching Suit:Grey",
      "Matching Suit:Khaki",
      "Matching Suit:Navy",
      "Material:Silk"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "tie-6151-0001-v1",
        "title": "Skinny",
        "price": 38,
        "available": true
      }
    ],
    "materials": [
      "925 Sterling Silver"
    ],
    "specs": {
      "Metal": "925 Sterling Silver",
      "Finish": "Polished",
      "Hypoallergenic": "Yes",
      "Nickel-free": "Yes",
      "Engraving": "Laser engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-CUS-0029"
  },
  {
    "id": "tie-6150-0430",
    "title": "Brendan Fernandes X The Tie Bar Blush Pretty Peekaboo Studs Tie",
    "slug": "tie-6150-0430",
    "description": "Soft blush meets bold detail in a tie that blends delicate charm with modern edge.",
    "longDescription": "Soft blush meets bold detail in a tie that blends delicate charm with modern edge.",
    "price": 38,
    "images": [
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q226_tie-6150-0430_main.jpg?v=1782329979",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q226_tie-6150-0430_1.jpg?v=1782329978",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q226_tie-6150-0430_2.jpg?v=1782329979",
      "https://cdn.shopify.com/s/files/1/0505/7019/9217/files/PDP_Q226_tie-6150-0430_swatch.jpg?v=1782329979"
    ],
    "category": "Custom Jewelry",
    "categorySlug": "custom-jewelry",
    "tags": [
      "b2b",
      "Collection:Artist Collaborations",
      "Color:Pink",
      "cybersale",
      "Design:Brendan Fernandes x The Tie Bar Pretty Peekaboo Studs",
      "Discount:20",
      "Matching Suit:Grey",
      "Matching Suit:Khaki",
      "Matching Suit:Navy",
      "Material:Silk"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "tie-6150-0430-v1",
        "title": "Skinny",
        "price": 38,
        "available": true
      }
    ],
    "materials": [
      "925 Sterling Silver"
    ],
    "specs": {
      "Metal": "925 Sterling Silver",
      "Finish": "Polished",
      "Hypoallergenic": "Yes",
      "Nickel-free": "Yes",
      "Engraving": "Laser engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-CUS-0030"
  },
  {
    "id": "knotted-headband-americana-stripe",
    "title": "Knotted Headband - Americana Stripe",
    "slug": "knotted-headband-americana-stripe",
    "description": "Top off your look with this knotted fabric headband, featuring summery Americana artwork wrapped around a comfortable structured band. Crystal embellishments give this classic accessory a little extra",
    "longDescription": "Top off your look with this knotted fabric headband, featuring summery Americana artwork wrapped around a comfortable structured band. Crystal embellishments give this classic accessory a little extra sparkle.",
    "price": 26,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HAH029-01.jpg?v=1776366037",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/2026.044127.jpg?v=1777482032",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/2026.044576.jpg?v=1777482032",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HAH029-02.jpg?v=1776366037",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HAH029-03.jpg?v=1776366037"
    ],
    "category": "Monogrammed Accessories",
    "categorySlug": "accessories",
    "tags": [
      "5/1 Americana",
      "Accessories & Apparel",
      "Americana",
      "Apparel",
      "final-sale",
      "Gifts",
      "Gifts Under $25",
      "Gifts Under $50",
      "Mainline",
      "Summer Classics"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "knotted-headband-americana-stripe-v1",
        "title": "Americana Stripe",
        "price": 26,
        "available": true
      }
    ],
    "materials": [
      "Full-Grain Leather",
      "Brass Hardware"
    ],
    "specs": {
      "Material": "Full-Grain Leather / Brass Hardware",
      "Hardware": "Antique brass",
      "Lining": "Cotton twill",
      "Edge": "Painted edges",
      "Personalization": "Debossed or engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-ACC-0001"
  },
  {
    "id": "claw-clip-set-hydrangea",
    "title": "Large Claw Clip Set - Hydrangea",
    "slug": "claw-clip-set-hydrangea",
    "description": "Pull your hair back with this set of two Hydrangea claw clips in two colorways: classic blue and a soft blush pink.",
    "longDescription": "Pull your hair back with this set of two Hydrangea claw clips in two colorways: classic blue and a soft blush pink.",
    "price": 22,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HAL00301.jpg?v=1776366062",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HAL003-hydrangea-large-claw-clip-set-lifestyle-1.jpg?v=1780496841",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HAL003-02.jpg?v=1776366062",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HAL003-03.jpg?v=1776366062"
    ],
    "category": "Monogrammed Accessories",
    "categorySlug": "accessories",
    "tags": [
      "5/1 Americana",
      "Accessories & Apparel",
      "Apparel",
      "final-sale",
      "Gifts",
      "Gifts for Friends",
      "Gifts for Mom",
      "Gifts Under $25",
      "Mainline",
      "Summer Classics"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "claw-clip-set-hydrangea-v1",
        "title": "Hydrangea",
        "price": 22,
        "available": true
      }
    ],
    "materials": [
      "Full-Grain Leather",
      "Brass Hardware"
    ],
    "specs": {
      "Material": "Full-Grain Leather / Brass Hardware",
      "Hardware": "Antique brass",
      "Lining": "Cotton twill",
      "Edge": "Painted edges",
      "Personalization": "Debossed or engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-ACC-0002"
  },
  {
    "id": "scrunchie-hydrangea",
    "title": "Scrunchie - Hydrangea",
    "slug": "scrunchie-hydrangea",
    "description": "Perk up your ponytail with this Hydrangea-printed scrunchie, made from soft material with a 4-inch scarf tie.",
    "longDescription": "Perk up your ponytail with this Hydrangea-printed scrunchie, made from soft material with a 4-inch scarf tie.",
    "price": 14,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HAS019-01_a3a1b20f-9362-411d-a997-69823ef98d9f.jpg?v=1776366084",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/2026.044576_8309e0df-852f-4eaa-aec4-af50025f9bad.jpg?v=1777482144",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HAS019-02.jpg?v=1776366084"
    ],
    "category": "Monogrammed Accessories",
    "categorySlug": "accessories",
    "tags": [
      "5/1 Americana",
      "Accessories & Apparel",
      "Americana",
      "Apparel",
      "final-sale",
      "Gifts",
      "Gifts for Friends",
      "Gifts Under $25",
      "Mainline",
      "Summer Classics"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "scrunchie-hydrangea-v1",
        "title": "Hydrangea",
        "price": 14,
        "available": true
      }
    ],
    "materials": [
      "Full-Grain Leather",
      "Brass Hardware"
    ],
    "specs": {
      "Material": "Full-Grain Leather / Brass Hardware",
      "Hardware": "Antique brass",
      "Lining": "Cotton twill",
      "Edge": "Painted edges",
      "Personalization": "Debossed or engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-ACC-0003"
  },
  {
    "id": "embroidered-bow-clip-gingham-cherries",
    "title": "Bow Clip - Gingham Cherries",
    "slug": "embroidered-bow-clip-gingham-cherries",
    "description": "A charming addition to any look, this classic gingham bow features embroidered cherries and fastens into your hair with an attached alligator clip.",
    "longDescription": "A charming addition to any look, this classic gingham bow features embroidered cherries and fastens into your hair with an attached alligator clip.",
    "price": 14,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HAB002-01.jpg?v=1776366102",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/1x1-Seaside_Inline_Accessories.jpg?v=1780503485",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HAB002-02.jpg?v=1776366102"
    ],
    "category": "Monogrammed Accessories",
    "categorySlug": "accessories",
    "tags": [
      "5/1 Americana",
      "Accessories & Apparel",
      "Americana",
      "Apparel",
      "Cherries",
      "final-sale",
      "Gifts",
      "Gifts Under $25",
      "Mainline",
      "Summer Classics"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "embroidered-bow-clip-gingham-cherries-v1",
        "title": "Gingham Cherries",
        "price": 14,
        "available": true
      }
    ],
    "materials": [
      "Full-Grain Leather",
      "Brass Hardware"
    ],
    "specs": {
      "Material": "Full-Grain Leather / Brass Hardware",
      "Hardware": "Antique brass",
      "Lining": "Cotton twill",
      "Edge": "Painted edges",
      "Personalization": "Debossed or engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-ACC-0004"
  },
  {
    "id": "wrapped-headband-pink-hydrangea",
    "title": "Wrapped Headband - Pink Hydrangea",
    "slug": "wrapped-headband-pink-hydrangea",
    "description": "Top off your look with this fabric headband, featuring charming Pink Hydrangea florals wrapped around a comfortable padded band.",
    "longDescription": "Top off your look with this fabric headband, featuring charming Pink Hydrangea florals wrapped around a comfortable padded band.",
    "price": 30,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HAH028-01.jpg?v=1776366120",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HAH028-02.jpg?v=1776366120",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HAH028-03.jpg?v=1776366120"
    ],
    "category": "Monogrammed Accessories",
    "categorySlug": "accessories",
    "tags": [
      "5/1 Americana",
      "Accessories & Apparel",
      "Apparel",
      "final-sale",
      "Gifts",
      "Gifts Under $25",
      "Gifts Under $50",
      "Mainline"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "wrapped-headband-pink-hydrangea-v1",
        "title": "Pink Hydrangea",
        "price": 30,
        "available": true
      }
    ],
    "materials": [
      "Full-Grain Leather",
      "Brass Hardware"
    ],
    "specs": {
      "Material": "Full-Grain Leather / Brass Hardware",
      "Hardware": "Antique brass",
      "Lining": "Cotton twill",
      "Edge": "Painted edges",
      "Personalization": "Debossed or engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-ACC-0005"
  },
  {
    "id": "baseball-cap-pink-hydrangea",
    "title": "Baseball Cap - Pink Hydrangea",
    "slug": "baseball-cap-pink-hydrangea",
    "description": "In blush pink, this classic, six-panel baseball cap features embroidered hydrangeas and an adjustable strap for the perfect fit.",
    "longDescription": "In blush pink, this classic, six-panel baseball cap features embroidered hydrangeas and an adjustable strap for the perfect fit.",
    "price": 38,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HBC009-01.jpg?v=1776366141",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/hbc009-pink-hydrangea-baseball-cap-lifestyle-1.jpg?v=1778699084",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/hbc009-pink-hydrangea-baseball-cap-lifestyle-2.jpg?v=1778699084",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HBC009-04.jpg?v=1776366151",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HBC009-03.jpg?v=1776366151"
    ],
    "category": "Monogrammed Accessories",
    "categorySlug": "accessories",
    "tags": [
      "5/1 Americana",
      "Accessories & Apparel",
      "Apparel",
      "Gifts",
      "Gifts for Mom",
      "Gifts for the Traveler",
      "Gifts Under $25",
      "Gifts Under $50",
      "Hats",
      "Mainline"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "baseball-cap-pink-hydrangea-v1",
        "title": "Pink Hydrangea",
        "price": 38,
        "available": true
      }
    ],
    "materials": [
      "Full-Grain Leather",
      "Brass Hardware"
    ],
    "specs": {
      "Material": "Full-Grain Leather / Brass Hardware",
      "Hardware": "Antique brass",
      "Lining": "Cotton twill",
      "Edge": "Painted edges",
      "Personalization": "Debossed or engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-ACC-0006"
  },
  {
    "id": "baseball-cap-mimi",
    "title": "Baseball Cap - Mimi",
    "slug": "baseball-cap-mimi",
    "description": "In a cool blue color palette, this classic, six-panel baseball cap features delicate Mimi florals and an adjustable strap for the perfect fit.",
    "longDescription": "In a cool blue color palette, this classic, six-panel baseball cap features delicate Mimi florals and an adjustable strap for the perfect fit.",
    "price": 38,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HBC014-01.jpg?v=1776366172",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/hbc014-mimi-baseball-cap-lifestyle.jpg?v=1778698970",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HBC014-04.jpg?v=1776366178",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HBC014-03.jpg?v=1776366178",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HBC014-02.jpg?v=1776366178"
    ],
    "category": "Monogrammed Accessories",
    "categorySlug": "accessories",
    "tags": [
      "5/1 Americana",
      "Accessories & Apparel",
      "Apparel",
      "Gifts",
      "Gifts Under $25",
      "Gifts Under $50",
      "Hats",
      "Mainline"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "baseball-cap-mimi-v1",
        "title": "Mimi",
        "price": 38,
        "available": true
      }
    ],
    "materials": [
      "Full-Grain Leather",
      "Brass Hardware"
    ],
    "specs": {
      "Material": "Full-Grain Leather / Brass Hardware",
      "Hardware": "Antique brass",
      "Lining": "Cotton twill",
      "Edge": "Painted edges",
      "Personalization": "Debossed or engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-ACC-0007"
  },
  {
    "id": "knotted-headband-hydrangea",
    "title": "Knotted Headband - Hydrangea",
    "slug": "knotted-headband-hydrangea",
    "description": "Top off your look with this knotted fabric headband, featuring classic Hydrangea florals wrapped around a comfortable structured band.",
    "longDescription": "Top off your look with this knotted fabric headband, featuring classic Hydrangea florals wrapped around a comfortable structured band.",
    "price": 20,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HAH027-01_346e0381-d17b-4d43-a6ad-30571549a6ac.jpg?v=1776366194",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HAH027-02.jpg?v=1776366194",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HAH027-03.jpg?v=1776366194"
    ],
    "category": "Monogrammed Accessories",
    "categorySlug": "accessories",
    "tags": [
      "5/1 Americana",
      "Accessories & Apparel",
      "Americana",
      "Apparel",
      "final-sale",
      "Gifts",
      "Gifts for Friends",
      "Gifts Under $25",
      "Mainline",
      "Summer Classics"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "knotted-headband-hydrangea-v1",
        "title": "Hydrangea",
        "price": 20,
        "available": true
      }
    ],
    "materials": [
      "Full-Grain Leather",
      "Brass Hardware"
    ],
    "specs": {
      "Material": "Full-Grain Leather / Brass Hardware",
      "Hardware": "Antique brass",
      "Lining": "Cotton twill",
      "Edge": "Painted edges",
      "Personalization": "Debossed or engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-ACC-0008"
  },
  {
    "id": "baseball-cap-gingham-cherries",
    "title": "Baseball Cap - Gingham Cherries",
    "slug": "baseball-cap-gingham-cherries",
    "description": "In bright red gingham, this classic, six-panel gingham baseball cap is complete with embroidered cherries and an adjustable strap for the perfect fit.",
    "longDescription": "In bright red gingham, this classic, six-panel gingham baseball cap is complete with embroidered cherries and an adjustable strap for the perfect fit.",
    "price": 38,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HBC012-01.jpg?v=1776366219",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HBC012-cherries-baseball-cap-maine-lifestyle-1.jpg?v=1780496425",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/hbc012-gingham-cherries-baseball-cap-lifestyle-1.jpg?v=1778699012",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/hbc012-gingham-cherries-baseball-cap-lifestyle-2.jpg?v=1778699012",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/2026.044118.jpg?v=1777482189"
    ],
    "category": "Monogrammed Accessories",
    "categorySlug": "accessories",
    "tags": [
      "5/1 Americana",
      "Accessories & Apparel",
      "Americana",
      "Apparel",
      "Cherries",
      "Gifts",
      "Gifts Under $25",
      "Gifts Under $50",
      "Hats",
      "Mainline"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "baseball-cap-gingham-cherries-v1",
        "title": "Gingham Cherries",
        "price": 38,
        "available": true
      }
    ],
    "materials": [
      "Full-Grain Leather",
      "Brass Hardware"
    ],
    "specs": {
      "Material": "Full-Grain Leather / Brass Hardware",
      "Hardware": "Antique brass",
      "Lining": "Cotton twill",
      "Edge": "Painted edges",
      "Personalization": "Debossed or engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-ACC-0009"
  },
  {
    "id": "knotted-headband-gingham-cherries",
    "title": "Knotted Headband - Gingham Cherries",
    "slug": "knotted-headband-gingham-cherries",
    "description": "Top off your look with this knotted headband, featuring a bright gingham fabric and embroidered cherries wrapped around a comfortable structured band.",
    "longDescription": "Top off your look with this knotted headband, featuring a bright gingham fabric and embroidered cherries wrapped around a comfortable structured band.",
    "price": 30,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HAH031-01.jpg?v=1776366247",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HAH031-02.jpg?v=1776366246",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HAH031-03.jpg?v=1776366246"
    ],
    "category": "Monogrammed Accessories",
    "categorySlug": "accessories",
    "tags": [
      "5/1 Americana",
      "Accessories & Apparel",
      "Americana",
      "Apparel",
      "Cherries",
      "final-sale",
      "Gifts",
      "Gifts for Friends",
      "Gifts Under $25",
      "Gifts Under $50"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "knotted-headband-gingham-cherries-v1",
        "title": "Gingham Cherries",
        "price": 30,
        "available": true
      }
    ],
    "materials": [
      "Full-Grain Leather",
      "Brass Hardware"
    ],
    "specs": {
      "Material": "Full-Grain Leather / Brass Hardware",
      "Hardware": "Antique brass",
      "Lining": "Cotton twill",
      "Edge": "Painted edges",
      "Personalization": "Debossed or engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-ACC-0010"
  },
  {
    "id": "baseball-cap-americana-denim",
    "title": "Baseball Cap - Americana Denim",
    "slug": "baseball-cap-americana-denim",
    "description": "In light wash denim with a red underbill, this classic, six-panel baseball cap is complete with a printed Americana patch and an adjustable strap for the perfect fit.",
    "longDescription": "In light wash denim with a red underbill, this classic, six-panel baseball cap is complete with a printed Americana patch and an adjustable strap for the perfect fit.",
    "price": 38,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HBC011-01.jpg?v=1776366267",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/HBC011-americana-demin-baseball-cap-maine-lifestyle-1.jpg?v=1780496666",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/hbc011-americana-demin-baseball-cap-lifestyle-1.jpg?v=1778699052",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/hbc011-americana-demin-baseball-cap-lifestyle-2.jpg?v=1778699052",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/2026.044129.jpg?v=1777482250"
    ],
    "category": "Monogrammed Accessories",
    "categorySlug": "accessories",
    "tags": [
      "5/1 Americana",
      "Accessories & Apparel",
      "Americana",
      "Apparel",
      "Gifts",
      "Gifts Under $25",
      "Gifts Under $50",
      "Hats",
      "Mainline",
      "Summer Classics"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "baseball-cap-americana-denim-v1",
        "title": "Americana Denim",
        "price": 38,
        "available": true
      }
    ],
    "materials": [
      "Full-Grain Leather",
      "Brass Hardware"
    ],
    "specs": {
      "Material": "Full-Grain Leather / Brass Hardware",
      "Hardware": "Antique brass",
      "Lining": "Cotton twill",
      "Edge": "Painted edges",
      "Personalization": "Debossed or engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-ACC-0011"
  },
  {
    "id": "packable-rain-poncho-ditsy-hydrangea",
    "title": "Packable Rain Poncho - Ditsy Hydrangea",
    "slug": "packable-rain-poncho-ditsy-hydrangea",
    "description": "Rainy days have met their match: This water-resistant rain poncho features dainty hydrangea illustrations and packs neatly into an included pouch.",
    "longDescription": "Rainy days have met their match: This water-resistant rain poncho features dainty hydrangea illustrations and packs neatly into an included pouch.",
    "price": 50,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TRP004-01.jpg?v=1774282298",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TRP004-ditsy-hydrangea-packable-rain-poncho-lifestyle-1.jpg?v=1780496469",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TRP004-02.jpg?v=1774988510",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/TRP004-03.jpg?v=1774988510"
    ],
    "category": "Monogrammed Accessories",
    "categorySlug": "accessories",
    "tags": [
      "Accessories & Apparel",
      "Gifts",
      "Gifts for Mom",
      "Gifts for the Traveler",
      "Gifts Under $25",
      "Gifts Under $50",
      "Mainline",
      "Summer Classics",
      "Travel Accessories",
      "Umbrellas & Rain Ponchos"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "packable-rain-poncho-ditsy-hydrangea-v1",
        "title": "Ditsy Hydrangea",
        "price": 50,
        "available": true
      }
    ],
    "materials": [
      "Full-Grain Leather",
      "Brass Hardware"
    ],
    "specs": {
      "Material": "Full-Grain Leather / Brass Hardware",
      "Hardware": "Antique brass",
      "Lining": "Cotton twill",
      "Edge": "Painted edges",
      "Personalization": "Debossed or engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-ACC-0012"
  },
  {
    "id": "pot-holder-home-sweet-home",
    "title": "Pot Holder - Home Sweet Home",
    "slug": "pot-holder-home-sweet-home",
    "description": "With contrast, scallop-edge piping and a corner loop for hanging, this quilted pot holder protects from heat while cooking and doubles as a charming kitchen accent.",
    "longDescription": "With contrast, scallop-edge piping and a corner loop for hanging, this quilted pot holder protects from heat while cooking and doubles as a charming kitchen accent.",
    "price": 16,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/OPH005-01_2674e456-d11f-447f-8a47-68715cf8abee.jpg?v=1772551792",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/2026.020004.jpg?v=1772560690",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/OPH005-02_e6330452-d40d-4bf8-a123-4214e46b5a5f.jpg?v=1772560690",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/OPH005-03.jpg?v=1772560690",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/OPH005-04.jpg?v=1772560690"
    ],
    "category": "Monogrammed Accessories",
    "categorySlug": "accessories",
    "tags": [
      "3/10 Country Farm Launch",
      "Country Home",
      "Gifts",
      "Gifts for the Hostess",
      "Home Sweet Home",
      "Hostess",
      "Kitchen & Dining",
      "Kitchen Accessories",
      "Mainline"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "pot-holder-home-sweet-home-v1",
        "title": "Home Sweet Home",
        "price": 16,
        "available": true
      }
    ],
    "materials": [
      "Full-Grain Leather",
      "Brass Hardware"
    ],
    "specs": {
      "Material": "Full-Grain Leather / Brass Hardware",
      "Hardware": "Antique brass",
      "Lining": "Cotton twill",
      "Edge": "Painted edges",
      "Personalization": "Debossed or engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-ACC-0013"
  },
  {
    "id": "recipe-cards-home-sweet-home",
    "title": "Recipe Cards - Home Sweet Home",
    "slug": "recipe-cards-home-sweet-home",
    "description": "Keep track of favorite recipes with these illustrated cards, designed to slide neatly inside our recipe tin.",
    "longDescription": "Keep track of favorite recipes with these illustrated cards, designed to slide neatly inside our recipe tin.",
    "price": 15,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RCM011-01_e4b27cfd-52b9-4e11-a3dc-12c05f5b0ecc.jpg?v=1772551900",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/2026.020015.jpg?v=1772561355",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/2026.020041.jpg?v=1772562187",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RCM011-02.jpg?v=1772561355",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RCM011-03.jpg?v=1772561355"
    ],
    "category": "Monogrammed Accessories",
    "categorySlug": "accessories",
    "tags": [
      "3/10 Country Farm Launch",
      "Best Seller",
      "Country Home",
      "Gifts",
      "Gifts for the Hostess",
      "Gifts Under $25",
      "Home Sweet Home",
      "Hostess",
      "Kitchen & Dining",
      "Kitchen Accessories"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "recipe-cards-home-sweet-home-v1",
        "title": "Home Sweet Home",
        "price": 15,
        "available": true
      }
    ],
    "materials": [
      "Full-Grain Leather",
      "Brass Hardware"
    ],
    "specs": {
      "Material": "Full-Grain Leather / Brass Hardware",
      "Hardware": "Antique brass",
      "Lining": "Cotton twill",
      "Edge": "Painted edges",
      "Personalization": "Debossed or engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-ACC-0014"
  },
  {
    "id": "oven-mitt-home-sweet-home",
    "title": "Oven Mitt - Home Sweet Home",
    "slug": "oven-mitt-home-sweet-home",
    "description": "With contrast, scallop-edge piping and a corner loop for hanging, this quilted oven mitt protects from heat while cooking and doubles as a charming kitchen accent.",
    "longDescription": "With contrast, scallop-edge piping and a corner loop for hanging, this quilted oven mitt protects from heat while cooking and doubles as a charming kitchen accent.",
    "price": 18,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/OMM007-01_dcbd34fd-8656-4015-bb59-df4e3b8d34b4.jpg?v=1772551921",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/omm007-home-sweet-home-oven-mitt-lifestyle.jpg?v=1775171467",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/2026.020001.jpg?v=1775171467",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/OMM007-04.jpg?v=1775171467",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/OMM007-02.jpg?v=1775171467"
    ],
    "category": "Monogrammed Accessories",
    "categorySlug": "accessories",
    "tags": [
      "3/10 Country Farm Launch",
      "Country Home",
      "Gifts",
      "Gifts Under $25",
      "Home Sweet Home",
      "Hostess",
      "Kitchen & Dining",
      "Kitchen Accessories",
      "Mainline"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "oven-mitt-home-sweet-home-v1",
        "title": "Home Sweet Home",
        "price": 18,
        "available": true
      }
    ],
    "materials": [
      "Full-Grain Leather",
      "Brass Hardware"
    ],
    "specs": {
      "Material": "Full-Grain Leather / Brass Hardware",
      "Hardware": "Antique brass",
      "Lining": "Cotton twill",
      "Edge": "Painted edges",
      "Personalization": "Debossed or engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-ACC-0015"
  },
  {
    "id": "porcelain-butter-dish-home-sweet-home",
    "title": "Porcelain Butter Dish - Home Sweet Home",
    "slug": "porcelain-butter-dish-home-sweet-home",
    "description": "A charming yet functional kitchen accent, this porcelain butter dish features nostalgic Home Sweet Home and cross stitch-inspired details.",
    "longDescription": "A charming yet functional kitchen accent, this porcelain butter dish features nostalgic Home Sweet Home and cross stitch-inspired details.",
    "price": 40,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/BTR001-01.jpg?v=1772551977",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/BTR001-porcelain-butter-dish-lifestyle.jpg?v=1775155442",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/2026.022975.jpg?v=1775155442",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/BTR001-04.jpg?v=1775155429",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/BTR001-02.jpg?v=1775155429"
    ],
    "category": "Monogrammed Accessories",
    "categorySlug": "accessories",
    "tags": [
      "3/10 Country Farm Launch",
      "Country Home",
      "Gifts",
      "Gifts for Newlyweds",
      "Gifts Under $25",
      "Gifts Under $50",
      "Home Sweet Home",
      "Hostess",
      "Kitchen & Dining",
      "Kitchen Accessories"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "porcelain-butter-dish-home-sweet-home-v1",
        "title": "Home Sweet Home",
        "price": 40,
        "available": true
      }
    ],
    "materials": [
      "Full-Grain Leather",
      "Brass Hardware"
    ],
    "specs": {
      "Material": "Full-Grain Leather / Brass Hardware",
      "Hardware": "Antique brass",
      "Lining": "Cotton twill",
      "Edge": "Painted edges",
      "Personalization": "Debossed or engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-ACC-0016"
  },
  {
    "id": "porcelain-spoon-rest-home-sweet-home",
    "title": "Porcelain Spoon Rest - Home Sweet Home",
    "slug": "porcelain-spoon-rest-home-sweet-home",
    "description": "Brighten up your kitchen with this porcelain spoon rest, featuring nostalgic, farm-inspired illustrations in a primary color palette.",
    "longDescription": "Brighten up your kitchen with this porcelain spoon rest, featuring nostalgic, farm-inspired illustrations in a primary color palette.",
    "price": 22,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/SPR003-01_a547aa15-df48-4843-a9f0-009313f21a07.jpg?v=1772552134",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/2026.020019.jpg?v=1772562059",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/SPR003-03_bcc6d437-505e-4023-b0ba-47e91e213cf2.jpg?v=1772562059",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/SPR003-02_3d175ec7-ad3c-4d20-89c3-6e9b80150f13.jpg?v=1772562059"
    ],
    "category": "Monogrammed Accessories",
    "categorySlug": "accessories",
    "tags": [
      "3/10 Country Farm Launch",
      "Country Home",
      "Gifts",
      "Gifts Under $25",
      "Home Sweet Home",
      "Hostess",
      "Kitchen & Dining",
      "Kitchen Accessories",
      "Mainline"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "porcelain-spoon-rest-home-sweet-home-v1",
        "title": "Home Sweet Home",
        "price": 22,
        "available": true
      }
    ],
    "materials": [
      "Full-Grain Leather",
      "Brass Hardware"
    ],
    "specs": {
      "Material": "Full-Grain Leather / Brass Hardware",
      "Hardware": "Antique brass",
      "Lining": "Cotton twill",
      "Edge": "Painted edges",
      "Personalization": "Debossed or engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-ACC-0017"
  },
  {
    "id": "recipe-tin-home-sweet-home",
    "title": "Recipe Tin - Home Sweet Home",
    "slug": "recipe-tin-home-sweet-home",
    "description": "Never lose a family recipe with our charming recipe tins. Holding up to 200 recipe cards, the countertop organizers feature printed illustrations, a gold metallic interior, and a gold-framed label, as",
    "longDescription": "Never lose a family recipe with our charming recipe tins. Holding up to 200 recipe cards, the countertop organizers feature printed illustrations, a gold metallic interior, and a gold-framed label, as well as 24 included recipe cards and 12 recipe dividers.",
    "price": 38,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/BRC014-01_35322a08-ad80-4aa7-a188-13c1d3a48aff.jpg?v=1772552159",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/2026.023040.jpg?v=1772562187",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/BRC014-02.jpg?v=1772562187",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/BRC014-03.jpg?v=1772562187"
    ],
    "category": "Monogrammed Accessories",
    "categorySlug": "accessories",
    "tags": [
      "3/10 Country Farm Launch",
      "Best Seller",
      "Country Home",
      "Gifts",
      "Gifts for the Hostess",
      "Home Sweet Home",
      "Hostess",
      "Kitchen & Dining",
      "Kitchen Accessories",
      "Mainline"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "recipe-tin-home-sweet-home-v1",
        "title": "Home Sweet Home",
        "price": 38,
        "available": true
      }
    ],
    "materials": [
      "Full-Grain Leather",
      "Brass Hardware"
    ],
    "specs": {
      "Material": "Full-Grain Leather / Brass Hardware",
      "Hardware": "Antique brass",
      "Lining": "Cotton twill",
      "Edge": "Painted edges",
      "Personalization": "Debossed or engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-ACC-0018"
  },
  {
    "id": "recipe-binder-home-sweet-home",
    "title": "Recipe Binder - Home Sweet Home",
    "slug": "recipe-binder-home-sweet-home",
    "description": "A recipe binder that’s both a resource and a keepsake. It’s a place to organize family favorites and new meal ideas, complete with helpful details to keep you organized in the kitchen. The three-ring ",
    "longDescription": "A recipe binder that’s both a resource and a keepsake. It’s a place to organize family favorites and new meal ideas, complete with helpful details to keep you organized in the kitchen. The three-ring binder features gold foil accents, reinforced metal corners, a double-sided pocket folder, 16 tabbed dividers, 10 clear recipe card sleeves, adhesive labels, and illustrated reference pages.",
    "price": 40,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/BMR004-01_b0df9a33-818f-41c4-8082-88d69271c263.jpg?v=1772552187",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/bmr004-home-sweet-home-recipe-binder-lifestyle.jpg?v=1775171245",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/2026.020008.jpg?v=1775171245",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/2026.020012.jpg?v=1775171245",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/2026.020007.jpg?v=1775171245"
    ],
    "category": "Monogrammed Accessories",
    "categorySlug": "accessories",
    "tags": [
      "3/10 Country Farm Launch",
      "Best Seller",
      "Country Home",
      "Gifts",
      "Gifts for Newlyweds",
      "Gifts for the Hostess",
      "Gifts Under $25",
      "Gifts Under $50",
      "Home Sweet Home",
      "Hostess"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "recipe-binder-home-sweet-home-v1",
        "title": "Home Sweet Home",
        "price": 40,
        "available": true
      }
    ],
    "materials": [
      "Full-Grain Leather",
      "Brass Hardware"
    ],
    "specs": {
      "Material": "Full-Grain Leather / Brass Hardware",
      "Hardware": "Antique brass",
      "Lining": "Cotton twill",
      "Edge": "Painted edges",
      "Personalization": "Debossed or engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-ACC-0019"
  },
  {
    "id": "grateful-harvest-market-pad",
    "title": "Market Pad - Grateful Harvest",
    "slug": "grateful-harvest-market-pad",
    "description": "Make your grocery store run a little bit sweeter with our tear-off market pads, which feature an attachable magnet for hanging on the fridge.",
    "longDescription": "Make your grocery store run a little bit sweeter with our tear-off market pads, which feature an attachable magnet for hanging on the fridge.",
    "price": 15,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/NPS019-01.jpg?v=1762200925",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/091824_Harvest_Shoppable_Image.jpg?v=1778254695",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/NPS019-02.jpg?v=1772125896",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/NPS019-03.jpg?v=1772125896"
    ],
    "category": "Monogrammed Accessories",
    "categorySlug": "accessories",
    "tags": [
      "Desk & Stationery",
      "Fall Collection",
      "Harvest",
      "Harvest Only",
      "Kitchen & Dining",
      "Kitchen Accessories",
      "Kitchen Notepads",
      "Mainline",
      "Sale Allowed",
      "Take10"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "grateful-harvest-market-pad-v1",
        "title": "Grateful Harvest",
        "price": 15,
        "available": true
      }
    ],
    "materials": [
      "Full-Grain Leather",
      "Brass Hardware"
    ],
    "specs": {
      "Material": "Full-Grain Leather / Brass Hardware",
      "Hardware": "Antique brass",
      "Lining": "Cotton twill",
      "Edge": "Painted edges",
      "Personalization": "Debossed or engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-ACC-0020"
  },
  {
    "id": "all-aboard",
    "title": "All Aboard",
    "slug": "all-aboard",
    "description": "Our oversized, multipurpose, BPA-free cutting board is designed for double duty to go straight from prep to party; chop on one side and serve on the other. All Aboard comes with a textured surface (th",
    "longDescription": "Our oversized, multipurpose, BPA-free cutting board is designed for double duty to go straight from prep to party; chop on one side and serve on the other. All Aboard comes with a textured surface (this isn't a Slip 'N Slide!) and a juice groove to catch excess liquid. It’s made from a recyclable, nonporous plastic that won’t dull knives or retain smells (hello garlic!). The vintage-inspired shape is a showstopper for serving, plus our lightweight design and signature looped handle allow for easy handling and storage.\nWhy It’s Special\n\nDishwasher-friendly\nBPA-free\nFits the depth of standard kitchen cabinets",
    "price": 60,
    "images": [
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/board-blue-01.png?v=1762453213",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/board-blue-02.png?v=1729183956",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/board-blue-03.png?v=1729183957",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/6-inch-knife-03_dcf43ed2-93a9-4638-ad70-88df19df9b3e.png?v=1729211387",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/board-blue-05.png?v=1729183956"
    ],
    "category": "Monogrammed Accessories",
    "categorySlug": "accessories",
    "tags": [],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "all-aboard-v1",
        "title": "Blueberry",
        "price": 60,
        "available": true
      },
      {
        "id": "all-aboard-v2",
        "title": "Broccoli",
        "price": 60,
        "available": true
      }
    ],
    "materials": [
      "Full-Grain Leather",
      "Brass Hardware"
    ],
    "specs": {
      "Material": "Full-Grain Leather / Brass Hardware",
      "Hardware": "Antique brass",
      "Lining": "Cotton twill",
      "Edge": "Painted edges",
      "Personalization": "Debossed or engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-ACC-0021"
  },
  {
    "id": "lamson-knife-8inch",
    "title": "Great Jones x Lamson 8” Chef’s Knife",
    "slug": "lamson-knife-8inch",
    "description": "We teamed up with our pals at heritage knife-makers Lamson to create your new favorite kitchen tool.\nThe workhorse of any kitchen, this classic 8-inch chef’s knife combines Lamson’s uncompromising qua",
    "longDescription": "We teamed up with our pals at heritage knife-makers Lamson to create your new favorite kitchen tool.\nThe workhorse of any kitchen, this classic 8-inch chef’s knife combines Lamson’s uncompromising quality — they’ve been crafting sharp, durable knives since 1837 — with Great Jones’s joyful signature colors.\nMade from precision-forged, full-tang German steel, our knife is machine-sharpened and then hand-finished for an extra sharp, corrosion-resistant blade. The triple-riveted handle feels great in your hand, perfectly balanced so it won’t tip forward or back when in use.\nPlus, you’ll receive complimentary enrollment in Lamson’s Sharp for Life™ program, supplying a lifetime of free professional sharpening on your knife.\nHeads up: This is a limited-edition collaboration, made in small quantities.\nWhy It’s Special\n\nExclusive Great Jones colors\n\nLifetime Lamson Warranty against manufacturing defects\n\n\nComplimentary enrollment in Lamson’s  Sharp for Life™ program",
    "price": 160,
    "images": [
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/8-inch-knife-01.png?v=1762453100",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/8-inch-knife-04_f17122ad-b257-4b64-bc52-d1577e3a9e5f.png?v=1729211842",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/8-inch-knife-02.png?v=1728925006",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/8-inch-knife-03_9c20c6de-cc32-4125-8bc4-06e58fb46dc2.png?v=1729211208",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/8-inch-knife-05_4e75f446-f5ce-430a-bc35-728350e3ddfe.png?v=1729210412"
    ],
    "category": "Monogrammed Accessories",
    "categorySlug": "accessories",
    "tags": [
      "badge_Limited quantities!"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "lamson-knife-8inch-v1",
        "title": "Blueberry",
        "price": 160,
        "available": true
      }
    ],
    "materials": [
      "Full-Grain Leather",
      "Brass Hardware"
    ],
    "specs": {
      "Material": "Full-Grain Leather / Brass Hardware",
      "Hardware": "Antique brass",
      "Lining": "Cotton twill",
      "Edge": "Painted edges",
      "Personalization": "Debossed or engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-ACC-0022"
  },
  {
    "id": "hot-dish-lid-1",
    "title": "Hot Dish & Lid",
    "slug": "hot-dish-lid-1",
    "description": "Our 9-by-13-inch ceramic casserole dish is our modern take on a nostalgic, versatile classic. \"This one, eminently practical, pan handles lasagna, cakes, chicken parts, roast vegetables, cobblers, and",
    "longDescription": "Our 9-by-13-inch ceramic casserole dish is our modern take on a nostalgic, versatile classic. \"This one, eminently practical, pan handles lasagna, cakes, chicken parts, roast vegetables, cobblers, and crisps with aplomb,\" raves the Wall Street Journal.\nWhy It's Special\n\nOven-safe and dishwasher-friendly.\nComes in four joyful colors.\nNow available with a lid for easy transport.",
    "price": 145,
    "images": [
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/hotdish_000-blue.png?v=1762452503",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/products/hotdish_00-blue.png?v=1634576465",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/products/hotdish_0000-yellow.png?v=1634576922",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/HotDishandLid_Taffy1.png?v=1726855558",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/HotDishandLid_Taffy2.png?v=1726855558"
    ],
    "category": "Monogrammed Accessories",
    "categorySlug": "accessories",
    "tags": [
      "bage_Save $10!"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "hot-dish-lid-1-v1",
        "title": "Taffy",
        "price": 145,
        "available": false
      },
      {
        "id": "hot-dish-lid-1-v2",
        "title": "Blueberry",
        "price": 145,
        "available": true
      },
      {
        "id": "hot-dish-lid-1-v3",
        "title": "Striped",
        "price": 145,
        "available": true
      }
    ],
    "materials": [
      "Full-Grain Leather",
      "Brass Hardware"
    ],
    "specs": {
      "Material": "Full-Grain Leather / Brass Hardware",
      "Hardware": "Antique brass",
      "Lining": "Cotton twill",
      "Edge": "Painted edges",
      "Personalization": "Debossed or engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-ACC-0023"
  },
  {
    "id": "great-whisk",
    "title": "Great Whisk",
    "slug": "great-whisk",
    "description": "Cute, comfortable, and cool to the touch.\nThe Great Tool Family consists of five essential silicone utensils that are easy to grip as you stir, flip, and ladle. With bright colors inspired by lollipop",
    "longDescription": "Cute, comfortable, and cool to the touch.\nThe Great Tool Family consists of five essential silicone utensils that are easy to grip as you stir, flip, and ladle. With bright colors inspired by lollipops and rainbows, they’ll bring comfort and happiness into your daily cooking and baking. Plus, they’re extremely durable and have an ergonomic design.\nWhy It’s Special\n\nBPA and BPS-free — no scary chemicals here!\nDishwasher-safe\nHeat-resistant up to 550°F",
    "price": 20,
    "images": [
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/great-whisk-blueberry-01.png?v=1762450490",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/10_d6cc4563-ce4c-4e52-9560-aec7619cdd50.png?v=1698856528",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/great-whisk-blueberry-03.png?v=1698856528",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/great-tongs-taffy-01.png?v=1698856528",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/great-whisk-taffy-02.png?v=1698856524"
    ],
    "category": "Monogrammed Accessories",
    "categorySlug": "accessories",
    "tags": [],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "great-whisk-v1",
        "title": "Blueberry",
        "price": 20,
        "available": true
      },
      {
        "id": "great-whisk-v2",
        "title": "Taffy",
        "price": 20,
        "available": false
      }
    ],
    "materials": [
      "Full-Grain Leather",
      "Brass Hardware"
    ],
    "specs": {
      "Material": "Full-Grain Leather / Brass Hardware",
      "Hardware": "Antique brass",
      "Lining": "Cotton twill",
      "Edge": "Painted edges",
      "Personalization": "Debossed or engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-ACC-0024"
  },
  {
    "id": "great-spoon",
    "title": "Great Spoon",
    "slug": "great-spoon",
    "description": "Cute, comfortable, and cool to the touch.\nThe Great Tool Family consists of five essential silicone utensils that are easy to grip as you stir, flip, and ladle. With bright colors inspired by lollipop",
    "longDescription": "Cute, comfortable, and cool to the touch.\nThe Great Tool Family consists of five essential silicone utensils that are easy to grip as you stir, flip, and ladle. With bright colors inspired by lollipops and rainbows, they’ll bring comfort and happiness into your daily cooking and baking. Plus, they’re extremely durable and have an ergonomic design.\nWhy It’s Special\n\nBPA and BPS-free — no scary chemicals here!\nDishwasher-safe\nHeat-resistant up to 550°F",
    "price": 20,
    "images": [
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/great-spoon-blueberry-01.png?v=1762450488",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/great-spoon-blueberry-02.png?v=1698856360",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/great-spoon-blueberry-03.png?v=1698856360",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/great-spoon-lifestyle-01.png?v=1698856361"
    ],
    "category": "Monogrammed Accessories",
    "categorySlug": "accessories",
    "tags": [],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "great-spoon-v1",
        "title": "Blueberry",
        "price": 20,
        "available": true
      }
    ],
    "materials": [
      "Full-Grain Leather",
      "Brass Hardware"
    ],
    "specs": {
      "Material": "Full-Grain Leather / Brass Hardware",
      "Hardware": "Antique brass",
      "Lining": "Cotton twill",
      "Edge": "Painted edges",
      "Personalization": "Debossed or engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-ACC-0025"
  },
  {
    "id": "great-spatula",
    "title": "Great Spatula",
    "slug": "great-spatula",
    "description": "Cute, comfortable, and cool to the touch.\nThe Great Tool Family consists of five essential silicone utensils that are easy to grip as you stir, flip, and ladle. With bright colors inspired by lollipop",
    "longDescription": "Cute, comfortable, and cool to the touch.\nThe Great Tool Family consists of five essential silicone utensils that are easy to grip as you stir, flip, and ladle. With bright colors inspired by lollipops and rainbows, they’ll bring comfort and happiness into your daily cooking and baking. Plus, they’re extremely durable and have an ergonomic design.\nWhy It’s Special\n\nBPA and BPS-free — no scary chemicals here!\nDishwasher-safe\nHeat-resistant up to 550°F",
    "price": 20,
    "images": [
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/great-spatula-blueberry-01.png?v=1762450488",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/great-spatula-blueberry-02.png?v=1698856351",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/great-spatula-blueberry-03.png?v=1698856352",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/great-spatula-lifestyle-01.png?v=1698856352",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/great-spatula-mustard-01.png?v=1698856350"
    ],
    "category": "Monogrammed Accessories",
    "categorySlug": "accessories",
    "tags": [],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "great-spatula-v1",
        "title": "Blueberry",
        "price": 20,
        "available": true
      },
      {
        "id": "great-spatula-v2",
        "title": "Mustard",
        "price": 20,
        "available": true
      }
    ],
    "materials": [
      "Full-Grain Leather",
      "Brass Hardware"
    ],
    "specs": {
      "Material": "Full-Grain Leather / Brass Hardware",
      "Hardware": "Antique brass",
      "Lining": "Cotton twill",
      "Edge": "Painted edges",
      "Personalization": "Debossed or engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-ACC-0026"
  },
  {
    "id": "great-flip",
    "title": "Great Flip",
    "slug": "great-flip",
    "description": "Cute, comfortable, and cool to the touch.\nThe Great Tool Family consists of five essential silicone utensils that are easy to grip as you stir, flip, and ladle. With bright colors inspired by lollipop",
    "longDescription": "Cute, comfortable, and cool to the touch.\nThe Great Tool Family consists of five essential silicone utensils that are easy to grip as you stir, flip, and ladle. With bright colors inspired by lollipops and rainbows, they’ll bring comfort and happiness into your daily cooking and baking. Plus, they’re extremely durable and have an ergonomic design.\nWhy It’s Special\n\nBPA and BPS-free — no scary chemicals here!\nDishwasher-safe\nHeat-resistant up to 550°F",
    "price": 20,
    "images": [
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/great-flip-blueberry-01.png?v=1762450488",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/great-flip-blueberry-02.png?v=1698856467",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/great-flip-blueberry-03.png?v=1698856467",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/great-flip-lifestyle-01_eba614e5-f202-446e-9695-554214525ae9.png?v=1698856467",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/great-flip-broccoli-01.png?v=1698856467"
    ],
    "category": "Monogrammed Accessories",
    "categorySlug": "accessories",
    "tags": [],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "great-flip-v1",
        "title": "Blueberry",
        "price": 20,
        "available": true
      },
      {
        "id": "great-flip-v2",
        "title": "Broccoli",
        "price": 20,
        "available": true
      }
    ],
    "materials": [
      "Full-Grain Leather",
      "Brass Hardware"
    ],
    "specs": {
      "Material": "Full-Grain Leather / Brass Hardware",
      "Hardware": "Antique brass",
      "Lining": "Cotton twill",
      "Edge": "Painted edges",
      "Personalization": "Debossed or engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-ACC-0027"
  },
  {
    "id": "spout",
    "title": "Spout",
    "slug": "spout",
    "description": "Spout is a trusted pal to hold and drizzle olive oil and more. Its oversized handle makes it easy to grab. Plus, our long, precise spout and the breather valve on the lid give you complete control ove",
    "longDescription": "Spout is a trusted pal to hold and drizzle olive oil and more. Its oversized handle makes it easy to grab. Plus, our long, precise spout and the breather valve on the lid give you complete control over a steady pour. Spout comes in two joyful colors (Broccoli and Blueberry) and holds 19 fluid ounces. The colorful glass will look handsome on your countertop or dining table — Spout loves a dinner party!Please allow for natural variation in finish and shape as Spout is handmade. \nWhy It’s Special\n\nDishwasher-safe\nAvailable in two colors\nPrecision-pour spout",
    "price": 40,
    "images": [
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/products/SPOUT_BLUE_0043_230208_v2.png?v=1762447509",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/products/SPOUT_BLUE_0062_230208_v2.png?v=1676574229",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/products/SPOUT_BLUE_0048_230208_v2.png?v=1676574229",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/products/SPOUT_BLUE_0057_230208_v2.png?v=1676574229",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/products/SPOUT_DUO_0069_230208_v2.png?v=1695921646"
    ],
    "category": "Monogrammed Accessories",
    "categorySlug": "accessories",
    "tags": [
      "badge_Save $20!"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "spout-v1",
        "title": "Broccoli",
        "price": 40,
        "available": true
      },
      {
        "id": "spout-v2",
        "title": "Blueberry",
        "price": 40,
        "available": true
      }
    ],
    "materials": [
      "Full-Grain Leather",
      "Brass Hardware"
    ],
    "specs": {
      "Material": "Full-Grain Leather / Brass Hardware",
      "Hardware": "Antique brass",
      "Lining": "Cotton twill",
      "Edge": "Painted edges",
      "Personalization": "Debossed or engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-ACC-0028"
  },
  {
    "id": "great-jones-tote",
    "title": "Market Tote",
    "slug": "great-jones-tote",
    "description": "Big enough to fit a stalk of Brussels sprouts, a full roast chicken, and a dozen apple-cider doughnuts.",
    "longDescription": "Big enough to fit a stalk of Brussels sprouts, a full roast chicken, and a dozen apple-cider doughnuts.",
    "price": 20,
    "images": [
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/products/1.png?v=1762440592",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/products/2.png?v=1649714576",
      "https://cdn.shopify.com/s/files/1/0066/9312/6202/files/01-market-tote-lifestyle.png?v=1697063839"
    ],
    "category": "Monogrammed Accessories",
    "categorySlug": "accessories",
    "tags": [
      "not-returnable-atomic"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "great-jones-tote-v1",
        "title": "Broccoli",
        "price": 20,
        "available": true
      }
    ],
    "materials": [
      "Canvas",
      "Cotton"
    ],
    "specs": {
      "Material": "Canvas / Cotton",
      "Hardware": "Antique brass",
      "Lining": "Cotton twill",
      "Edge": "Painted edges",
      "Personalization": "Debossed or engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-ACC-0029"
  },
  {
    "id": "rubber-strap-22mm-blue",
    "title": "Rubber Strap, 22mm, Blue",
    "slug": "rubber-strap-22mm-blue",
    "description": "Rubber Strap, 22mm, Blue",
    "longDescription": "Rubber Strap, 22mm, Blue",
    "price": 101,
    "images": [
      "https://cdn.shopify.com/s/files/1/2423/1151/files/FP2205.40Q-STS-_2022_21afcf28-9cfe-4458-8924-d20f47360beb.jpg?v=1784648544"
    ],
    "category": "Monogrammed Accessories",
    "categorySlug": "accessories",
    "tags": [],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "rubber-strap-22mm-blue-v1",
        "title": "Tan / One Size",
        "price": 101,
        "available": true
      }
    ],
    "materials": [
      "Full-Grain Leather",
      "Brass Hardware"
    ],
    "specs": {
      "Material": "Full-Grain Leather / Brass Hardware",
      "Hardware": "Antique brass",
      "Lining": "Cotton twill",
      "Edge": "Painted edges",
      "Personalization": "Debossed or engraved"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-ACC-0030"
  },
  {
    "id": "east-west-canvas-tote-bag-americana",
    "title": "East West Canvas Tote Bag - Americana",
    "slug": "east-west-canvas-tote-bag-americana",
    "description": "A larger, wider version of our classic canvas tote, this illustrated bag is a grab-and-go essential. Made in the USA, the “East West”-style tote features comfortable, red, white, and blue woven straps",
    "longDescription": "A larger, wider version of our classic canvas tote, this illustrated bag is a grab-and-go essential. Made in the USA, the “East West”-style tote features comfortable, red, white, and blue woven straps, our Americana flag illustration, and an interior pocket.",
    "price": 42,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/SGTH03-01_641d80ca-f0b2-4d54-996d-017c7fa6917d.jpg?v=1776697579",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AmericanaTote-HoverImage.jpg?v=1780504764",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/SGTH03-02.jpg?v=1776697579"
    ],
    "category": "Photo Gifts",
    "categorySlug": "photo-gifts",
    "tags": [
      "5/1 Americana",
      "Accessories & Apparel",
      "Americana",
      "Gifts",
      "Gifts Under $25",
      "Gifts Under $50",
      "Mainline",
      "Spring 2026",
      "Summer Classics"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "east-west-canvas-tote-bag-americana-v1",
        "title": "Americana",
        "price": 42,
        "available": true
      }
    ],
    "materials": [
      "Archival Paper",
      "Wood Frame"
    ],
    "specs": {
      "Paper": "Archival-grade 230gsm",
      "Print": "Giclee inkjet",
      "Frame": "Solid wood",
      "Longevity": "100+ years",
      "Personalization": "Custom photo upload"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-PHO-0001"
  },
  {
    "id": "framed-wall-art-edith-garden-navy",
    "title": "Framed Wall Art - Edith Garden Navy",
    "slug": "framed-wall-art-edith-garden-navy",
    "description": "Framed in solid wood, this garden of lush florals has a live edge and decadent texture of hand-tufted wool. Part of the Rifle Paper Co. x Loloi collaboration.",
    "longDescription": "Framed in solid wood, this garden of lush florals has a live edge and decadent texture of hand-tufted wool. Part of the Rifle Paper Co. x Loloi collaboration.",
    "price": 730,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AWF018-01.jpg?v=1776348832",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AWF018-03.jpg?v=1776348848",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AWF018-02.jpg?v=1776348848"
    ],
    "category": "Photo Gifts",
    "categorySlug": "photo-gifts",
    "tags": [
      "5/4 Loloi",
      "Decor",
      "DropShip",
      "Wall Art"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "framed-wall-art-edith-garden-navy-v1",
        "title": "Edith Garden Navy",
        "price": 730,
        "available": true
      }
    ],
    "materials": [
      "Archival Paper",
      "Wood Frame"
    ],
    "specs": {
      "Paper": "Archival-grade 230gsm",
      "Print": "Giclee inkjet",
      "Frame": "Solid wood",
      "Longevity": "100+ years",
      "Personalization": "Custom photo upload"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-PHO-0002"
  },
  {
    "id": "framed-wall-art-helena-quilt-navy",
    "title": "Framed Wall Art - Helena Quilt Navy",
    "slug": "framed-wall-art-helena-quilt-navy",
    "description": "Inspired by classic quilting, this large-scale textile piece features folksy florals, cottage-inspired illustrations, and a solid wood frame. Part of the Rifle Paper Co. x Loloi collection.",
    "longDescription": "Inspired by classic quilting, this large-scale textile piece features folksy florals, cottage-inspired illustrations, and a solid wood frame. Part of the Rifle Paper Co. x Loloi collection.",
    "price": 550,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AWF023-01.jpg?v=1776348706",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AWF023-03.jpg?v=1776348711",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AWF023-02.jpg?v=1776348711"
    ],
    "category": "Photo Gifts",
    "categorySlug": "photo-gifts",
    "tags": [
      "5/4 Loloi",
      "Decor",
      "DropShip",
      "Helena",
      "Helena Room",
      "Wall Art"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "framed-wall-art-helena-quilt-navy-v1",
        "title": "Helena Quilt Navy",
        "price": 550,
        "available": true
      }
    ],
    "materials": [
      "Archival Paper",
      "Wood Frame"
    ],
    "specs": {
      "Paper": "Archival-grade 230gsm",
      "Print": "Giclee inkjet",
      "Frame": "Solid wood",
      "Longevity": "100+ years",
      "Personalization": "Custom photo upload"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-PHO-0003"
  },
  {
    "id": "framed-wall-art-sardines",
    "title": "Framed Wall Art - Sardines",
    "slug": "framed-wall-art-sardines",
    "description": "With a tongue-in-cheek illustration and sweet embroidered accents, this wood-framed textile piece makes a playful addition to any space. Part of the Rifle Paper Co. x Loloi collection.",
    "longDescription": "With a tongue-in-cheek illustration and sweet embroidered accents, this wood-framed textile piece makes a playful addition to any space. Part of the Rifle Paper Co. x Loloi collection.",
    "price": 310,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AWF025-01.jpg?v=1776348758",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AWF025-03.jpg?v=1776348764",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AWF025-02.jpg?v=1776348764"
    ],
    "category": "Photo Gifts",
    "categorySlug": "photo-gifts",
    "tags": [
      "5/4 Loloi",
      "Decor",
      "DropShip",
      "Seaside",
      "Summer Classics",
      "Wall Art"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "framed-wall-art-sardines-v1",
        "title": "Sardines",
        "price": 310,
        "available": true
      }
    ],
    "materials": [
      "Archival Paper",
      "Wood Frame"
    ],
    "specs": {
      "Paper": "Archival-grade 230gsm",
      "Print": "Giclee inkjet",
      "Frame": "Solid wood",
      "Longevity": "100+ years",
      "Personalization": "Custom photo upload"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-PHO-0004"
  },
  {
    "id": "framed-wall-art-gracie-vase",
    "title": "Framed Wall Art - Gracie Vase",
    "slug": "framed-wall-art-gracie-vase",
    "description": "This large-scale, wood-framed textile piece features an intricate bouquet of Gracie florals, featuring more detailed florals within each petal. Part of the Rifle Paper Co. x Loloi collection.",
    "longDescription": "This large-scale, wood-framed textile piece features an intricate bouquet of Gracie florals, featuring more detailed florals within each petal. Part of the Rifle Paper Co. x Loloi collection.",
    "price": 850,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AWF020-01.jpg?v=1776348531",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AWF020-03.jpg?v=1776348538",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AWF020-02.jpg?v=1776348538"
    ],
    "category": "Photo Gifts",
    "categorySlug": "photo-gifts",
    "tags": [
      "5/4 Loloi",
      "Decor",
      "DropShip",
      "Gracie",
      "Wall Art"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "framed-wall-art-gracie-vase-v1",
        "title": "Gracie Vase",
        "price": 850,
        "available": true
      }
    ],
    "materials": [
      "Archival Paper",
      "Wood Frame"
    ],
    "specs": {
      "Paper": "Archival-grade 230gsm",
      "Print": "Giclee inkjet",
      "Frame": "Solid wood",
      "Longevity": "100+ years",
      "Personalization": "Custom photo upload"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-PHO-0005"
  },
  {
    "id": "framed-wall-art-edith-garden-moss",
    "title": "Framed Wall Art - Edith Garden Moss",
    "slug": "framed-wall-art-edith-garden-moss",
    "description": "Framed in solid wood, this garden of lush florals has a live edge and decadent texture of hand-tufted wool. Part of the Rifle Paper Co. x Loloi collaboration.",
    "longDescription": "Framed in solid wood, this garden of lush florals has a live edge and decadent texture of hand-tufted wool. Part of the Rifle Paper Co. x Loloi collaboration.",
    "price": 730,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AWF017-01.jpg?v=1776348489",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AWF017-03.jpg?v=1776348511",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AWF017-02.jpg?v=1776348511"
    ],
    "category": "Photo Gifts",
    "categorySlug": "photo-gifts",
    "tags": [
      "5/4 Loloi",
      "Decor",
      "DropShip",
      "Wall Art"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "framed-wall-art-edith-garden-moss-v1",
        "title": "Edith Garden Moss",
        "price": 730,
        "available": true
      }
    ],
    "materials": [
      "Archival Paper",
      "Wood Frame"
    ],
    "specs": {
      "Paper": "Archival-grade 230gsm",
      "Print": "Giclee inkjet",
      "Frame": "Solid wood",
      "Longevity": "100+ years",
      "Personalization": "Custom photo upload"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-PHO-0006"
  },
  {
    "id": "framed-wall-art-helena-quilt-brown",
    "title": "Framed Wall Art - Helena Quilt Brown",
    "slug": "framed-wall-art-helena-quilt-brown",
    "description": "Inspired by classic quilting, this large-scale textile piece features folksy florals, cottage-inspired illustrations, and a solid wood frame. Part of the Rifle Paper Co. x Loloi collection.",
    "longDescription": "Inspired by classic quilting, this large-scale textile piece features folksy florals, cottage-inspired illustrations, and a solid wood frame. Part of the Rifle Paper Co. x Loloi collection.",
    "price": 550,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AWF021-01.jpg?v=1776348225",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AWF021-03.jpg?v=1776348230",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AWF021-02.jpg?v=1776348230"
    ],
    "category": "Photo Gifts",
    "categorySlug": "photo-gifts",
    "tags": [
      "5/4 Loloi",
      "Decor",
      "DropShip",
      "Helena",
      "Helena Room",
      "Wall Art"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "framed-wall-art-helena-quilt-brown-v1",
        "title": "Helena Quilt Brown",
        "price": 550,
        "available": true
      }
    ],
    "materials": [
      "Archival Paper",
      "Wood Frame"
    ],
    "specs": {
      "Paper": "Archival-grade 230gsm",
      "Print": "Giclee inkjet",
      "Frame": "Solid wood",
      "Longevity": "100+ years",
      "Personalization": "Custom photo upload"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-PHO-0007"
  },
  {
    "id": "framed-wall-art-helena-quilt-ivory",
    "title": "Framed Wall Art - Helena Quilt Ivory",
    "slug": "framed-wall-art-helena-quilt-ivory",
    "description": "Inspired by classic quilting, this large-scale textile piece features folksy florals, cottage-inspired illustrations, and a solid wood frame. Part of the Rifle Paper Co. x Loloi collection.",
    "longDescription": "Inspired by classic quilting, this large-scale textile piece features folksy florals, cottage-inspired illustrations, and a solid wood frame. Part of the Rifle Paper Co. x Loloi collection.",
    "price": 550,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AWF022-01.jpg?v=1776348161",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AWF022-03.jpg?v=1776348167",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AWF022-02.jpg?v=1776348167"
    ],
    "category": "Photo Gifts",
    "categorySlug": "photo-gifts",
    "tags": [
      "5/4 Loloi",
      "Decor",
      "DropShip",
      "Helena",
      "Helena Room",
      "Wall Art"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "framed-wall-art-helena-quilt-ivory-v1",
        "title": "Helena Quilt Ivory",
        "price": 550,
        "available": true
      }
    ],
    "materials": [
      "Archival Paper",
      "Wood Frame"
    ],
    "specs": {
      "Paper": "Archival-grade 230gsm",
      "Print": "Giclee inkjet",
      "Frame": "Solid wood",
      "Longevity": "100+ years",
      "Personalization": "Custom photo upload"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-PHO-0008"
  },
  {
    "id": "framed-wall-art-home-sweet-home",
    "title": "Framed Wall Art - Home Sweet Home",
    "slug": "framed-wall-art-home-sweet-home",
    "description": "Inspired by classic cross stitch techniques, this wood-framed textile piece features farm animals and country details, making a charming addition to any entryway, dining room, or living space. Part of",
    "longDescription": "Inspired by classic cross stitch techniques, this wood-framed textile piece features farm animals and country details, making a charming addition to any entryway, dining room, or living space. Part of the Rifle Paper Co. x Loloi collection.",
    "price": 540,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AWF024-01.jpg?v=1776347902",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AWF024-03.jpg?v=1776347902",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AWF024-02.jpg?v=1776347902"
    ],
    "category": "Photo Gifts",
    "categorySlug": "photo-gifts",
    "tags": [
      "5/4 Loloi",
      "Country Home",
      "Decor",
      "DropShip",
      "Home Sweet Home",
      "Wall Art"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "framed-wall-art-home-sweet-home-v1",
        "title": "Home Sweet Home",
        "price": 540,
        "available": true
      }
    ],
    "materials": [
      "Archival Paper",
      "Wood Frame"
    ],
    "specs": {
      "Paper": "Archival-grade 230gsm",
      "Print": "Giclee inkjet",
      "Frame": "Solid wood",
      "Longevity": "100+ years",
      "Personalization": "Custom photo upload"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-PHO-0009"
  },
  {
    "id": "framed-wall-art-edith-garden-cream",
    "title": "Framed Wall Art - Edith Garden Cream",
    "slug": "framed-wall-art-edith-garden-cream",
    "description": "Framed in solid wood, this garden of lush florals has a live edge and decadent texture of hand-tufted wool. Part of the Rifle Paper Co. x Loloi collaboration.",
    "longDescription": "Framed in solid wood, this garden of lush florals has a live edge and decadent texture of hand-tufted wool. Part of the Rifle Paper Co. x Loloi collaboration.",
    "price": 730,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AWF016-01.jpg?v=1776348035",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AWF016-03.jpg?v=1776348042",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AWF016-02.jpg?v=1776348042"
    ],
    "category": "Photo Gifts",
    "categorySlug": "photo-gifts",
    "tags": [
      "5/4 Loloi",
      "Decor",
      "DropShip",
      "Wall Art"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "framed-wall-art-edith-garden-cream-v1",
        "title": "Edith Garden Cream",
        "price": 730,
        "available": true
      }
    ],
    "materials": [
      "Archival Paper",
      "Wood Frame"
    ],
    "specs": {
      "Paper": "Archival-grade 230gsm",
      "Print": "Giclee inkjet",
      "Frame": "Solid wood",
      "Longevity": "100+ years",
      "Personalization": "Custom photo upload"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-PHO-0010"
  },
  {
    "id": "framed-wall-art-its-fishy",
    "title": "Framed Wall Art - It's Fishy",
    "slug": "framed-wall-art-its-fishy",
    "description": "A playful addition to any space, this large-scale textile piece features an illustrated fish with beaded details, complete with a solid-wood frame. Part of the Rifle Paper Co. x Loloi collaboration.",
    "longDescription": "A playful addition to any space, this large-scale textile piece features an illustrated fish with beaded details, complete with a solid-wood frame. Part of the Rifle Paper Co. x Loloi collaboration.",
    "price": 310,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AWF019-01.jpg?v=1776347874",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AWF019-03.jpg?v=1776347882",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/AWF019-02.jpg?v=1776347882"
    ],
    "category": "Photo Gifts",
    "categorySlug": "photo-gifts",
    "tags": [
      "5/4 Loloi",
      "Decor",
      "DropShip",
      "Seaside",
      "Summer Classics",
      "Wall Art"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "framed-wall-art-its-fishy-v1",
        "title": "It's Fishy",
        "price": 310,
        "available": true
      }
    ],
    "materials": [
      "Archival Paper",
      "Wood Frame"
    ],
    "specs": {
      "Paper": "Archival-grade 230gsm",
      "Print": "Giclee inkjet",
      "Frame": "Solid wood",
      "Longevity": "100+ years",
      "Personalization": "Custom photo upload"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-PHO-0011"
  },
  {
    "id": "east-west-canvas-tote-bag-garden-study",
    "title": "East West Canvas Tote Bag - Garden Study",
    "slug": "east-west-canvas-tote-bag-garden-study",
    "description": "A larger, wider version of our classic canvas tote, this illustrated bag is a grab-and-go essential with comfortable woven straps and an interior pocket. Blooming with Garden Study florals, this USA-m",
    "longDescription": "A larger, wider version of our classic canvas tote, this illustrated bag is a grab-and-go essential with comfortable woven straps and an interior pocket. Blooming with Garden Study florals, this USA-made tote is a perfect companion for picnics, daily errands, or farmers market runs",
    "price": 42,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/SGTH01-01_cd541d10-0955-41ed-91dd-b8457b161d85.jpg?v=1774449102",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/sgth01-garden-study-canvas-tote-lifestyle-3.jpg?v=1775171069",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/sgth01-garden-study-canvas-tote-lifestyle-2.jpg?v=1775171069",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/sgth01-garden-study-canvas-tote-lifestyle-1.jpg?v=1775171069",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/SGTH01-GardenStudyToteBag-Lifestyle-Web.jpg?v=1775171069"
    ],
    "category": "Photo Gifts",
    "categorySlug": "photo-gifts",
    "tags": [
      "Accessories & Apparel",
      "Garden",
      "Garden Study",
      "Gifts",
      "Gifts for Mom",
      "Gifts for Teachers",
      "Gifts for the Gardener",
      "Gifts Under $25",
      "Gifts Under $50",
      "Mainline"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "east-west-canvas-tote-bag-garden-study-v1",
        "title": "Garden Study",
        "price": 42,
        "available": true
      }
    ],
    "materials": [
      "Archival Paper",
      "Wood Frame"
    ],
    "specs": {
      "Paper": "Archival-grade 230gsm",
      "Print": "Giclee inkjet",
      "Frame": "Solid wood",
      "Longevity": "100+ years",
      "Personalization": "Custom photo upload"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-PHO-0012"
  },
  {
    "id": "east-west-canvas-tote-bag-butter",
    "title": "East West Canvas Tote Bag - Butter",
    "slug": "east-west-canvas-tote-bag-butter",
    "description": "A larger, wider version of our classic canvas tote, this illustrated bag is a grab-and-go essential. Made in the USA, this \"East West\"-style tote features comfortable woven straps and an interior pock",
    "longDescription": "A larger, wider version of our classic canvas tote, this illustrated bag is a grab-and-go essential. Made in the USA, this \"East West\"-style tote features comfortable woven straps and an interior pocket.",
    "price": 42,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/SGTH02-01_3e9e2460-224f-4d0c-b950-62a6accb43c9.jpg?v=1772552686",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/SGTH02-butter-canvas-tote-lifestyle.jpg?v=1775155361",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/SGTH02-02.jpg?v=1775155360"
    ],
    "category": "Photo Gifts",
    "categorySlug": "photo-gifts",
    "tags": [
      "3/10 Country Farm Launch",
      "Accessories & Apparel",
      "Country Farm",
      "Country Home",
      "Gifts",
      "Gifts for Friends",
      "Gifts Under $25",
      "Gifts Under $50",
      "Home Sweet Home",
      "Mainline"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "east-west-canvas-tote-bag-butter-v1",
        "title": "Butter",
        "price": 42,
        "available": true
      }
    ],
    "materials": [
      "Archival Paper",
      "Wood Frame"
    ],
    "specs": {
      "Paper": "Archival-grade 230gsm",
      "Print": "Giclee inkjet",
      "Frame": "Solid wood",
      "Longevity": "100+ years",
      "Personalization": "Custom photo upload"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-PHO-0013"
  },
  {
    "id": "ocean-material-strap-24-mm-fnx-2405-50q-k",
    "title": "Ocean Material Strap 24 mm, FNX.2405.50Q.K",
    "slug": "ocean-material-strap-24-mm-fnx-2405-50q-k",
    "description": "Description\nOcean Material Strap 24 mm, FNX.2405.50Q.K\nMore:\n\n100% recycled ocean-bound\nplastic material\n24 mm\nCan fit any other watch with 24 mm lug width\nThis item requires a strap changing tool",
    "longDescription": "Description\nOcean Material Strap 24 mm, FNX.2405.50Q.K\nMore:\n\n100% recycled ocean-bound\nplastic material\n24 mm\nCan fit any other watch with 24 mm lug width\nThis item requires a strap changing tool",
    "price": 73,
    "images": [
      "https://cdn.shopify.com/s/files/1/2423/1151/products/FN2405.50Q-STS-_2021.webp?v=1681926202"
    ],
    "category": "Photo Gifts",
    "categorySlug": "photo-gifts",
    "tags": [
      "#tide",
      "24 mm lug width",
      "Color Yellow",
      "NotBlackFriday",
      "Price <$100",
      "Size 24 mm",
      "Strap Canvas",
      "Strap Ocean Material",
      "Strap Textile"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "ocean-material-strap-24-mm-fnx-2405-50q-k-v1",
        "title": "8x10",
        "price": 73,
        "available": true
      }
    ],
    "materials": [
      "Archival Paper",
      "Wood Frame"
    ],
    "specs": {
      "Paper": "Archival-grade 230gsm",
      "Print": "Giclee inkjet",
      "Frame": "Solid wood",
      "Longevity": "100+ years",
      "Personalization": "Custom photo upload"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-PHO-0014"
  },
  {
    "id": "black-canvas-textile-strap-22mm",
    "title": "Textile Strap, 22 mm,  FNX.2202.20Q.K",
    "slug": "black-canvas-textile-strap-22mm",
    "description": "Description\nFor 1760 series\nMore\n\nBlack textile strap\nSteel buckle\n22 mm\nCan fit any other watch with 22 mm lug width",
    "longDescription": "Description\nFor 1760 series\nMore\n\nBlack textile strap\nSteel buckle\n22 mm\nCan fit any other watch with 22 mm lug width",
    "price": 84,
    "images": [
      "https://cdn.shopify.com/s/files/1/2423/1151/products/luminox-textilecanvasstrap-22-mm-fnx-2202-20q-k_2048x2048_85a91e7f-fe22-4060-adee-39371e349da5.jpg?v=1637721846"
    ],
    "category": "Photo Gifts",
    "categorySlug": "photo-gifts",
    "tags": [
      "22 mm lug width",
      "Color Black",
      "NotBlackFriday",
      "Price <$100",
      "Strap Canvas"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "black-canvas-textile-strap-22mm-v1",
        "title": "8x10",
        "price": 84,
        "available": true
      }
    ],
    "materials": [
      "Archival Paper",
      "Wood Frame"
    ],
    "specs": {
      "Paper": "Archival-grade 230gsm",
      "Print": "Giclee inkjet",
      "Frame": "Solid wood",
      "Longevity": "100+ years",
      "Personalization": "Custom photo upload"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-PHO-0015"
  },
  {
    "id": "khaki-green-canvas-textile-strap-22mm",
    "title": "Textile Strap, 22 mm,  FNX.2202.60Q.K",
    "slug": "khaki-green-canvas-textile-strap-22mm",
    "description": "Description\nFor 1760 series\nMore\n\nGreen textile strap\nSteel buckle\n22 mm\nCan fit any other watch with 22 mm lug width",
    "longDescription": "Description\nFor 1760 series\nMore\n\nGreen textile strap\nSteel buckle\n22 mm\nCan fit any other watch with 22 mm lug width",
    "price": 84,
    "images": [
      "https://cdn.shopify.com/s/files/1/2423/1151/products/luminox-Canvastextilewatchstrap-22-mm-fnx-2202-60q-k_2048x2048_772f2816-2f55-4123-a498-f7c1966de447.jpg?v=1637721247"
    ],
    "category": "Photo Gifts",
    "categorySlug": "photo-gifts",
    "tags": [
      "22 mm lug width",
      "Color Green",
      "NotBlackFriday",
      "Price <$100",
      "Size 22 mm",
      "Strap Canvas"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "khaki-green-canvas-textile-strap-22mm-v1",
        "title": "8x10",
        "price": 84,
        "available": true
      }
    ],
    "materials": [
      "Archival Paper",
      "Wood Frame"
    ],
    "specs": {
      "Paper": "Archival-grade 230gsm",
      "Print": "Giclee inkjet",
      "Frame": "Solid wood",
      "Longevity": "100+ years",
      "Personalization": "Custom photo upload"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-PHO-0016"
  },
  {
    "id": "lisette-wool-hooked-rug-plum",
    "title": "Lisette Wool Hooked Rug - Plum",
    "slug": "lisette-wool-hooked-rug-plum",
    "description": "The Lisette rug features tonal, block-printed botanicals, framed with a wavy vine border and finished with a scalloped edge. In a decadent plum hue with darker, contrast accents, this 100% wool rug ad",
    "longDescription": "The Lisette rug features tonal, block-printed botanicals, framed with a wavy vine border and finished with a scalloped edge. In a decadent plum hue with darker, contrast accents, this 100% wool rug adds subtle interest to any living space. \nPart of the Rifle Paper Co. x Loloi collaboration. Lisette rugs are hand-tufted of wool in India and GoodWeave-certified, ensuring a commitment to ethical production and the support of weavers’ communities. The layout and scale of our rugs is adjusted to accommodate each available size, and may be different than what is pictured here. Images of each size are available by hovering over the desired size on our desktop site.",
    "price": 109,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG268-01.jpg?v=1776354558",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG268-05.jpg?v=1776354568",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG268-06.jpg?v=1776354568",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG268-03.jpg?v=1776354568",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG268-04.jpg?v=1776354568"
    ],
    "category": "Photo Gifts",
    "categorySlug": "photo-gifts",
    "tags": [
      "5/4 Loloi",
      "DropShip",
      "Unmapped Rugs"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "lisette-wool-hooked-rug-plum-v1",
        "title": "Plum / 2'.3\" x 3'.9\"",
        "price": 109,
        "available": true
      },
      {
        "id": "lisette-wool-hooked-rug-plum-v2",
        "title": "Plum / 2'.6\" x 7'.6\"",
        "price": 229,
        "available": true
      },
      {
        "id": "lisette-wool-hooked-rug-plum-v3",
        "title": "Plum / 3'.6\" x 5'.6\"",
        "price": 229,
        "available": true
      },
      {
        "id": "lisette-wool-hooked-rug-plum-v4",
        "title": "Plum / 5'.0\" x 7'.6\"",
        "price": 439,
        "available": true
      },
      {
        "id": "lisette-wool-hooked-rug-plum-v5",
        "title": "Plum / 7'.9\" x 9'.9\"",
        "price": 879,
        "available": true
      },
      {
        "id": "lisette-wool-hooked-rug-plum-v6",
        "title": "Plum / 8'.6\" x 11'.6\"",
        "price": 1149,
        "available": true
      },
      {
        "id": "lisette-wool-hooked-rug-plum-v7",
        "title": "Plum / 9'.3\" x 13'.0\"",
        "price": 1409,
        "available": true
      }
    ],
    "materials": [
      "Archival Paper",
      "Wood Frame"
    ],
    "specs": {
      "Paper": "Archival-grade 230gsm",
      "Print": "Giclee inkjet",
      "Frame": "Solid wood",
      "Longevity": "100+ years",
      "Personalization": "Custom photo upload"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-PHO-0017"
  },
  {
    "id": "edinburgh-aster-power-loomed-rug-ivory-spice",
    "title": "Edinburgh Aster Power Loomed Rug - Ivory & Spice",
    "slug": "edinburgh-aster-power-loomed-rug-ivory-spice",
    "description": "Swirling stems and bold florals bloom at the center of this rug, framed by a paisley border. In warm tones with soft, neutral accents, this versatile jute rug is right at home in any living space.\nPar",
    "longDescription": "Swirling stems and bold florals bloom at the center of this rug, framed by a paisley border. In warm tones with soft, neutral accents, this versatile jute rug is right at home in any living space.\nPart of the Rifle Paper Co. x Loloi collaboration. Rugs in the Edinburgh Collection feature a natural jute base, power-loomed in Turkey of jute and polyester. The layout and scale of our rugs is adjusted to accommodate each available size, and may be different than what is pictured here. Images of each size are available by hovering over the desired size on our desktop site.",
    "price": 59,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG255-01.jpg?v=1776349462",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG255-05.jpg?v=1776349474",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG255-03.jpg?v=1776349474",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG255-04.jpg?v=1776349474",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG255-02.jpg?v=1776349474"
    ],
    "category": "Photo Gifts",
    "categorySlug": "photo-gifts",
    "tags": [
      "5/4 Loloi",
      "DropShip",
      "Unmapped Rugs"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "edinburgh-aster-power-loomed-rug-ivory-spice-v1",
        "title": "Ivory & Spice / 2'.0\" x 5'.0\"",
        "price": 59,
        "available": true
      },
      {
        "id": "edinburgh-aster-power-loomed-rug-ivory-spice-v2",
        "title": "Ivory & Spice / 2'.3\" x 3'.9\"",
        "price": 89,
        "available": true
      },
      {
        "id": "edinburgh-aster-power-loomed-rug-ivory-spice-v3",
        "title": "Ivory & Spice / 2'.6\" x 7'.6\"",
        "price": 149,
        "available": true
      },
      {
        "id": "edinburgh-aster-power-loomed-rug-ivory-spice-v4",
        "title": "Ivory & Spice / 2'.6\" x 9'.6\"",
        "price": 169,
        "available": true
      },
      {
        "id": "edinburgh-aster-power-loomed-rug-ivory-spice-v5",
        "title": "Ivory & Spice / 2'.6\" x 12'.0\"",
        "price": 219,
        "available": true
      },
      {
        "id": "edinburgh-aster-power-loomed-rug-ivory-spice-v6",
        "title": "Ivory & Spice / 3'.6\" x 5'.6\"",
        "price": 149,
        "available": true
      },
      {
        "id": "edinburgh-aster-power-loomed-rug-ivory-spice-v7",
        "title": "Ivory & Spice / 5'.0\" x 7'.6\"",
        "price": 269,
        "available": true
      },
      {
        "id": "edinburgh-aster-power-loomed-rug-ivory-spice-v8",
        "title": "Ivory & Spice / 7'.6\" x 9'.6\"",
        "price": 519,
        "available": true
      },
      {
        "id": "edinburgh-aster-power-loomed-rug-ivory-spice-v9",
        "title": "Ivory & Spice / 8'.6\" x 11'.6\"",
        "price": 739,
        "available": true
      },
      {
        "id": "edinburgh-aster-power-loomed-rug-ivory-spice-v10",
        "title": "Ivory & Spice / 10'.0\" x 14'.0\"",
        "price": 1039,
        "available": true
      }
    ],
    "materials": [
      "Archival Paper",
      "Wood Frame"
    ],
    "specs": {
      "Paper": "Archival-grade 230gsm",
      "Print": "Giclee inkjet",
      "Frame": "Solid wood",
      "Longevity": "100+ years",
      "Personalization": "Custom photo upload"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-PHO-0018"
  },
  {
    "id": "orchard-lottie-washable-rug-natural",
    "title": "Orchard Lottie Washable Rug - Natural",
    "slug": "orchard-lottie-washable-rug-natural",
    "description": "Reminiscent of classic quilting and embroidery, Lottie features delicate florals framed by gridded borders. This machine-washable area rug features a quilted texture and stitched effect. Soft and easy",
    "longDescription": "Reminiscent of classic quilting and embroidery, Lottie features delicate florals framed by gridded borders. This machine-washable area rug features a quilted texture and stitched effect. Soft and easy to clean, it's pet and kid-friendly, perfect for high-traffic areas such as living rooms, bedrooms, dining rooms, and entryways, or functions as a kitchen or hallway runner. \nPart of the Rifle Paper Co. x Loloi collaboration. Orchard rugs can be machine-washed and either hung or laid out to dry. For more information on care instructions, visit our FAQs here. This collection is imported and power-loomed of polyester. The layout and scale of our rugs is adjusted to accommodate each available size, and may be different than what is pictured here. Images of each size are available by hovering over the desired size on our desktop site.",
    "price": 49,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG277-01.jpg?v=1776363684",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG277-05.jpg?v=1776363695",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG277-06.jpg?v=1776363695",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG277-03.jpg?v=1776363695",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/ORCDORH-05NAML_26.jpg?v=1780946716"
    ],
    "category": "Photo Gifts",
    "categorySlug": "photo-gifts",
    "tags": [
      "5/4 Loloi",
      "DropShip",
      "Unmapped Rugs",
      "Washable Rugs"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "orchard-lottie-washable-rug-natural-v1",
        "title": "Natural / 2'.0\" x 5'.0\"",
        "price": 49,
        "available": true
      },
      {
        "id": "orchard-lottie-washable-rug-natural-v2",
        "title": "Natural / 2'.3\" x 3'.9\"",
        "price": 49,
        "available": true
      },
      {
        "id": "orchard-lottie-washable-rug-natural-v3",
        "title": "Natural / 2'.6\" x 11'.6\"",
        "price": 159,
        "available": true
      },
      {
        "id": "orchard-lottie-washable-rug-natural-v4",
        "title": "Natural / 2'.6\" x 7'.6\"",
        "price": 109,
        "available": true
      },
      {
        "id": "orchard-lottie-washable-rug-natural-v5",
        "title": "Natural / 2'.6\" x 9'.6\"",
        "price": 139,
        "available": true
      },
      {
        "id": "orchard-lottie-washable-rug-natural-v6",
        "title": "Natural / 3'.6\" x 5'.6\"",
        "price": 109,
        "available": true
      },
      {
        "id": "orchard-lottie-washable-rug-natural-v7",
        "title": "Natural / 5'.0\" x 7'.6\"",
        "price": 209,
        "available": true
      },
      {
        "id": "orchard-lottie-washable-rug-natural-v8",
        "title": "Natural / 7'.6\" x 9'.6\"",
        "price": 379,
        "available": true
      },
      {
        "id": "orchard-lottie-washable-rug-natural-v9",
        "title": "Natural / 8'.3\" x 11'.6\"",
        "price": 539,
        "available": true
      }
    ],
    "materials": [
      "Archival Paper",
      "Wood Frame"
    ],
    "specs": {
      "Paper": "Archival-grade 230gsm",
      "Print": "Giclee inkjet",
      "Frame": "Solid wood",
      "Longevity": "100+ years",
      "Personalization": "Custom photo upload"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-PHO-0019"
  },
  {
    "id": "country-home-embroidered-pillow-multi",
    "title": "Country Home Embroidered Pillow - Multi",
    "slug": "country-home-embroidered-pillow-multi",
    "description": "Farmhouse-style motifs decorate this cottage-inspired throw pillow, framed by a blue gingham border. Part of the Rifle Paper Co. ⨯ Loloi collection.",
    "longDescription": "Farmhouse-style motifs decorate this cottage-inspired throw pillow, framed by a blue gingham border. Part of the Rifle Paper Co. ⨯ Loloi collection.",
    "price": 75,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL241-01.jpg?v=1776348872",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL241-03.jpg?v=1776348931",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL241-02.jpg?v=1776348931"
    ],
    "category": "Photo Gifts",
    "categorySlug": "photo-gifts",
    "tags": [
      "5/4 Loloi",
      "Country Home",
      "Decor",
      "DropShip",
      "Home Sweet Home"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "country-home-embroidered-pillow-multi-v1",
        "title": "Multi / No Insert",
        "price": 75,
        "available": true
      },
      {
        "id": "country-home-embroidered-pillow-multi-v2",
        "title": "Multi / Polyester Filled Insert",
        "price": 95,
        "available": true
      },
      {
        "id": "country-home-embroidered-pillow-multi-v3",
        "title": "Multi / Down Filled Insert",
        "price": 105,
        "available": true
      }
    ],
    "materials": [
      "Archival Paper",
      "Wood Frame"
    ],
    "specs": {
      "Paper": "Archival-grade 230gsm",
      "Print": "Giclee inkjet",
      "Frame": "Solid wood",
      "Longevity": "100+ years",
      "Personalization": "Custom photo upload"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-PHO-0020"
  },
  {
    "id": "edinburgh-aster-power-loomed-rug-sand-green",
    "title": "Edinburgh Aster Power Loomed Rug - Sand & Green",
    "slug": "edinburgh-aster-power-loomed-rug-sand-green",
    "description": "Swirling stems and bold florals bloom at the center of this rug, framed by a paisley border. In soft neutral tones with green and pale blue accents, this versatile jute rug is right at home in any liv",
    "longDescription": "Swirling stems and bold florals bloom at the center of this rug, framed by a paisley border. In soft neutral tones with green and pale blue accents, this versatile jute rug is right at home in any living space.\nPart of the Rifle Paper Co. x Loloi collaboration. Rugs in the Edinburgh Collection feature a natural jute base, power-loomed in Turkey of jute and polyester. The layout and scale of our rugs is adjusted to accommodate each available size, and may be different than what is pictured here. Images of each size are available by hovering over the desired size on our desktop site.",
    "price": 59,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG256-01.jpg?v=1776349848",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG256-06.jpg?v=1776349860",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG256-05.jpg?v=1776349860",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG256-03.jpg?v=1776349860",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG256-04.jpg?v=1776349860"
    ],
    "category": "Photo Gifts",
    "categorySlug": "photo-gifts",
    "tags": [
      "5/4 Loloi",
      "DropShip",
      "Unmapped Rugs"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "edinburgh-aster-power-loomed-rug-sand-green-v1",
        "title": "Sand & Green / 2'.0\" x 5'.0\"",
        "price": 59,
        "available": true
      },
      {
        "id": "edinburgh-aster-power-loomed-rug-sand-green-v2",
        "title": "Sand & Green / 2'.3\" x 3'.9\"",
        "price": 89,
        "available": true
      },
      {
        "id": "edinburgh-aster-power-loomed-rug-sand-green-v3",
        "title": "Sand & Green / 2'.6\" x 7'.6\"",
        "price": 149,
        "available": true
      },
      {
        "id": "edinburgh-aster-power-loomed-rug-sand-green-v4",
        "title": "Sand & Green / 2'.6\" x 9'.6\"",
        "price": 169,
        "available": true
      },
      {
        "id": "edinburgh-aster-power-loomed-rug-sand-green-v5",
        "title": "Sand & Green / 2'.6\" x 12'.0\"",
        "price": 219,
        "available": true
      },
      {
        "id": "edinburgh-aster-power-loomed-rug-sand-green-v6",
        "title": "Sand & Green / 3'.6\" x 5'.6\"",
        "price": 149,
        "available": true
      },
      {
        "id": "edinburgh-aster-power-loomed-rug-sand-green-v7",
        "title": "Sand & Green / 5'.0\" x 7'.6\"",
        "price": 269,
        "available": true
      },
      {
        "id": "edinburgh-aster-power-loomed-rug-sand-green-v8",
        "title": "Sand & Green / 7'.6\" x 9'.6\"",
        "price": 519,
        "available": true
      },
      {
        "id": "edinburgh-aster-power-loomed-rug-sand-green-v9",
        "title": "Sand & Green / 8'.6\" x 11'.6\"",
        "price": 739,
        "available": true
      },
      {
        "id": "edinburgh-aster-power-loomed-rug-sand-green-v10",
        "title": "Sand & Green / 10'.0\" x 14'.0\"",
        "price": 1039,
        "available": true
      }
    ],
    "materials": [
      "Archival Paper",
      "Wood Frame"
    ],
    "specs": {
      "Paper": "Archival-grade 230gsm",
      "Print": "Giclee inkjet",
      "Frame": "Solid wood",
      "Longevity": "100+ years",
      "Personalization": "Custom photo upload"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-PHO-0021"
  },
  {
    "id": "lisette-wool-hooked-rug-forest-oatmeal",
    "title": "Lisette Wool Hooked Rug - Forest & Oatmeal",
    "slug": "lisette-wool-hooked-rug-forest-oatmeal",
    "description": "The Lisette rug features tonal, block-printed botanicals, framed with a wavy vine border and finished with a scalloped edge. In a rich green hue with neutral accents, this 100% wool rug adds subtle in",
    "longDescription": "The Lisette rug features tonal, block-printed botanicals, framed with a wavy vine border and finished with a scalloped edge. In a rich green hue with neutral accents, this 100% wool rug adds subtle interest to any living space. \nPart of the Rifle Paper Co. x Loloi collaboration. Lisette rugs are hand-tufted of wool in India and GoodWeave-certified, ensuring a commitment to ethical production and the support of weavers’ communities. The layout and scale of our rugs is adjusted to accommodate each available size, and may be different than what is pictured here. Images of each size are available by hovering over the desired size on our desktop site.",
    "price": 109,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG266-01.jpg?v=1776353674",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG266-05.jpg?v=1776353683",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG266-03.jpg?v=1776353683",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG266-04.jpg?v=1776353683",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG266-02.jpg?v=1776353683"
    ],
    "category": "Photo Gifts",
    "categorySlug": "photo-gifts",
    "tags": [
      "5/4 Loloi",
      "DropShip",
      "Unmapped Rugs"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "lisette-wool-hooked-rug-forest-oatmeal-v1",
        "title": "Forest & Oatmeal / 2'.3\" x 3'.9\"",
        "price": 109,
        "available": true
      },
      {
        "id": "lisette-wool-hooked-rug-forest-oatmeal-v2",
        "title": "Forest & Oatmeal / 2'.6\" x 7'.6\"",
        "price": 229,
        "available": true
      },
      {
        "id": "lisette-wool-hooked-rug-forest-oatmeal-v3",
        "title": "Forest & Oatmeal / 3'.6\" x 5'.6\"",
        "price": 229,
        "available": true
      },
      {
        "id": "lisette-wool-hooked-rug-forest-oatmeal-v4",
        "title": "Forest & Oatmeal / 5'.0\" x 7'.6\"",
        "price": 439,
        "available": true
      },
      {
        "id": "lisette-wool-hooked-rug-forest-oatmeal-v5",
        "title": "Forest & Oatmeal / 7'.9\" x 9'.9\"",
        "price": 879,
        "available": true
      },
      {
        "id": "lisette-wool-hooked-rug-forest-oatmeal-v6",
        "title": "Forest & Oatmeal / 8'.6\" x 11'.6\"",
        "price": 1149,
        "available": true
      },
      {
        "id": "lisette-wool-hooked-rug-forest-oatmeal-v7",
        "title": "Forest & Oatmeal / 9'.3\" x 13'.0\"",
        "price": 1409,
        "available": true
      }
    ],
    "materials": [
      "Archival Paper",
      "Wood Frame"
    ],
    "specs": {
      "Paper": "Archival-grade 230gsm",
      "Print": "Giclee inkjet",
      "Frame": "Solid wood",
      "Longevity": "100+ years",
      "Personalization": "Custom photo upload"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "Personalized items are non-returnable unless defective. 7-day window for non-personalized.",
    "reviews": [],
    "sku": "KEE-PHO-0022"
  },
  {
    "id": "garden-vines-embroidered-pillow-blue",
    "title": "Garden Vines Embroidered Pillow - Blue",
    "slug": "garden-vines-embroidered-pillow-blue",
    "description": "On a dark navy fabric, blooming vines and wavy borders decorate this embroidered throw pillow. Part of the Rifle Paper Co. ⨯ Loloi collection.",
    "longDescription": "On a dark navy fabric, blooming vines and wavy borders decorate this embroidered throw pillow. Part of the Rifle Paper Co. ⨯ Loloi collection.",
    "price": 79,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL242-01.jpg?v=1776349136",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL242-03.jpg?v=1776349142",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL242-02.jpg?v=1776349142"
    ],
    "category": "Custom Home Decor",
    "categorySlug": "home-decor",
    "tags": [
      "5/4 Loloi",
      "Decor",
      "DropShip"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "garden-vines-embroidered-pillow-blue-v1",
        "title": "Blue / No Insert",
        "price": 79,
        "available": true
      },
      {
        "id": "garden-vines-embroidered-pillow-blue-v2",
        "title": "Blue / Polyester Filled Insert",
        "price": 89,
        "available": true
      },
      {
        "id": "garden-vines-embroidered-pillow-blue-v3",
        "title": "Blue / Down Filled Insert",
        "price": 99,
        "available": true
      }
    ],
    "materials": [
      "Cotton",
      "Linen blend"
    ],
    "specs": {
      "Material": "Cotton / Linen blend",
      "Care": "Spot clean only",
      "Personalization": "Custom print or embroidery"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-HOM-0001"
  },
  {
    "id": "hot-dogs-embroidered-lumbar-pillow-white",
    "title": "Hot Dogs Embroidered Lumbar Pillow - White",
    "slug": "hot-dogs-embroidered-lumbar-pillow-white",
    "description": "Curl up on the couch with this embroidered lumbar pillow, featuring canine friends in embroidered sunglasses. Part of the Rifle Paper Co. ⨯ Loloi collection.",
    "longDescription": "Curl up on the couch with this embroidered lumbar pillow, featuring canine friends in embroidered sunglasses. Part of the Rifle Paper Co. ⨯ Loloi collection.",
    "price": 150,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL245-01.jpg?v=1776349174",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL245-04.jpg?v=1776349186",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL245-03.jpg?v=1776349186",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL245-02.jpg?v=1776349186"
    ],
    "category": "Custom Home Decor",
    "categorySlug": "home-decor",
    "tags": [
      "5/4 Loloi",
      "Cats & Dogs",
      "Decor",
      "DropShip"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "hot-dogs-embroidered-lumbar-pillow-white-v1",
        "title": "White / No Insert",
        "price": 150,
        "available": true
      },
      {
        "id": "hot-dogs-embroidered-lumbar-pillow-white-v2",
        "title": "White / Polyester Filled Insert",
        "price": 166,
        "available": true
      },
      {
        "id": "hot-dogs-embroidered-lumbar-pillow-white-v3",
        "title": "White / Down Filled Insert",
        "price": 178,
        "available": true
      }
    ],
    "materials": [
      "Cotton",
      "Linen blend"
    ],
    "specs": {
      "Material": "Cotton / Linen blend",
      "Care": "Spot clean only",
      "Personalization": "Custom print or embroidery"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-HOM-0002"
  },
  {
    "id": "orchard-charlotte-washable-rug-forest",
    "title": "Orchard Charlotte Washable Rug - Forest",
    "slug": "orchard-charlotte-washable-rug-forest",
    "description": "With a deep green background and a bold rose motif, the Charlotte rug is a versatile addition to any space. This machine-washable area rug features a quilted texture and stitched effect. Soft and easy",
    "longDescription": "With a deep green background and a bold rose motif, the Charlotte rug is a versatile addition to any space. This machine-washable area rug features a quilted texture and stitched effect. Soft and easy to clean, it's pet and kid-friendly, perfect for high-traffic areas such as living rooms, bedrooms, dining rooms, and entryways, or functions as a kitchen or hallway runner. \nPart of the Rifle Paper Co. x Loloi collaboration. Orchard rugs can be machine-washed and either hung or laid out to dry. For more information on care instructions, visit our FAQs here. This collection is imported and power-loomed of polyester. The layout and scale of our rugs is adjusted to accommodate each available size, and may be different than what is pictured here. Images of each size are available by hovering over the desired size on our desktop site.",
    "price": 49,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG274-01.jpg?v=1776355108",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG274-05.jpg?v=1776355118",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG274-03.jpg?v=1776355118",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/ORCDORH-04FOML_26.jpg?v=1780946784",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG274-04.jpg?v=1776355118"
    ],
    "category": "Custom Home Decor",
    "categorySlug": "home-decor",
    "tags": [
      "5/4 Loloi",
      "DropShip",
      "Unmapped Rugs",
      "Washable Rugs"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "orchard-charlotte-washable-rug-forest-v1",
        "title": "Forest / 2'.0\" x 5'.0\"",
        "price": 49,
        "available": true
      },
      {
        "id": "orchard-charlotte-washable-rug-forest-v2",
        "title": "Forest / 2'.3\" x 3'.9\"",
        "price": 49,
        "available": true
      },
      {
        "id": "orchard-charlotte-washable-rug-forest-v3",
        "title": "Forest / 2'.6\" x 11'.6\"",
        "price": 159,
        "available": true
      },
      {
        "id": "orchard-charlotte-washable-rug-forest-v4",
        "title": "Forest / 2'.6\" x 7'.6\"",
        "price": 109,
        "available": true
      },
      {
        "id": "orchard-charlotte-washable-rug-forest-v5",
        "title": "Forest / 2'.6\" x 9'.6\"",
        "price": 139,
        "available": true
      },
      {
        "id": "orchard-charlotte-washable-rug-forest-v6",
        "title": "Forest / 3'.6\" x 5'.6\"",
        "price": 109,
        "available": true
      },
      {
        "id": "orchard-charlotte-washable-rug-forest-v7",
        "title": "Forest / 5'.0\" x 7'.6\"",
        "price": 209,
        "available": true
      },
      {
        "id": "orchard-charlotte-washable-rug-forest-v8",
        "title": "Forest / 7'.6\" x 9'.6\"",
        "price": 379,
        "available": true
      },
      {
        "id": "orchard-charlotte-washable-rug-forest-v9",
        "title": "Forest / 8'.3\" x 11'.6\"",
        "price": 539,
        "available": true
      }
    ],
    "materials": [
      "Cotton",
      "Linen blend"
    ],
    "specs": {
      "Material": "Cotton / Linen blend",
      "Care": "Spot clean only",
      "Personalization": "Custom print or embroidery"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-HOM-0003"
  },
  {
    "id": "edinburgh-maple-power-loomed-rug-cinnamon",
    "title": "Edinburgh Maple Power Loomed Rug - Cinnamon",
    "slug": "edinburgh-maple-power-loomed-rug-cinnamon",
    "description": "With classic, Art Deco-style leaves and florals, this versatile jute rug is crafted in warm tones with blue accents.  \nPart of the Rifle Paper Co. x Loloi collaboration. Rugs in the Edinburgh Collecti",
    "longDescription": "With classic, Art Deco-style leaves and florals, this versatile jute rug is crafted in warm tones with blue accents.  \nPart of the Rifle Paper Co. x Loloi collaboration. Rugs in the Edinburgh Collection feature a natural jute base, power-loomed in Turkey of jute and polyester. The layout and scale of our rugs is adjusted to accommodate each available size, and may be different than what is pictured here. Images of each size are available by hovering over the desired size on our desktop site.",
    "price": 59,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG257-01.jpg?v=1776351249",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG257-05.jpg?v=1776351259",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG257-04.jpg?v=1776351259",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG257-03.jpg?v=1776351259",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG257-02.jpg?v=1776351259"
    ],
    "category": "Custom Home Decor",
    "categorySlug": "home-decor",
    "tags": [
      "5/4 Loloi",
      "DropShip",
      "Unmapped Rugs"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "edinburgh-maple-power-loomed-rug-cinnamon-v1",
        "title": "Cinnamon / 2'.0\" x 5'.0\"",
        "price": 59,
        "available": true
      },
      {
        "id": "edinburgh-maple-power-loomed-rug-cinnamon-v2",
        "title": "Cinnamon / 2'.3\" x 3'.9\"",
        "price": 89,
        "available": true
      },
      {
        "id": "edinburgh-maple-power-loomed-rug-cinnamon-v3",
        "title": "Cinnamon / 2'.6\" x 7'.6\"",
        "price": 149,
        "available": true
      },
      {
        "id": "edinburgh-maple-power-loomed-rug-cinnamon-v4",
        "title": "Cinnamon / 2'.6\" x 9'.6\"",
        "price": 169,
        "available": true
      },
      {
        "id": "edinburgh-maple-power-loomed-rug-cinnamon-v5",
        "title": "Cinnamon / 2'.6\" x 12'.0\"",
        "price": 219,
        "available": true
      },
      {
        "id": "edinburgh-maple-power-loomed-rug-cinnamon-v6",
        "title": "Cinnamon / 3'.6\" x 5'.6\"",
        "price": 149,
        "available": true
      },
      {
        "id": "edinburgh-maple-power-loomed-rug-cinnamon-v7",
        "title": "Cinnamon / 5'.0\" x 7'.6\"",
        "price": 269,
        "available": true
      },
      {
        "id": "edinburgh-maple-power-loomed-rug-cinnamon-v8",
        "title": "Cinnamon / 7'.6\" x 9'.6\"",
        "price": 519,
        "available": true
      },
      {
        "id": "edinburgh-maple-power-loomed-rug-cinnamon-v9",
        "title": "Cinnamon / 8'.6\" x 11'.6\"",
        "price": 739,
        "available": true
      },
      {
        "id": "edinburgh-maple-power-loomed-rug-cinnamon-v10",
        "title": "Cinnamon / 10'.0\" x 14'.0\"",
        "price": 1039,
        "available": true
      }
    ],
    "materials": [
      "Cotton",
      "Linen blend"
    ],
    "specs": {
      "Material": "Cotton / Linen blend",
      "Care": "Spot clean only",
      "Personalization": "Custom print or embroidery"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-HOM-0004"
  },
  {
    "id": "raspberries-embroidered-pillow-navy",
    "title": "Raspberries Embroidered Pillow - Navy",
    "slug": "raspberries-embroidered-pillow-navy",
    "description": "With vertical navy stripes and a bunch of embroidered raspberries, this playful throw pillow adds color and pattern to your favorite corner. Part of the Rifle Paper Co. ⨯ Loloi collection.",
    "longDescription": "With vertical navy stripes and a bunch of embroidered raspberries, this playful throw pillow adds color and pattern to your favorite corner. Part of the Rifle Paper Co. ⨯ Loloi collection.",
    "price": 69,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL249-01.jpg?v=1776349025",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL249-raspberries-embroidered-pillow-lifestyle-1.jpg?v=1780495819",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL249-raspberries-embroidered-pillow-lifestyle-2.jpg?v=1780495819",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL249-raspberries-embroidered-pillow-lifestyle-3.jpg?v=1780495819",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL249-03.jpg?v=1776349037"
    ],
    "category": "Custom Home Decor",
    "categorySlug": "home-decor",
    "tags": [
      "5/4 Loloi",
      "Decor",
      "DropShip",
      "Seaside",
      "Summer Classics"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "raspberries-embroidered-pillow-navy-v1",
        "title": "Navy / No Insert",
        "price": 69,
        "available": true
      },
      {
        "id": "raspberries-embroidered-pillow-navy-v2",
        "title": "Navy / Polyester Filled Insert",
        "price": 85,
        "available": true
      },
      {
        "id": "raspberries-embroidered-pillow-navy-v3",
        "title": "Navy / Down Filled Insert",
        "price": 89,
        "available": true
      }
    ],
    "materials": [
      "Cotton",
      "Linen blend"
    ],
    "specs": {
      "Material": "Cotton / Linen blend",
      "Care": "Spot clean only",
      "Personalization": "Custom print or embroidery"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-HOM-0005"
  },
  {
    "id": "orchard-wildwood-vines-washable-rug-ivory",
    "title": "Orchard Wildwood Vines Washable Rug - Ivory",
    "slug": "orchard-wildwood-vines-washable-rug-ivory",
    "description": "Wavy brushstrokes and blooming borders make up the playful Wildwood Vines rug. This machine-washable area rug features a quilted texture and stitched effect. Soft and easy to clean, it's pet and kid-f",
    "longDescription": "Wavy brushstrokes and blooming borders make up the playful Wildwood Vines rug. This machine-washable area rug features a quilted texture and stitched effect. Soft and easy to clean, it's pet and kid-friendly, perfect for high-traffic areas such as living rooms, bedrooms, dining rooms, and entryways, or functions as a kitchen or hallway runner. \nPart of the Rifle Paper Co. x Loloi collaboration. Orchard rugs can be machine-washed and either hung or laid out to dry. For more information on care instructions, visit our FAQs here. This collection is imported and power-loomed of polyester. The layout and scale of our rugs is adjusted to accommodate each available size, and may be different than what is pictured here. Images of each size are available by hovering over the desired size on our desktop site.",
    "price": 49,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG270-01.jpg?v=1776363946",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG270-05.jpg?v=1776363957",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG270-03.jpg?v=1776363957",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/ORCDORH-01IVML_26.jpg?v=1780946751",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG270-04.jpg?v=1776363957"
    ],
    "category": "Custom Home Decor",
    "categorySlug": "home-decor",
    "tags": [
      "5/4 Loloi",
      "DropShip",
      "Unmapped Rugs",
      "Washable Rugs"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "orchard-wildwood-vines-washable-rug-ivory-v1",
        "title": "Ivory / 2'.0\" x 5'.0\"",
        "price": 49,
        "available": true
      },
      {
        "id": "orchard-wildwood-vines-washable-rug-ivory-v2",
        "title": "Ivory / 2'.3\" x 3'.9\"",
        "price": 49,
        "available": true
      },
      {
        "id": "orchard-wildwood-vines-washable-rug-ivory-v3",
        "title": "Ivory / 2'.6\" x 11'.6\"",
        "price": 159,
        "available": true
      },
      {
        "id": "orchard-wildwood-vines-washable-rug-ivory-v4",
        "title": "Ivory / 2'.6\" x 7'.6\"",
        "price": 109,
        "available": true
      },
      {
        "id": "orchard-wildwood-vines-washable-rug-ivory-v5",
        "title": "Ivory / 2'.6\" x 9'.6\"",
        "price": 139,
        "available": true
      },
      {
        "id": "orchard-wildwood-vines-washable-rug-ivory-v6",
        "title": "Ivory / 3'.6\" x 5'.6\"",
        "price": 109,
        "available": true
      },
      {
        "id": "orchard-wildwood-vines-washable-rug-ivory-v7",
        "title": "Ivory / 5'.0\" x 7'.6\"",
        "price": 209,
        "available": true
      },
      {
        "id": "orchard-wildwood-vines-washable-rug-ivory-v8",
        "title": "Ivory / 7'.6\" x 9'.6\"",
        "price": 379,
        "available": true
      },
      {
        "id": "orchard-wildwood-vines-washable-rug-ivory-v9",
        "title": "Ivory / 8'.3\" x 11'.6\"",
        "price": 539,
        "available": true
      }
    ],
    "materials": [
      "Cotton",
      "Linen blend"
    ],
    "specs": {
      "Material": "Cotton / Linen blend",
      "Care": "Spot clean only",
      "Personalization": "Custom print or embroidery"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-HOM-0006"
  },
  {
    "id": "edinburgh-campbell-power-loomed-rug-merlot",
    "title": "Edinburgh Campbell Power Loomed Rug - Merlot",
    "slug": "edinburgh-campbell-power-loomed-rug-merlot",
    "description": "Inspired by traditional textile design, the Campell rug features a tapestry of bold, vertical florals against a rich burgundy backdrop. \nPart of the Rifle Paper Co. x Loloi collaboration. Rugs in the ",
    "longDescription": "Inspired by traditional textile design, the Campell rug features a tapestry of bold, vertical florals against a rich burgundy backdrop. \nPart of the Rifle Paper Co. x Loloi collaboration. Rugs in the Edinburgh Collection feature a natural jute base, power-loomed in Turkey of jute and polyester. The layout and scale of our rugs is adjusted to accommodate each available size, and may be different than what is pictured here. Images of each size are available by hovering over the desired size on our desktop site.",
    "price": 59,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG260-01.jpg?v=1776350397",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG260-05.jpg?v=1776350405",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG260-03.jpg?v=1776350405",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG260-04.jpg?v=1776350405",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG260-02.jpg?v=1776350405"
    ],
    "category": "Custom Home Decor",
    "categorySlug": "home-decor",
    "tags": [
      "5/4 Loloi",
      "DropShip",
      "Unmapped Rugs"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "edinburgh-campbell-power-loomed-rug-merlot-v1",
        "title": "Merlot / 2'.0\" x 5'.0\"",
        "price": 59,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-merlot-v2",
        "title": "Merlot / 2'.3\" x 3'.9\"",
        "price": 89,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-merlot-v3",
        "title": "Merlot / 2'.6\" x 7'.6\"",
        "price": 149,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-merlot-v4",
        "title": "Merlot / 2'.6\" x 9'.6\"",
        "price": 169,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-merlot-v5",
        "title": "Merlot / 2'.6\" x 12'.0\"",
        "price": 219,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-merlot-v6",
        "title": "Merlot / 3'.6\" x 5'.6\"",
        "price": 149,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-merlot-v7",
        "title": "Merlot / 5'.0\" x 7'.6\"",
        "price": 269,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-merlot-v8",
        "title": "Merlot / 7'.6\" x 9'.6\"",
        "price": 519,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-merlot-v9",
        "title": "Merlot / 8'.6\" x 11'.6\"",
        "price": 739,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-merlot-v10",
        "title": "Merlot / 10'.0\" x 14'.0\"",
        "price": 1039,
        "available": true
      }
    ],
    "materials": [
      "Cotton",
      "Linen blend"
    ],
    "specs": {
      "Material": "Cotton / Linen blend",
      "Care": "Spot clean only",
      "Personalization": "Custom print or embroidery"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-HOM-0007"
  },
  {
    "id": "edith-wool-hooked-rug-green",
    "title": "Edith Wool Hooked Rug - Green",
    "slug": "edith-wool-hooked-rug-green",
    "description": "The Edith rug features a garden of lush, immersive florals, brought to life with a live edge and decadent, hand-tufted texture. In a mossy green with bright, multicolor blooms, this 100% wool rug make",
    "longDescription": "The Edith rug features a garden of lush, immersive florals, brought to life with a live edge and decadent, hand-tufted texture. In a mossy green with bright, multicolor blooms, this 100% wool rug makes a statement in any space.\nPart of the Rifle Paper Co. x Loloi collaboration. Edith rugs are hand-tufted of wool in India and GoodWeave-certified, ensuring a commitment to ethical production and the support of weavers’ communities. The layout and scale of our rugs is adjusted to accommodate each available size, and may be different than what is pictured here. Images of each size are available by hovering over the desired size on our desktop site.",
    "price": 110,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG263-01.jpg?v=1776352682",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG263-05.jpg?v=1776352692",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG263-03.jpg?v=1776352692",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG263-04.jpg?v=1776352692",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG263-02.jpg?v=1776352692"
    ],
    "category": "Custom Home Decor",
    "categorySlug": "home-decor",
    "tags": [
      "5/4 Loloi",
      "DropShip"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "edith-wool-hooked-rug-green-v1",
        "title": "Green / 2'.3\" x 3'.9\"",
        "price": 110,
        "available": true
      },
      {
        "id": "edith-wool-hooked-rug-green-v2",
        "title": "Green / 2'.6\" x 7'.6\"",
        "price": 250,
        "available": true
      },
      {
        "id": "edith-wool-hooked-rug-green-v3",
        "title": "Green / 3'.6\" x 5'.6\"",
        "price": 260,
        "available": true
      },
      {
        "id": "edith-wool-hooked-rug-green-v4",
        "title": "Green / 5'.0\" Round",
        "price": 300,
        "available": true
      },
      {
        "id": "edith-wool-hooked-rug-green-v5",
        "title": "Green / 5'.0\" x 7'.6\"",
        "price": 440,
        "available": true
      },
      {
        "id": "edith-wool-hooked-rug-green-v6",
        "title": "Green / 7'.6\" Round",
        "price": 750,
        "available": true
      },
      {
        "id": "edith-wool-hooked-rug-green-v7",
        "title": "Green / 7'.9\" x 9'.9\"",
        "price": 900,
        "available": true
      },
      {
        "id": "edith-wool-hooked-rug-green-v8",
        "title": "Green / 8'.6\" x 11'.6\"",
        "price": 1310,
        "available": true
      }
    ],
    "materials": [
      "Cotton",
      "Linen blend"
    ],
    "specs": {
      "Material": "Cotton / Linen blend",
      "Care": "Spot clean only",
      "Personalization": "Custom print or embroidery"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-HOM-0008"
  },
  {
    "id": "orchard-country-farm-washable-rug-ivory",
    "title": "Orchard Country Farm Washable Rug - Ivory",
    "slug": "orchard-country-farm-washable-rug-ivory",
    "description": "A charming farm scene comes to life on this sweet area rug, with illustrated details from florals and farmhouses to cows, ducks, and tomato vines. This machine-washable rug features a quilted texture ",
    "longDescription": "A charming farm scene comes to life on this sweet area rug, with illustrated details from florals and farmhouses to cows, ducks, and tomato vines. This machine-washable rug features a quilted texture and stitched effect. Soft and easy to clean, it's pet and kid-friendly, perfect for high-traffic areas such as living rooms, bedrooms, dining rooms, and entryways, or functions as a kitchen or hallway runner. \nPart of the Rifle Paper Co. x Loloi collaboration. Orchard rugs can be machine-washed and either hung or laid out to dry. For more information on care instructions, visit our FAQs here. This collection is imported and power-loomed of polyester. The layout and scale of our rugs is adjusted to accommodate each available size, and may be different than what is pictured here. Images of each size are available by hovering over the desired size on our desktop site.",
    "price": 49,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG271-01.jpg?v=1776361182",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG271-05.jpg?v=1776361195",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG271-06.jpg?v=1776361195",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG271-03.jpg?v=1776361195",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/ORCDORH-02AIML_26.jpg?v=1780946686"
    ],
    "category": "Custom Home Decor",
    "categorySlug": "home-decor",
    "tags": [
      "5/4 Loloi",
      "Country Farm",
      "Country Home",
      "DropShip",
      "Home Sweet Home",
      "Unmapped Rugs",
      "Washable Rugs"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "orchard-country-farm-washable-rug-ivory-v1",
        "title": "Ivory / 2'.0\" x 5'.0\"",
        "price": 49,
        "available": true
      },
      {
        "id": "orchard-country-farm-washable-rug-ivory-v2",
        "title": "Ivory / 2'.3\" x 3'.9\"",
        "price": 49,
        "available": true
      },
      {
        "id": "orchard-country-farm-washable-rug-ivory-v3",
        "title": "Ivory / 2'.6\" x 11'.6\"",
        "price": 159,
        "available": true
      },
      {
        "id": "orchard-country-farm-washable-rug-ivory-v4",
        "title": "Ivory / 2'.6\" x 7'.6\"",
        "price": 109,
        "available": true
      },
      {
        "id": "orchard-country-farm-washable-rug-ivory-v5",
        "title": "Ivory / 2'.6\" x 9'.6\"",
        "price": 139,
        "available": true
      },
      {
        "id": "orchard-country-farm-washable-rug-ivory-v6",
        "title": "Ivory / 3'.6\" x 5'.6\"",
        "price": 109,
        "available": true
      },
      {
        "id": "orchard-country-farm-washable-rug-ivory-v7",
        "title": "Ivory / 5'.0\" x 7'.6\"",
        "price": 209,
        "available": true
      },
      {
        "id": "orchard-country-farm-washable-rug-ivory-v8",
        "title": "Ivory / 7'.6\" x 9'.6\"",
        "price": 379,
        "available": true
      },
      {
        "id": "orchard-country-farm-washable-rug-ivory-v9",
        "title": "Ivory / 8'.3\" x 11'.6\"",
        "price": 539,
        "available": true
      }
    ],
    "materials": [
      "Cotton",
      "Linen blend"
    ],
    "specs": {
      "Material": "Cotton / Linen blend",
      "Care": "Spot clean only",
      "Personalization": "Custom print or embroidery"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-HOM-0009"
  },
  {
    "id": "helena-bouquets-embroidered-lumbar-pillow-ivory",
    "title": "Helena Bouquets Embroidered Lumbar Pillow - Ivory",
    "slug": "helena-bouquets-embroidered-lumbar-pillow-ivory",
    "description": "Folksy florals and cottage-style motifs decorate this embroidered lumbar pillow, complete with green trim. Part of the Rifle Paper Co. ⨯ Loloi collection.",
    "longDescription": "Folksy florals and cottage-style motifs decorate this embroidered lumbar pillow, complete with green trim. Part of the Rifle Paper Co. ⨯ Loloi collection.",
    "price": 89,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL244-01.jpg?v=1776348952",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL244-03.jpg?v=1776348995",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL244-02.jpg?v=1776348995"
    ],
    "category": "Custom Home Decor",
    "categorySlug": "home-decor",
    "tags": [
      "5/4 Loloi",
      "Decor",
      "DropShip",
      "Helena",
      "Helena Room"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "helena-bouquets-embroidered-lumbar-pillow-ivory-v1",
        "title": "Ivory / No Insert",
        "price": 89,
        "available": true
      },
      {
        "id": "helena-bouquets-embroidered-lumbar-pillow-ivory-v2",
        "title": "Ivory / Polyester Filled Insert",
        "price": 119,
        "available": true
      },
      {
        "id": "helena-bouquets-embroidered-lumbar-pillow-ivory-v3",
        "title": "Ivory / Down Filled Insert",
        "price": 125,
        "available": true
      }
    ],
    "materials": [
      "Cotton",
      "Linen blend"
    ],
    "specs": {
      "Material": "Cotton / Linen blend",
      "Care": "Spot clean only",
      "Personalization": "Custom print or embroidery"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-HOM-0010"
  },
  {
    "id": "orchard-charlotte-washable-rug-sand",
    "title": "Orchard Charlotte Washable Rug - Sand",
    "slug": "orchard-charlotte-washable-rug-sand",
    "description": "With a soft neutral color palette and a bold rose motif, the Charlotte rug is a versatile addition to any space. This machine-washable area rug features a quilted texture and stitched effect. Soft and",
    "longDescription": "With a soft neutral color palette and a bold rose motif, the Charlotte rug is a versatile addition to any space. This machine-washable area rug features a quilted texture and stitched effect. Soft and easy to clean, it's pet and kid-friendly, perfect for high-traffic areas such as living rooms, bedrooms, dining rooms, and entryways, or functions as a kitchen or hallway runner. \nPart of the Rifle Paper Co. x Loloi collaboration. Orchard rugs can be machine-washed and either hung or laid out to dry. For more information on care instructions, visit our FAQs here. This collection is imported and power-loomed of polyester. The layout and scale of our rugs is adjusted to accommodate each available size, and may be different than what is pictured here. Images of each size are available by hovering over the desired size on our desktop site.",
    "price": 49,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG275-01.jpg?v=1776360533",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG275-05.jpg?v=1776360586",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG275-06.jpg?v=1776360586",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG275-03.jpg?v=1776360586",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/ORCDORH-04SAML_26.jpg?v=1780946647"
    ],
    "category": "Custom Home Decor",
    "categorySlug": "home-decor",
    "tags": [
      "5/4 Loloi",
      "DropShip",
      "Unmapped Rugs",
      "Washable Rugs"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "orchard-charlotte-washable-rug-sand-v1",
        "title": "Sand / 2'.0\" x 5'.0\"",
        "price": 49,
        "available": true
      },
      {
        "id": "orchard-charlotte-washable-rug-sand-v2",
        "title": "Sand / 2'.3\" x 3'.9\"",
        "price": 49,
        "available": true
      },
      {
        "id": "orchard-charlotte-washable-rug-sand-v3",
        "title": "Sand / 2'.6\" x 11'.6\"",
        "price": 159,
        "available": true
      },
      {
        "id": "orchard-charlotte-washable-rug-sand-v4",
        "title": "Sand / 2'.6\" x 7'.6\"",
        "price": 109,
        "available": true
      },
      {
        "id": "orchard-charlotte-washable-rug-sand-v5",
        "title": "Sand / 2'.6\" x 9'.6\"",
        "price": 139,
        "available": true
      },
      {
        "id": "orchard-charlotte-washable-rug-sand-v6",
        "title": "Sand / 3'.6\" x 5'.6\"",
        "price": 109,
        "available": true
      },
      {
        "id": "orchard-charlotte-washable-rug-sand-v7",
        "title": "Sand / 5'.0\" x 7'.6\"",
        "price": 209,
        "available": true
      },
      {
        "id": "orchard-charlotte-washable-rug-sand-v8",
        "title": "Sand / 7'.6\" x 9'.6\"",
        "price": 379,
        "available": true
      },
      {
        "id": "orchard-charlotte-washable-rug-sand-v9",
        "title": "Sand / 8'.3\" x 11'.6\"",
        "price": 539,
        "available": true
      }
    ],
    "materials": [
      "Cotton",
      "Linen blend"
    ],
    "specs": {
      "Material": "Cotton / Linen blend",
      "Care": "Spot clean only",
      "Personalization": "Custom print or embroidery"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-HOM-0011"
  },
  {
    "id": "thistle-wool-hooked-rug-forest",
    "title": "Thistle Wool Hooked Rug - Forest",
    "slug": "thistle-wool-hooked-rug-forest",
    "description": "Vertical stripes and illustrated florals come together in the Thistle rug, a scalloped-edge style inspired by vintage wallpaper. A deep green color palette balances decadent, hand-carved details, addi",
    "longDescription": "Vertical stripes and illustrated florals come together in the Thistle rug, a scalloped-edge style inspired by vintage wallpaper. A deep green color palette balances decadent, hand-carved details, adding depth to any space. \nPart of the Rifle Paper Co. x Loloi collaboration. Thistle rugs are hand-tufted of wool in India and GoodWeave-certified, ensuring a commitment to ethical production and the support of weavers’ communities. The layout and scale of our rugs is adjusted to accommodate each available size, and may be different than what is pictured here. Images of each size are available by hovering over the desired size on our desktop site.",
    "price": 110,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG279-01.jpg?v=1776364539",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG279-05.jpg?v=1776364548",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG279-03.jpg?v=1776364548",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG279-04.jpg?v=1776364548",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG279-02.jpg?v=1776364548"
    ],
    "category": "Custom Home Decor",
    "categorySlug": "home-decor",
    "tags": [
      "5/4 Loloi",
      "DropShip"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "thistle-wool-hooked-rug-forest-v1",
        "title": "Forest / 2'.3\" x 3'.9\"",
        "price": 110,
        "available": true
      },
      {
        "id": "thistle-wool-hooked-rug-forest-v2",
        "title": "Forest / 3'.6\" x 5'.6\"",
        "price": 260,
        "available": true
      },
      {
        "id": "thistle-wool-hooked-rug-forest-v3",
        "title": "Forest / 5'.0\" x 7'.6\"",
        "price": 440,
        "available": true
      },
      {
        "id": "thistle-wool-hooked-rug-forest-v4",
        "title": "Forest / 7'.9\" x 9'.9\"",
        "price": 900,
        "available": true
      },
      {
        "id": "thistle-wool-hooked-rug-forest-v5",
        "title": "Forest / 8'.6\" x 11'.6\"",
        "price": 1310,
        "available": true
      },
      {
        "id": "thistle-wool-hooked-rug-forest-v6",
        "title": "Forest / 9'.3\" x 13'.0\"",
        "price": 1690,
        "available": true
      }
    ],
    "materials": [
      "Cotton",
      "Linen blend"
    ],
    "specs": {
      "Material": "Cotton / Linen blend",
      "Care": "Spot clean only",
      "Personalization": "Custom print or embroidery"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-HOM-0012"
  },
  {
    "id": "garden-vines-embroidered-lumbar-pillow-blue",
    "title": "Garden Vines Embroidered Lumbar Pillow - Blue",
    "slug": "garden-vines-embroidered-lumbar-pillow-blue",
    "description": "On a dark navy fabric, blooming vines and wavy borders decorate this embroidered lumbar pillow. Part of the Rifle Paper Co. ⨯ Loloi collection.",
    "longDescription": "On a dark navy fabric, blooming vines and wavy borders decorate this embroidered lumbar pillow. Part of the Rifle Paper Co. ⨯ Loloi collection.",
    "price": 79,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL243-01.jpg?v=1776348807",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL243-03.jpg?v=1776348814",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL243-02.jpg?v=1776348814"
    ],
    "category": "Custom Home Decor",
    "categorySlug": "home-decor",
    "tags": [
      "5/4 Loloi",
      "Decor",
      "DropShip"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "garden-vines-embroidered-lumbar-pillow-blue-v1",
        "title": "Blue / No Insert",
        "price": 79,
        "available": true
      },
      {
        "id": "garden-vines-embroidered-lumbar-pillow-blue-v2",
        "title": "Blue / Polyester Filled Insert",
        "price": 89,
        "available": true
      },
      {
        "id": "garden-vines-embroidered-lumbar-pillow-blue-v3",
        "title": "Blue / Down Filled Insert",
        "price": 99,
        "available": true
      }
    ],
    "materials": [
      "Cotton",
      "Linen blend"
    ],
    "specs": {
      "Material": "Cotton / Linen blend",
      "Care": "Spot clean only",
      "Personalization": "Custom print or embroidery"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-HOM-0013"
  },
  {
    "id": "thistle-wool-hooked-rug-blush",
    "title": "Thistle Wool Hooked Rug - Blush",
    "slug": "thistle-wool-hooked-rug-blush",
    "description": "Vertical stripes and illustrated florals come together in the Thistle rug, a scalloped-edge style inspired by vintage wallpaper. A soft blush color palette balances decadent, hand-carved details, addi",
    "longDescription": "Vertical stripes and illustrated florals come together in the Thistle rug, a scalloped-edge style inspired by vintage wallpaper. A soft blush color palette balances decadent, hand-carved details, adding depth to any space. \nPart of the Rifle Paper Co. x Loloi collaboration. Thistle rugs are hand-tufted of wool in India and GoodWeave-certified, ensuring a commitment to ethical production and the support of weavers’ communities. The layout and scale of our rugs is adjusted to accommodate each available size, and may be different than what is pictured here. Images of each size are available by hovering over the desired size on our desktop site.",
    "price": 110,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG278-01.jpg?v=1776364244",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG278-03.jpg?v=1776364250",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG278-04.jpg?v=1776364250",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG278-02.jpg?v=1776364250"
    ],
    "category": "Custom Home Decor",
    "categorySlug": "home-decor",
    "tags": [
      "5/4 Loloi",
      "DropShip"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "thistle-wool-hooked-rug-blush-v1",
        "title": "Blush / 2'.3\" x 3'.9\"",
        "price": 110,
        "available": true
      },
      {
        "id": "thistle-wool-hooked-rug-blush-v2",
        "title": "Blush / 3'.6\" x 5'.6\"",
        "price": 260,
        "available": true
      },
      {
        "id": "thistle-wool-hooked-rug-blush-v3",
        "title": "Blush / 5'.0\" x 7'.6\"",
        "price": 440,
        "available": true
      },
      {
        "id": "thistle-wool-hooked-rug-blush-v4",
        "title": "Blush / 7'.9\" x 9'.9\"",
        "price": 900,
        "available": true
      },
      {
        "id": "thistle-wool-hooked-rug-blush-v5",
        "title": "Blush / 8'.6\" x 11'.6\"",
        "price": 1310,
        "available": true
      },
      {
        "id": "thistle-wool-hooked-rug-blush-v6",
        "title": "Blush / 9'.3\" x 13'.0\"",
        "price": 1690,
        "available": true
      }
    ],
    "materials": [
      "Cotton",
      "Linen blend"
    ],
    "specs": {
      "Material": "Cotton / Linen blend",
      "Care": "Spot clean only",
      "Personalization": "Custom print or embroidery"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-HOM-0014"
  },
  {
    "id": "orchard-country-farm-washable-rug-mauve",
    "title": "Orchard Country Farm Washable Rug - Mauve",
    "slug": "orchard-country-farm-washable-rug-mauve",
    "description": "A charming farm scene comes to life on this sweet area rug, with illustrated details from florals and farmhouses to cows, ducks, and tomato vines. This machine-washable rug features a quilted texture ",
    "longDescription": "A charming farm scene comes to life on this sweet area rug, with illustrated details from florals and farmhouses to cows, ducks, and tomato vines. This machine-washable rug features a quilted texture and stitched effect. Soft and easy to clean, it's pet and kid-friendly, perfect for high-traffic areas such as living rooms, bedrooms, dining rooms, and entryways, or functions as a kitchen or hallway runner. \nPart of the Rifle Paper Co. × Loloi collaboration. Orchard rugs can be machine-washed and either hung or laid out to dry. For more information on care instructions, visit our FAQs here. This collection is imported and power-loomed of polyester. The layout and scale of our rugs is adjusted to accommodate each available size, and may be different than what is pictured here. Images of each size are available by hovering over the desired size on our desktop site.",
    "price": 49,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG272-01.jpg?v=1776362542",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG272-05.jpg?v=1776362554",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG272-06.jpg?v=1776362554",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG272-03.jpg?v=1776362554",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/ORCDORH-02MVEML_26.jpg?v=1780946599"
    ],
    "category": "Custom Home Decor",
    "categorySlug": "home-decor",
    "tags": [
      "5/4 Loloi",
      "Country Farm",
      "Country Home",
      "DropShip",
      "Home Sweet Home",
      "Unmapped Rugs",
      "Washable Rugs"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "orchard-country-farm-washable-rug-mauve-v1",
        "title": "Mauve / 2'.0\" x 5'.0\"",
        "price": 49,
        "available": true
      },
      {
        "id": "orchard-country-farm-washable-rug-mauve-v2",
        "title": "Mauve / 2'.3\" x 3'.9\"",
        "price": 49,
        "available": true
      },
      {
        "id": "orchard-country-farm-washable-rug-mauve-v3",
        "title": "Mauve / 2'.6\" x 11'.6\"",
        "price": 159,
        "available": true
      },
      {
        "id": "orchard-country-farm-washable-rug-mauve-v4",
        "title": "Mauve / 2'.6\" x 7'.6\"",
        "price": 109,
        "available": true
      },
      {
        "id": "orchard-country-farm-washable-rug-mauve-v5",
        "title": "Mauve / 2'.6\" x 9'.6\"",
        "price": 139,
        "available": true
      },
      {
        "id": "orchard-country-farm-washable-rug-mauve-v6",
        "title": "Mauve / 3'.6\" x 5'.6\"",
        "price": 109,
        "available": true
      },
      {
        "id": "orchard-country-farm-washable-rug-mauve-v7",
        "title": "Mauve / 5'.0\" x 7'.6\"",
        "price": 209,
        "available": true
      },
      {
        "id": "orchard-country-farm-washable-rug-mauve-v8",
        "title": "Mauve / 7'.6\" x 9'.6\"",
        "price": 379,
        "available": true
      },
      {
        "id": "orchard-country-farm-washable-rug-mauve-v9",
        "title": "Mauve / 8'.3\" x 11'.6\"",
        "price": 539,
        "available": true
      }
    ],
    "materials": [
      "Cotton",
      "Linen blend"
    ],
    "specs": {
      "Material": "Cotton / Linen blend",
      "Care": "Spot clean only",
      "Personalization": "Custom print or embroidery"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-HOM-0015"
  },
  {
    "id": "willow-border-embroidered-lumbar-pillow-ivory",
    "title": "Willow Border Embroidered Lumbar Pillow - Ivory",
    "slug": "willow-border-embroidered-lumbar-pillow-ivory",
    "description": "Cheerful blooms and greenery form an illustrated border around this charming lumbar pillow, finished with a blue contrast edge. Part of the Rifle Paper Co. ⨯ Loloi collection.",
    "longDescription": "Cheerful blooms and greenery form an illustrated border around this charming lumbar pillow, finished with a blue contrast edge. Part of the Rifle Paper Co. ⨯ Loloi collection.",
    "price": 69,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL256-01.jpg?v=1776348666",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL256-03.jpg?v=1776348672",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL256-02.jpg?v=1776348672"
    ],
    "category": "Custom Home Decor",
    "categorySlug": "home-decor",
    "tags": [
      "5/4 Loloi",
      "Decor",
      "DropShip"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "willow-border-embroidered-lumbar-pillow-ivory-v1",
        "title": "Ivory / No Insert",
        "price": 69,
        "available": true
      },
      {
        "id": "willow-border-embroidered-lumbar-pillow-ivory-v2",
        "title": "Ivory / Polyester Filled Insert",
        "price": 85,
        "available": true
      },
      {
        "id": "willow-border-embroidered-lumbar-pillow-ivory-v3",
        "title": "Ivory / Down Filled Insert",
        "price": 99,
        "available": true
      }
    ],
    "materials": [
      "Cotton",
      "Linen blend"
    ],
    "specs": {
      "Material": "Cotton / Linen blend",
      "Care": "Spot clean only",
      "Personalization": "Custom print or embroidery"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-HOM-0016"
  },
  {
    "id": "edinburgh-campbell-power-loomed-rug-navy",
    "title": "Edinburgh Campbell Power Loomed Rug - Navy",
    "slug": "edinburgh-campbell-power-loomed-rug-navy",
    "description": "Inspired by traditional textile design, the Campell rug features a tapestry of bold, vertical florals against a deep navy backdrop. \nPart of the Rifle Paper Co. x Loloi collaboration. Rugs in the Edin",
    "longDescription": "Inspired by traditional textile design, the Campell rug features a tapestry of bold, vertical florals against a deep navy backdrop. \nPart of the Rifle Paper Co. x Loloi collaboration. Rugs in the Edinburgh Collection feature a natural jute base, power-loomed in Turkey of jute and polyester. The layout and scale of our rugs is adjusted to accommodate each available size, and may be different than what is pictured here. Images of each size are available by hovering over the desired size on our desktop site.",
    "price": 59,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG261-01.jpg?v=1776350647",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG261-05.jpg?v=1776350656",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG261-03.jpg?v=1776350656",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG261-04.jpg?v=1776350656",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG261-02.jpg?v=1776350656"
    ],
    "category": "Custom Home Decor",
    "categorySlug": "home-decor",
    "tags": [
      "5/4 Loloi",
      "DropShip",
      "Unmapped Rugs"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "edinburgh-campbell-power-loomed-rug-navy-v1",
        "title": "Navy / 2'.0\" x 5'.0\"",
        "price": 59,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-navy-v2",
        "title": "Navy / 2'.3\" x 3'.9\"",
        "price": 89,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-navy-v3",
        "title": "Navy / 2'.6\" x 7'.6\"",
        "price": 149,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-navy-v4",
        "title": "Navy / 2'.6\" x 9'.6\"",
        "price": 169,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-navy-v5",
        "title": "Navy / 2'.6\" x 12'.0\"",
        "price": 219,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-navy-v6",
        "title": "Navy / 3'.6\" x 5'.6\"",
        "price": 149,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-navy-v7",
        "title": "Navy / 5'.0\" x 7'.6\"",
        "price": 269,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-navy-v8",
        "title": "Navy / 7'.6\" x 9'.6\"",
        "price": 519,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-navy-v9",
        "title": "Navy / 8'.6\" x 11'.6\"",
        "price": 739,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-navy-v10",
        "title": "Navy / 10'.0\" x 14'.0\"",
        "price": 1039,
        "available": true
      }
    ],
    "materials": [
      "Cotton",
      "Linen blend"
    ],
    "specs": {
      "Material": "Cotton / Linen blend",
      "Care": "Spot clean only",
      "Personalization": "Custom print or embroidery"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-HOM-0017"
  },
  {
    "id": "vintage-garden-embroidered-lumbar-pillow-pink",
    "title": "Vintage Garden Embroidered Lumbar Pillow - Pink",
    "slug": "vintage-garden-embroidered-lumbar-pillow-pink",
    "description": "A bright bouquet of vintage-inspired florals blooms across this embroidered lumbar pillow, finished with a contrast piped edge. Part of the Rifle Paper Co. ⨯ Loloi collection.",
    "longDescription": "A bright bouquet of vintage-inspired florals blooms across this embroidered lumbar pillow, finished with a contrast piped edge. Part of the Rifle Paper Co. ⨯ Loloi collection.",
    "price": 118,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL252-01.jpg?v=1776348633",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL252-04.jpg?v=1776348641",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL252-03.jpg?v=1776348641",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL252-02.jpg?v=1776348641"
    ],
    "category": "Custom Home Decor",
    "categorySlug": "home-decor",
    "tags": [
      "5/4 Loloi",
      "Decor",
      "DropShip"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "vintage-garden-embroidered-lumbar-pillow-pink-v1",
        "title": "Pink / No Insert",
        "price": 118,
        "available": true
      },
      {
        "id": "vintage-garden-embroidered-lumbar-pillow-pink-v2",
        "title": "Pink / Polyester Filled Insert",
        "price": 130,
        "available": true
      },
      {
        "id": "vintage-garden-embroidered-lumbar-pillow-pink-v3",
        "title": "Pink / Down Filled Insert",
        "price": 138,
        "available": true
      }
    ],
    "materials": [
      "Cotton",
      "Linen blend"
    ],
    "specs": {
      "Material": "Cotton / Linen blend",
      "Care": "Spot clean only",
      "Personalization": "Custom print or embroidery"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-HOM-0018"
  },
  {
    "id": "edinburgh-campbell-power-loomed-rug-wheat",
    "title": "Edinburgh Campbell Power Loomed Rug - Wheat",
    "slug": "edinburgh-campbell-power-loomed-rug-wheat",
    "description": "Inspired by traditional textile design, the Campell rug features a tapestry of bold, vertical florals against a warm golden backdrop. \nPart of the Rifle Paper Co. x Loloi collaboration. Rugs in the Ed",
    "longDescription": "Inspired by traditional textile design, the Campell rug features a tapestry of bold, vertical florals against a warm golden backdrop. \nPart of the Rifle Paper Co. x Loloi collaboration. Rugs in the Edinburgh Collection feature a natural jute base, power-loomed in Turkey of jute and polyester. The layout and scale of our rugs is adjusted to accommodate each available size, and may be different than what is pictured here. Images of each size are available by hovering over the desired size on our desktop site.",
    "price": 59,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG262-01.jpg?v=1776350933",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG262-05.jpg?v=1776350977",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG262-03.jpg?v=1776350977",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG262-04.jpg?v=1776350977",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG262-02.jpg?v=1776350977"
    ],
    "category": "Custom Home Decor",
    "categorySlug": "home-decor",
    "tags": [
      "5/4 Loloi",
      "DropShip",
      "Unmapped Rugs"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "edinburgh-campbell-power-loomed-rug-wheat-v1",
        "title": "Wheat / 2'.0\" x 5'.0\"",
        "price": 59,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-wheat-v2",
        "title": "Wheat / 2'.3\" x 3'.9\"",
        "price": 89,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-wheat-v3",
        "title": "Wheat / 2'.6\" x 7'.6\"",
        "price": 149,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-wheat-v4",
        "title": "Wheat / 2'.6\" x 9'.6\"",
        "price": 169,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-wheat-v5",
        "title": "Wheat / 2'.6\" x 12'.0\"",
        "price": 219,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-wheat-v6",
        "title": "Wheat / 3'.6\" x 5'.6\"",
        "price": 149,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-wheat-v7",
        "title": "Wheat / 5'.0\" x 7'.6\"",
        "price": 269,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-wheat-v8",
        "title": "Wheat / 7'.6\" x 9'.6\"",
        "price": 519,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-wheat-v9",
        "title": "Wheat / 8'.6\" x 11'.6\"",
        "price": 739,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-wheat-v10",
        "title": "Wheat / 10'.0\" x 14'.0\"",
        "price": 1039,
        "available": true
      }
    ],
    "materials": [
      "Cotton",
      "Linen blend"
    ],
    "specs": {
      "Material": "Cotton / Linen blend",
      "Care": "Spot clean only",
      "Personalization": "Custom print or embroidery"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-HOM-0019"
  },
  {
    "id": "edith-wool-hooked-rug-navy",
    "title": "Edith Wool Hooked Rug - Navy",
    "slug": "edith-wool-hooked-rug-navy",
    "description": "The Edith rug features a garden of lush, immersive florals, brought to life with a live edge and decadent, hand-tufted texture. In a rich navy with bright, multicolor blooms, Edith makes a statement i",
    "longDescription": "The Edith rug features a garden of lush, immersive florals, brought to life with a live edge and decadent, hand-tufted texture. In a rich navy with bright, multicolor blooms, Edith makes a statement in any space.\nPart of the Rifle Paper Co. x Loloi collaboration. Edith rugs are hand-tufted of wool in India and GoodWeave-certified, ensuring a commitment to ethical production and the support of weavers’ communities. The layout and scale of our rugs is adjusted to accommodate each available size, and may be different than what is pictured here. Images of each size are available by hovering over the desired size on our desktop site.",
    "price": 110,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG265-01.jpg?v=1776353378",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG265-03.jpg?v=1776353385",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG265-04.jpg?v=1776353385",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG265-02.jpg?v=1776353385"
    ],
    "category": "Custom Home Decor",
    "categorySlug": "home-decor",
    "tags": [
      "5/4 Loloi",
      "DropShip"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "edith-wool-hooked-rug-navy-v1",
        "title": "Navy / 2'.3\" x 3'.9\"",
        "price": 110,
        "available": true
      },
      {
        "id": "edith-wool-hooked-rug-navy-v2",
        "title": "Navy / 2'.6\" x 7'.6\"",
        "price": 250,
        "available": true
      },
      {
        "id": "edith-wool-hooked-rug-navy-v3",
        "title": "Navy / 3'.6\" x 5'.6\"",
        "price": 260,
        "available": true
      },
      {
        "id": "edith-wool-hooked-rug-navy-v4",
        "title": "Navy / 5'.0\" Round",
        "price": 300,
        "available": true
      },
      {
        "id": "edith-wool-hooked-rug-navy-v5",
        "title": "Navy / 5'.0\" x 7'.6\"",
        "price": 440,
        "available": true
      },
      {
        "id": "edith-wool-hooked-rug-navy-v6",
        "title": "Navy / 7'.6\" Round",
        "price": 750,
        "available": true
      },
      {
        "id": "edith-wool-hooked-rug-navy-v7",
        "title": "Navy / 7'.9\" x 9'.9\"",
        "price": 900,
        "available": true
      },
      {
        "id": "edith-wool-hooked-rug-navy-v8",
        "title": "Navy / 8'.6\" x 11'.6\"",
        "price": 1310,
        "available": true
      }
    ],
    "materials": [
      "Cotton",
      "Linen blend"
    ],
    "specs": {
      "Material": "Cotton / Linen blend",
      "Care": "Spot clean only",
      "Personalization": "Custom print or embroidery"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-HOM-0020"
  },
  {
    "id": "orchard-lottie-washable-rug-green",
    "title": "Orchard Lottie Washable Rug - Green",
    "slug": "orchard-lottie-washable-rug-green",
    "description": "Reminiscent of classic quilting and embroidery, Lottie features delicate florals framed by gridded borders. This machine-washable area rug features a quilted texture and stitched effect. Soft and easy",
    "longDescription": "Reminiscent of classic quilting and embroidery, Lottie features delicate florals framed by gridded borders. This machine-washable area rug features a quilted texture and stitched effect. Soft and easy to clean, it's pet and kid-friendly, perfect for high-traffic areas such as living rooms, bedrooms, dining rooms, and entryways, or functions as a kitchen or hallway runner. \nPart of the Rifle Paper Co. x Loloi collaboration. Orchard rugs can be machine-washed and either hung or laid out to dry. For more information on care instructions, visit our FAQs here. This collection is imported and power-loomed of polyester. The layout and scale of our rugs is adjusted to accommodate each available size, and may be different than what is pictured here. Images of each size are available by hovering over the desired size on our desktop site.",
    "price": 49,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG276-01.jpg?v=1776363330",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG276-05.jpg?v=1776363338",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG276-03.jpg?v=1776363338",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/ORCDORH-05GRML_26.jpg?v=1780946562",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG276-04.jpg?v=1776363338"
    ],
    "category": "Custom Home Decor",
    "categorySlug": "home-decor",
    "tags": [
      "5/4 Loloi",
      "DropShip",
      "Unmapped Rugs",
      "Washable Rugs"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "orchard-lottie-washable-rug-green-v1",
        "title": "Green / 2'.0\" x 5'.0\"",
        "price": 49,
        "available": true
      },
      {
        "id": "orchard-lottie-washable-rug-green-v2",
        "title": "Green / 2'.3\" x 3'.9\"",
        "price": 49,
        "available": true
      },
      {
        "id": "orchard-lottie-washable-rug-green-v3",
        "title": "Green / 2'.6\" x 11'.6\"",
        "price": 159,
        "available": true
      },
      {
        "id": "orchard-lottie-washable-rug-green-v4",
        "title": "Green / 2'.6\" x 7'.6\"",
        "price": 109,
        "available": true
      },
      {
        "id": "orchard-lottie-washable-rug-green-v5",
        "title": "Green / 2'.6\" x 9'.6\"",
        "price": 139,
        "available": true
      },
      {
        "id": "orchard-lottie-washable-rug-green-v6",
        "title": "Green / 3'.6\" x 5'.6\"",
        "price": 109,
        "available": true
      },
      {
        "id": "orchard-lottie-washable-rug-green-v7",
        "title": "Green / 5'.0\" x 7'.6\"",
        "price": 209,
        "available": true
      },
      {
        "id": "orchard-lottie-washable-rug-green-v8",
        "title": "Green / 7'.6\" x 9'.6\"",
        "price": 379,
        "available": true
      },
      {
        "id": "orchard-lottie-washable-rug-green-v9",
        "title": "Green / 8'.3\" x 11'.6\"",
        "price": 539,
        "available": true
      }
    ],
    "materials": [
      "Cotton",
      "Linen blend"
    ],
    "specs": {
      "Material": "Cotton / Linen blend",
      "Care": "Spot clean only",
      "Personalization": "Custom print or embroidery"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-HOM-0021"
  },
  {
    "id": "lisette-wool-hooked-rug-wheat-ivory",
    "title": "Lisette Wool Hooked Rug - Wheat & Ivory",
    "slug": "lisette-wool-hooked-rug-wheat-ivory",
    "description": "The Lisette rug features tonal, block-printed botanicals, framed with a wavy vine border and finished with a scalloped edge. In a warm, golden hue with neutral accents, this 100% wool rug adds subtle ",
    "longDescription": "The Lisette rug features tonal, block-printed botanicals, framed with a wavy vine border and finished with a scalloped edge. In a warm, golden hue with neutral accents, this 100% wool rug adds subtle interest to any living space. \nPart of the Rifle Paper Co. x Loloi collaboration. Lisette rugs are hand-tufted of wool in India and GoodWeave-certified, ensuring a commitment to ethical production and the support of weavers’ communities. The layout and scale of our rugs is adjusted to accommodate each available size, and may be different than what is pictured here. Images of each size are available by hovering over the desired size on our desktop site.",
    "price": 109,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG269-01.jpg?v=1776354808",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG269-05.jpg?v=1776354816",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG269-03.jpg?v=1776354816",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG269-04.jpg?v=1776354816",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG269-02.jpg?v=1776354816"
    ],
    "category": "Custom Home Decor",
    "categorySlug": "home-decor",
    "tags": [
      "5/4 Loloi",
      "DropShip",
      "Unmapped Rugs"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "lisette-wool-hooked-rug-wheat-ivory-v1",
        "title": "Wheat & Ivory / 2'.3\" x 3'.9\"",
        "price": 109,
        "available": true
      },
      {
        "id": "lisette-wool-hooked-rug-wheat-ivory-v2",
        "title": "Wheat & Ivory / 2'.6\" x 7'.6\"",
        "price": 229,
        "available": true
      },
      {
        "id": "lisette-wool-hooked-rug-wheat-ivory-v3",
        "title": "Wheat & Ivory / 3'.6\" x 5'.6\"",
        "price": 229,
        "available": true
      },
      {
        "id": "lisette-wool-hooked-rug-wheat-ivory-v4",
        "title": "Wheat & Ivory / 5'.0\" x 7'.6\"",
        "price": 439,
        "available": true
      },
      {
        "id": "lisette-wool-hooked-rug-wheat-ivory-v5",
        "title": "Wheat & Ivory / 7'.9\" x 9'.9\"",
        "price": 879,
        "available": true
      },
      {
        "id": "lisette-wool-hooked-rug-wheat-ivory-v6",
        "title": "Wheat & Ivory / 8'.6\" x 11'.6\"",
        "price": 1149,
        "available": true
      },
      {
        "id": "lisette-wool-hooked-rug-wheat-ivory-v7",
        "title": "Wheat & Ivory / 9'.3\" x 13'.0\"",
        "price": 1409,
        "available": true
      }
    ],
    "materials": [
      "Cotton",
      "Linen blend"
    ],
    "specs": {
      "Material": "Cotton / Linen blend",
      "Care": "Spot clean only",
      "Personalization": "Custom print or embroidery"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-HOM-0022"
  },
  {
    "id": "vintage-garden-embroidered-pillow-blush",
    "title": "Vintage Garden Embroidered Pillow - Blush",
    "slug": "vintage-garden-embroidered-pillow-blush",
    "description": "A bright bouquet of vintage-inspired florals blooms across this embroidered throw pillow, finished with a tassel edge. Part of the Rifle Paper Co. ⨯ Loloi collection.",
    "longDescription": "A bright bouquet of vintage-inspired florals blooms across this embroidered throw pillow, finished with a tassel edge. Part of the Rifle Paper Co. ⨯ Loloi collection.",
    "price": 122,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL251-01.jpg?v=1776348463",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL251-03.jpg?v=1776348469",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL251-04.jpg?v=1776348469",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL251-02.jpg?v=1776348469"
    ],
    "category": "Custom Home Decor",
    "categorySlug": "home-decor",
    "tags": [
      "5/4 Loloi",
      "Decor",
      "DropShip"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "vintage-garden-embroidered-pillow-blush-v1",
        "title": "Blush / No Insert",
        "price": 122,
        "available": true
      },
      {
        "id": "vintage-garden-embroidered-pillow-blush-v2",
        "title": "Blush / Polyester Filled Insert",
        "price": 134,
        "available": true
      },
      {
        "id": "vintage-garden-embroidered-pillow-blush-v3",
        "title": "Blush / Down Filled Insert",
        "price": 142,
        "available": true
      }
    ],
    "materials": [
      "Cotton",
      "Linen blend"
    ],
    "specs": {
      "Material": "Cotton / Linen blend",
      "Care": "Spot clean only",
      "Personalization": "Custom print or embroidery"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-HOM-0023"
  },
  {
    "id": "edinburgh-campbell-power-loomed-rug-cream",
    "title": "Edinburgh Campbell Power Loomed Rug - Cream",
    "slug": "edinburgh-campbell-power-loomed-rug-cream",
    "description": "Inspired by traditional textile design, the Campell rug features a tapestry of pastel, vertical florals against a soft cream backdrop. \nPart of the Rifle Paper Co. x Loloi collaboration. Rugs in the E",
    "longDescription": "Inspired by traditional textile design, the Campell rug features a tapestry of pastel, vertical florals against a soft cream backdrop. \nPart of the Rifle Paper Co. x Loloi collaboration. Rugs in the Edinburgh Collection feature a natural jute base, power-loomed in Turkey of jute and polyester. The layout and scale of our rugs is adjusted to accommodate each available size, and may be different than what is pictured here. Images of each size are available by hovering over the desired size on our desktop site.",
    "price": 59,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG259-01.jpg?v=1776350121",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG259-05.jpg?v=1776350133",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG259-03.jpg?v=1776350133",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG259-04.jpg?v=1776350133",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG259-02.jpg?v=1776350133"
    ],
    "category": "Custom Home Decor",
    "categorySlug": "home-decor",
    "tags": [
      "5/4 Loloi",
      "DropShip",
      "Unmapped Rugs"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "edinburgh-campbell-power-loomed-rug-cream-v1",
        "title": "Cream / 2'.0\" x 5'.0\"",
        "price": 59,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-cream-v2",
        "title": "Cream / 2'.3\" x 3'.9\"",
        "price": 89,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-cream-v3",
        "title": "Cream / 2'.6\" x 7'.6\"",
        "price": 149,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-cream-v4",
        "title": "Cream / 2'.6\" x 9'.6\"",
        "price": 169,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-cream-v5",
        "title": "Cream / 2'.6\" x 12'.0\"",
        "price": 219,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-cream-v6",
        "title": "Cream / 3'.6\" x 5'.6\"",
        "price": 149,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-cream-v7",
        "title": "Cream / 5'.0\" x 7'.6\"",
        "price": 269,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-cream-v8",
        "title": "Cream / 7'.6\" x 9'.6\"",
        "price": 519,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-cream-v9",
        "title": "Cream / 8'.6\" x 11'.6\"",
        "price": 739,
        "available": true
      },
      {
        "id": "edinburgh-campbell-power-loomed-rug-cream-v10",
        "title": "Cream / 10'.0\" x 14'.0\"",
        "price": 1039,
        "available": true
      }
    ],
    "materials": [
      "Cotton",
      "Linen blend"
    ],
    "specs": {
      "Material": "Cotton / Linen blend",
      "Care": "Spot clean only",
      "Personalization": "Custom print or embroidery"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-HOM-0024"
  },
  {
    "id": "lisette-wool-hooked-rug-ivory-natural",
    "title": "Lisette Wool Hooked Rug - Ivory & Natural",
    "slug": "lisette-wool-hooked-rug-ivory-natural",
    "description": "The Lisette rug features tonal, block-printed botanicals, framed with a wavy vine border and finished with a scalloped edge. In a soft ivory hue with warm, neutral accents, this 100% wool rug adds sub",
    "longDescription": "The Lisette rug features tonal, block-printed botanicals, framed with a wavy vine border and finished with a scalloped edge. In a soft ivory hue with warm, neutral accents, this 100% wool rug adds subtle interest to any living space. \nPart of the Rifle Paper Co. x Loloi collaboration. Lisette rugs are hand-tufted of wool in India and GoodWeave-certified, ensuring a commitment to ethical production and the support of weavers’ communities. The layout and scale of our rugs is adjusted to accommodate each available size, and may be different than what is pictured here. Images of each size are available by hovering over the desired size on our desktop site.",
    "price": 109,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG267-01.jpg?v=1776353971",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG267-05.jpg?v=1776353980",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG267-04.jpg?v=1776353980",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG267-03.jpg?v=1776353980"
    ],
    "category": "Custom Home Decor",
    "categorySlug": "home-decor",
    "tags": [
      "5/4 Loloi",
      "DropShip",
      "Unmapped Rugs"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "lisette-wool-hooked-rug-ivory-natural-v1",
        "title": "Ivory & Natural / 2'.3\" x 3'.9\"",
        "price": 109,
        "available": true
      },
      {
        "id": "lisette-wool-hooked-rug-ivory-natural-v2",
        "title": "Ivory & Natural / 2'.6\" x 7'.6\"",
        "price": 229,
        "available": true
      },
      {
        "id": "lisette-wool-hooked-rug-ivory-natural-v3",
        "title": "Ivory & Natural / 3'.6\" x 5'.6\"",
        "price": 229,
        "available": true
      },
      {
        "id": "lisette-wool-hooked-rug-ivory-natural-v4",
        "title": "Ivory & Natural / 5'.0\" x 7'.6\"",
        "price": 439,
        "available": true
      },
      {
        "id": "lisette-wool-hooked-rug-ivory-natural-v5",
        "title": "Ivory & Natural / 7'.9\" x 9'.9\"",
        "price": 879,
        "available": true
      },
      {
        "id": "lisette-wool-hooked-rug-ivory-natural-v6",
        "title": "Ivory & Natural / 8'.6\" x 11'.6\"",
        "price": 1149,
        "available": true
      },
      {
        "id": "lisette-wool-hooked-rug-ivory-natural-v7",
        "title": "Ivory & Natural / 9'.3\" x 13'.0\"",
        "price": 1409,
        "available": true
      }
    ],
    "materials": [
      "Cotton",
      "Linen blend"
    ],
    "specs": {
      "Material": "Cotton / Linen blend",
      "Care": "Spot clean only",
      "Personalization": "Custom print or embroidery"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-HOM-0025"
  },
  {
    "id": "burgundy-blossom-embroidered-pillow-burgundy",
    "title": "Burgundy Blossom Embroidered Pillow - Burgundy",
    "slug": "burgundy-blossom-embroidered-pillow-burgundy",
    "description": "On this embroidered throw pillow, tulips, sunflowers, daisies, and greenery are layered against a rich burgundy background. Part of the Rifle Paper Co. x Loloi collaboration.",
    "longDescription": "On this embroidered throw pillow, tulips, sunflowers, daisies, and greenery are layered against a rich burgundy background. Part of the Rifle Paper Co. x Loloi collaboration.",
    "price": 128,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL239-01.jpg?v=1776348357",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL239-04.jpg?v=1776348366",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL239-03.jpg?v=1776348366",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL239-02.jpg?v=1776348366"
    ],
    "category": "Custom Home Decor",
    "categorySlug": "home-decor",
    "tags": [
      "5/4 Loloi",
      "Decor",
      "DropShip"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "burgundy-blossom-embroidered-pillow-burgundy-v1",
        "title": "Burgundy / No Insert",
        "price": 128,
        "available": true
      },
      {
        "id": "burgundy-blossom-embroidered-pillow-burgundy-v2",
        "title": "Burgundy / Polyester Filled Insert",
        "price": 142,
        "available": true
      },
      {
        "id": "burgundy-blossom-embroidered-pillow-burgundy-v3",
        "title": "Burgundy / Down Filled Insert",
        "price": 152,
        "available": true
      }
    ],
    "materials": [
      "Cotton",
      "Linen blend"
    ],
    "specs": {
      "Material": "Cotton / Linen blend",
      "Care": "Spot clean only",
      "Personalization": "Custom print or embroidery"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-HOM-0026"
  },
  {
    "id": "thistle-wool-hooked-rug-neutral",
    "title": "Thistle Wool Hooked Rug - Neutral",
    "slug": "thistle-wool-hooked-rug-neutral",
    "description": "Vertical stripes and illustrated florals come together in the Thistle rug, a scalloped-edge style inspired by vintage wallpaper. A soft, neutral color palette balances decadent, hand-carved details, a",
    "longDescription": "Vertical stripes and illustrated florals come together in the Thistle rug, a scalloped-edge style inspired by vintage wallpaper. A soft, neutral color palette balances decadent, hand-carved details, adding depth to any space. \nPart of the Rifle Paper Co. x Loloi collaboration. Thistle rugs are hand-tufted of wool in India and GoodWeave-certified, ensuring a commitment to ethical production and the support of weavers’ communities. The layout and scale of our rugs is adjusted to accommodate each available size, and may be different than what is pictured here. Images of each size are available by hovering over the desired size on our desktop site.",
    "price": 110,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG280-01.jpg?v=1776364696",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG280-03.jpg?v=1776364703",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG280-04.jpg?v=1776364703",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG280-02.jpg?v=1776364703"
    ],
    "category": "Custom Home Decor",
    "categorySlug": "home-decor",
    "tags": [
      "5/4 Loloi",
      "DropShip"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "thistle-wool-hooked-rug-neutral-v1",
        "title": "Neutral / 2'.3\" x 3'.9\"",
        "price": 110,
        "available": true
      },
      {
        "id": "thistle-wool-hooked-rug-neutral-v2",
        "title": "Neutral / 3'.6\" x 5'.6\"",
        "price": 260,
        "available": true
      },
      {
        "id": "thistle-wool-hooked-rug-neutral-v3",
        "title": "Neutral / 5'.0\" x 7'.6\"",
        "price": 440,
        "available": true
      },
      {
        "id": "thistle-wool-hooked-rug-neutral-v4",
        "title": "Neutral / 7'.9\" x 9'.9\"",
        "price": 900,
        "available": true
      },
      {
        "id": "thistle-wool-hooked-rug-neutral-v5",
        "title": "Neutral / 8'.6\" x 11'.6\"",
        "price": 1310,
        "available": true
      },
      {
        "id": "thistle-wool-hooked-rug-neutral-v6",
        "title": "Neutral / 9'.3\" x 13'.0\"",
        "price": 1690,
        "available": true
      }
    ],
    "materials": [
      "Cotton",
      "Linen blend"
    ],
    "specs": {
      "Material": "Cotton / Linen blend",
      "Care": "Spot clean only",
      "Personalization": "Custom print or embroidery"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-HOM-0027"
  },
  {
    "id": "aster-border-embroidered-pillow-ivory",
    "title": "Aster Border Embroidered Pillow - Ivory",
    "slug": "aster-border-embroidered-pillow-ivory",
    "description": "Delicate borders and embroidered blooms frame the edges of this charming ivory throw pillow. Part of the Rifle Paper Co. x Loloi collaboration.",
    "longDescription": "Delicate borders and embroidered blooms frame the edges of this charming ivory throw pillow. Part of the Rifle Paper Co. x Loloi collaboration.",
    "price": 85,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL238-01.jpg?v=1776348284",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL238-03.jpg?v=1776348289",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL238-02.jpg?v=1776348289"
    ],
    "category": "Custom Home Decor",
    "categorySlug": "home-decor",
    "tags": [
      "5/4 Loloi",
      "Decor",
      "DropShip"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "aster-border-embroidered-pillow-ivory-v1",
        "title": "Ivory / No Insert",
        "price": 85,
        "available": true
      },
      {
        "id": "aster-border-embroidered-pillow-ivory-v2",
        "title": "Ivory / Polyester Filled Insert",
        "price": 99,
        "available": true
      },
      {
        "id": "aster-border-embroidered-pillow-ivory-v3",
        "title": "Ivory / Down Filled Insert",
        "price": 109,
        "available": true
      }
    ],
    "materials": [
      "Cotton",
      "Linen blend"
    ],
    "specs": {
      "Material": "Cotton / Linen blend",
      "Care": "Spot clean only",
      "Personalization": "Custom print or embroidery"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-HOM-0028"
  },
  {
    "id": "lily-of-the-valley-embroidered-pillow-light-green",
    "title": "Lily of the Valley Embroidered Pillow - Light Green",
    "slug": "lily-of-the-valley-embroidered-pillow-light-green",
    "description": "Delicate sprigs of lily of the valley decorate this embroidered throw pillow, finished with a sweet scalloped edge. Part of the Rifle Paper Co. ⨯ Loloi collection.",
    "longDescription": "Delicate sprigs of lily of the valley decorate this embroidered throw pillow, finished with a sweet scalloped edge. Part of the Rifle Paper Co. ⨯ Loloi collection.",
    "price": 128,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL246-01.jpg?v=1776348319",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL246-03.jpg?v=1776348326",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL246-04.jpg?v=1776348326",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/PIL246-02.jpg?v=1776348326"
    ],
    "category": "Custom Home Decor",
    "categorySlug": "home-decor",
    "tags": [
      "5/4 Loloi",
      "Decor",
      "DropShip"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "lily-of-the-valley-embroidered-pillow-light-green-v1",
        "title": "Light Green / No Insert",
        "price": 128,
        "available": true
      },
      {
        "id": "lily-of-the-valley-embroidered-pillow-light-green-v2",
        "title": "Light Green / Polyester Filled Insert",
        "price": 142,
        "available": true
      },
      {
        "id": "lily-of-the-valley-embroidered-pillow-light-green-v3",
        "title": "Light Green / Down Filled Insert",
        "price": 152,
        "available": true
      }
    ],
    "materials": [
      "Cotton",
      "Linen blend"
    ],
    "specs": {
      "Material": "Cotton / Linen blend",
      "Care": "Spot clean only",
      "Personalization": "Custom print or embroidery"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-HOM-0029"
  },
  {
    "id": "orchard-helena-washable-rug-beige",
    "title": "Orchard Helena Washable Rug - Beige",
    "slug": "orchard-helena-washable-rug-beige",
    "description": "Helena’s folksy florals and cottage-inspired illustrations bloom throughout this gridded design. This machine-washable area rug features a quilted texture and stitched effect. Soft and easy to clean, ",
    "longDescription": "Helena’s folksy florals and cottage-inspired illustrations bloom throughout this gridded design. This machine-washable area rug features a quilted texture and stitched effect. Soft and easy to clean, \nit's pet and kid-friendly, perfect for high-traffic areas such as living rooms, bedrooms, dining rooms, and entryways, or functions as a kitchen or hallway runner. \nPart of the Rifle Paper Co. x Loloi collaboration. Orchard rugs can be machine-washed and either hung or laid out to dry. For more information on care instructions, visit our FAQs here. This collection is imported and power-loomed of polyester. The layout and scale of our rugs is adjusted to accommodate each available size, and may be different than what is pictured here. Images of each size are available by hovering over the desired size on our desktop site.",
    "price": 49,
    "images": [
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG273-01.jpg?v=1776363016",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG273-05.jpg?v=1776363025",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG273-03.jpg?v=1776363025",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/ORCDORH-03BEML_26_1.jpg?v=1780946501",
      "https://cdn.shopify.com/s/files/1/0630/7148/6146/files/RUG273-04.jpg?v=1776363025"
    ],
    "category": "Custom Home Decor",
    "categorySlug": "home-decor",
    "tags": [
      "5/4 Loloi",
      "DropShip",
      "Helena",
      "Helena Room",
      "Unmapped Rugs",
      "Washable Rugs"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "orchard-helena-washable-rug-beige-v1",
        "title": "Beige / 2'.0\" x 5'.0\"",
        "price": 49,
        "available": true
      },
      {
        "id": "orchard-helena-washable-rug-beige-v2",
        "title": "Beige / 2'.3\" x 3'.9\"",
        "price": 49,
        "available": true
      },
      {
        "id": "orchard-helena-washable-rug-beige-v3",
        "title": "Beige / 2'.6\" x 11'.6\"",
        "price": 159,
        "available": true
      },
      {
        "id": "orchard-helena-washable-rug-beige-v4",
        "title": "Beige / 2'.6\" x 7'.6\"",
        "price": 109,
        "available": true
      },
      {
        "id": "orchard-helena-washable-rug-beige-v5",
        "title": "Beige / 2'.6\" x 9'.6\"",
        "price": 139,
        "available": true
      },
      {
        "id": "orchard-helena-washable-rug-beige-v6",
        "title": "Beige / 3'.6\" x 5'.6\"",
        "price": 109,
        "available": true
      },
      {
        "id": "orchard-helena-washable-rug-beige-v7",
        "title": "Beige / 5'.0\" x 7'.6\"",
        "price": 209,
        "available": true
      },
      {
        "id": "orchard-helena-washable-rug-beige-v8",
        "title": "Beige / 7'.6\" x 9'.6\"",
        "price": 379,
        "available": true
      },
      {
        "id": "orchard-helena-washable-rug-beige-v9",
        "title": "Beige / 8'.3\" x 11'.6\"",
        "price": 539,
        "available": true
      }
    ],
    "materials": [
      "Cotton",
      "Linen blend"
    ],
    "specs": {
      "Material": "Cotton / Linen blend",
      "Care": "Spot clean only",
      "Personalization": "Custom print or embroidery"
    },
    "shippingInfo": "Ships in 3-5 business days. Free shipping on orders over $75.",
    "returnsInfo": "7-day return window from delivery date.",
    "reviews": [],
    "sku": "KEE-HOM-0030"
  },
];
