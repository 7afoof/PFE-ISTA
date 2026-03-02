export const sellers = [
  { 
    id: 's1', 
    name: "Atlas Cooperative", 
    location: "Taroudant, Morocco", 
    description: "Women-led cooperative specializing in high-quality Argan oil and honey", 
    banner: "/banners/atlas-banner.jpg", 
    logo: "/logos/atlas-logo.jpg", 
    rating: 4.8, 
    reviews: 120, 
    productIds: [1, 2, 11],
    comment: { 
      user: "Sara", 
      text: "Finally, a platform where I can find real, pure Argan oil. The packaging was beautiful and delivery to Casablanca was super fast. The quality exceeded my expectations and I feel confident using it daily for my skin and hair.", 
      ratingComment: 5
    },
    subscription: {
      type: "Starter",
      startDate: "2025-01-01",
      endDate: "2025-02-01"
    }
  },

  { 
    id: 's2', 
    name: "Taliouine Spices", 
    location: "Taliouine, Morocco", 
    description: "Premium saffron and spices producer", 
    banner: "/banners/taliouine-banner.jpg", 
    logo: "/logos/taliouine-logo.jpg", 
    rating: 4.7, 
    reviews: 90, 
    productIds: [3, 5, 10, 15],
    comment: { 
      user: "Leila", 
      text: "The saffron quality is unmatched! I used it in several dishes and the aroma and color were amazing. It made cooking at home feel like a gourmet experience.", 
      ratingComment: 5
    },
    subscription: {
      type: "Pro",
      startDate: "2025-01-05",
      endDate: "2025-02-05"
    }
  },

  { 
    id: 's3', 
    name: "Moroccan Olive Farm", 
    location: "Marrakech, Morocco", 
    description: "Extra virgin olive oil & spices", 
    banner: "/banners/olive-banner.jpg", 
    logo: "/logos/olive-logo.jpg", 
    rating: 4.6, 
    reviews: 75, 
    productIds: [4, 7, 13],
    comment: { 
      user: "Fatima", 
      text: "Olive oil tastes amazing, very fresh. I love that it's naturally produced with care, and it really enhances the flavor of salads and bread. Delivery was quick and well-packaged.", 
      ratingComment: 5
    },
    subscription: {
      type: "Premium",
      startDate: "2025-01-10",
      endDate: "2025-02-10"
    }
  },

  { 
    id: 's4', 
    name: "Nature Health", 
    location: "Casablanca, Morocco", 
    description: "Natural supplements and skincare products", 
    banner: "/banners/nature-banner.jpg", 
    logo: "/logos/nature-logo.jpg", 
    rating: 4.9, 
    reviews: 60, 
    productIds: [6, 9, 14],
    comment: { 
      user: "Youssef", 
      text: "Supplements really improved my health! I noticed better energy levels and overall wellbeing within a few weeks. I appreciate that everything is natural and high-quality.", 
      ratingComment: 5
    },
    subscription: {
      type: "Pro",
      startDate: "2025-01-03",
      endDate: "2025-02-03"
    }
  },

  { 
    id: 5, 
    name: "Atlas Nuts", 
    location: "Agadir, Morocco", 
    description: "Organic nuts and teas", 
    banner: "/banners/nuts-banner.jpg", 
    logo: "/logos/nuts-logo.jpg", 
    rating: 4.5, 
    reviews: 40, 
    productIds: [8, 12],
    comment: { 
      user: "Imane", 
      text: "Nuts are fresh and very tasty! I love having them as snacks or adding them to my breakfast. Packaging was secure and delivery was on time. Highly recommend!", 
      ratingComment: 4
    },
    subscription: {
      type: "Starter",
      startDate: "2025-01-08",
      endDate: "2025-02-08"
    }
  },
];
