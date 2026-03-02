// src/content.js
// Full translations for all requested files:
// About, AddProducts, Dashboard, DashboardUser, Home, HowItWorks, Login, Marketplace,
// ModifyProduct, OrderDetails, OrderInfo, Orders, Pricing, ProductItem, Products,
// Register, RegisterSeller, RelatedProducts, Store, Footer, Navbar

const content = {
  en: {
    // ================== NAVBAR ==================
    nav: {
      market: "Marketplace",
      how: "How It Works",
      about: "About Us",
      become: "Become a Seller",
      login: "Login",
      logout: "Logout",
      search: "Search products...",
      dashboardSeller: "Seller dashboard",
      dashboardUser: "Orders",
    },

    hero: {
      title1: "Connecting You To ",
      title2: "Natural Products",
      subtitle:
        "Discover the finest natural treasures from small local cooperatives. We bridge the gap between rural artisans and your home.",
      shopBtn: "Shop Now",
      joinBtn: "Join as a Seller",
    },
    features: {
      title: "Why Choose GreenHouse?",
      subtitle:
        "Supporting local communities while delivering premium quality to your door.",
      f1_title: "Verified Authenticity",
      f1_text:
        "Every product is sourced directly from certified Moroccan cooperatives.",
      f2_title: "Support Locals",
      f2_text:
        "Your purchase directly empowers small producers and rural families.",
      f3_title: "Nationwide Delivery",
      f3_text:
        "We partner with top logistics companies to ensure fast, safe shipping.",
    },

    // ================== FOOTER ==================
    footer: {
      desc: "Empowering Moroccan cooperatives and bringing nature's best to your doorstep. Authentic, organic, and locally sourced.",
      quick_links: "Quick Links",
      shop: "Shop Products",
      how: "How It Works",
      story: "Our Story",
      pricing: "Seller Pricing",
      support: "Support",
      contact: "Contact Us",
      faq: "FAQ",
      join: "Join as a Cooperative",
      shipping: "Shipping Policy",
      contact_title: "Contact",
      rights: "GreenHouse Morocco. All rights reserved.",
    },

    // ================== COMMON ==================
    common: {
      app_name: "GreenHouse",
      home: "Home",
      marketplace: "Marketplace",
      about: "About",
      how_it_works: "How it works",
      pricing: "Pricing",
      dashboard: "Dashboard",
      dashboard_user: "My dashboard",
      orders: "Orders",
      products: "Products",
      store: "Store",

      search: "Search",
      loading: "Loading...",
      save: "Save",
      cancel: "Cancel",
      edit: "Edit",
      delete: "Delete",
      update: "Update",
      create: "Create",
      back: "Back",
      view: "View",
      details: "Details",
      actions: "Actions",

      status: "Status",
      total: "Total",
      price: "Price",
      quantity: "Quantity",
      date: "Date",

      required_msg: "Please fill in all fields.",
      error_msg: "Something went wrong. Please try again.",
      invalid_credentials: "Invalid credentials",
      success_msg: "Done successfully ✅",

      yes: "Yes",
      no: "No",
      confirm: "Confirm",
      close: "Close",
    },

    // ================== HOME ==================
    home: {
      cats_title: "Curated Categories",
      cats_sub: "Explore the richness of Moroccan soil.",
      view_all: "View All",
      comm_title: "Community Voices",
      ready_title: "Ready to Taste the Difference?",
      ready_sub:
        "Join thousands of happy customers supporting Moroccan local agriculture.",
      ready_shop: "Start Shopping",
      ready_partner: "Become a Partner",
    },

    // ================== HOW IT WORKS ==================
    howItWorks: {
      title: "How GreenHouse Works",
      subtitle: "Simple, transparent, and efficient for everyone.",
      customers_title: "For Customers",
      c1_title: "1. Browse Local Goods",
      c1_text:
        "Explore categories from Argan to Zellig. Filter by region or product type to find exactly what you need.",
      c2_title: "2. Order Securely",
      c2_text:
        "Add items from multiple cooperatives to your cart. Pay securely via card or Cash on Delivery.",
      c3_title: "3. Fast Delivery",
      c3_text:
        "We collect your products and ship them directly to your doorstep anywhere in Morocco.",
      sellers_title: "For Cooperatives & Sellers",
      s1_title: "1. Create Store",
      s1_text:
        "Register your cooperative and get a personalized store page in minutes.",
      s2_title: "2. We Manage Content",
      s2_text:
        "We help you upload professional photos and descriptions optimized for sales.",
      s3_title: "3. Marketing Included",
      s3_text:
        "We run ads on Facebook & Instagram to bring customers to your products.",
      s4_title: "4. Hassle-Free Shipping",
      s4_text:
        "Our logistics partners pick up the package. You just focus on packing.",
    },

    // ================== ABOUT ==================
    about: {
      title: "About GreenHouse",
      subtitle:
        "We are more than just a marketplace. We are a movement to preserve Moroccan heritage and empower rural communities.",
      mission_title: "Our Mission",
      mission_text1:
        "Founded in 2025, GreenHouse aims to digitize the traditional Moroccan Souk. We realized that many small cooperatives produce world-class products—pure Argan oil, organic saffron, handmade soaps—but lack the digital tools to reach a wider audience.",
      mission_text2:
        "Our platform takes the burden of technology, marketing, and logistics off their shoulders. This allows artisans to focus on what they do best: creating high-quality, natural products.",
      values_title: "Core Values",
      v1: "Transparency & Fair Trade",
      v2: "Sustainability & Eco-friendliness",
      v3: "Celebrating Moroccan Terroir",
    },

    // ================== PRICING ==================
    pricing: {
      title: "Simple, Transparent Pricing",
      subtitle: "Choose the plan that fits your cooperative's size.",
      mad_month: "MAD/month",
      limit: "Limit: {count} Products",
      choose: "Choose",
      commission: "+ Commission fees apply on successful sales",
      plans: {
        starter: "Starter",
        pro: "Pro",
        premium: "Premium",
        starter_features: [
          "Basic Store Page",
          "Standard Support",
          "Sales Dashboard",
          // "5% Commission per sale",
        ],
        pro_features: [
          "Enhanced Store Page",
          "Priority Support",
          "Advanced Analytics",
          "Shared Social Media Mentions",
          "10% Commission per sale",
        ],
        premium_features: [
          "Premium Store Design",
          "Dedicated Account Manager",
          "Full Marketing Suite (Ads included)",
          "Professional Photography",
          "15% Commission per sale",
        ],
      },
    },

    // ================== MARKETPLACE ==================
    marketplace: {
      title: "Marketplace",
      search_placeholder: "Search products or sellers...",
      found: "Found",
      results: "results for",
      no_results: "No products found",
      no_results_desc: "We couldn't find any products matching your search.",
      clear: "Clear Search",
      add: "Add",
      visit_store: "Visit Seller Store",
      categories: {
        all: "All",
        health: "Health",
        spices: "Spices",
        food: "Food",
        drank: "Drank",
        supplements: "Supplements",
      },
    },

    // ================== PRODUCTS (PAGE) ==================
    products: {
      hero: {
        title: "Manage Products",
        subtitle: "Search, update, and organize your store inventory.",
      },

      header: {
        backToDashboard: "Back to Dashboard",
        title: "Manage Inventory",
        itemsLabel: "Items",
        addNew: "Add New Product",
      },

      toolbar: {
        searchPlaceholder: "Search your products...",
        filters: "Filters",
      },

      table: {
        product: "Product",
        category: "Category",
        price: "Price",
        rating: "Rating",
        actions: "Actions",
        currency: "MAD",

        idPrefix: "ID:",
        editTitle: "Edit Product",
        deleteTitle: "Delete Product",
      },

      deleteConfirm:
        "Are you sure you want to delete this product? This action cannot be undone.",
      deleteOk: "The product has been successfully deleted ✅",
      deleteErr: "A problem occurred, so the product was deleted ❌",

      empty: {
        title: "No Products Found",
        notFoundWithSearchPrefix: `We couldn't find any products matching "`,
        notFoundWithSearchSuffix: `" in your inventory.`,
        storeEmpty:
          "Your store is currently empty. Start adding authentic products to reach customers.",
        clearSearch: "Clear Search",
      },

      footer: {
        monitored: "Products are monitored for quality compliance",
      },
    },

    // ================== PRODUCT ITEM (CARD) ==================
    productItem: {
      hero: {
        title: "Product Details",
        subtitle: "Discover authentic Moroccan products with full details.",
      },

      breadcrumb: {
        home: "Home",
        marketplace: "Marketplace",
      },

      nav: {
        backToMarket: "Back to Market",
      },

      badges: {
        verifiedAuthentic: "Verified Authentic Product",
      },

      sections: {
        description: "Description",
      },

      actions: {
        addToCart: "Add to Cart",
        addingToCart: "Adding to Cart...",
      },

      trust: {
        fastDeliveryTitle: "Fast Delivery",
        fastDeliveryDesc: "2-3 business days across Morocco",
        authenticTitle: "100% Authentic",
        authenticDesc: "Directly from certified cooperatives",
      },

      currency: "MAD",
    },

    // ================== RELATED PRODUCTS ==================
    relatedProducts: {
      title: "Related products",
      subtitle: "You may also like these items.",
    },

    // ================== STORE ==================
    store: {
      reviews: "reviews",
      share: "Share",
      contact: "Contact",
      about: "About the Cooperative",
      products: "Products",
      sort_by: "Sort by:",
      sort_opts: {
        rec: "Recommended",
        rated: "Top Rated",
        low: "Price: Low to High",
        high: "Price: High to Low",
      },
      top_rated: "Top Rated",
      add_cart: "Add to Cart",
    },

    // ================== DASHBOARD (SELLER/ADMIN) ==================
    dashboard: {
      products: "Products",
      title: "Seller Dashboard",
      welcome: "Welcome back",
      add_product: "Add New Product",
      total_earnings: "Total Earnings",
      month: "This Month",
      orders_pending: "Orders Pending",
      store_visits: "Store Visits",
      active_plan: "Active until",
      recent_orders: "Recent Orders",
      view_all: "View All",
      table: {
        id: "Order ID",
        customer: "Customer",
        date: "Date",
        total: "Total",
        status: "Status",
        action: "Action",
        details: "	Details",
      },
    },

    contact: {
      title: "Contact & Support",
      subtitle: "We're here to help you.",
      get_in_touch: "Get in Touch",
      name: "Name",
      email: "Email",
      message: "Message",
      send: "Send Message",
      faq_title: "Frequently Asked Questions",
      faqs: [
        {
          q: "How do I start selling on GreenHouse?",
          a: "Simply click on 'Become a Seller', fill out the registration form with your cooperative's details, and choose a subscription plan. Our team will verify your account within 48 hours.",
        },
        {
          q: "How does shipping work?",
          a: "We partner with national delivery services (Amana, local couriers). When you get an order, you pack it, and the courier picks it up from your location.",
        },
        {
          q: "When do I get paid?",
          a: "Payments are processed weekly. We transfer your earnings directly to your bank account after deducting the commission and subscription fees.",
        },
        {
          q: "Are the products really organic?",
          a: "Yes. We verify all our cooperative partners to ensure they adhere to natural and sustainable production methods.",
        },
      ],
    },

    sellerLanding: {
      badge: "For Moroccan Cooperatives",
      title_start: "Grow Your Cooperative",
      title_end: "Online",
      subtitle:
        "We provide the technology, marketing, and logistics. You provide the authentic Moroccan products.",
      email_placeholder: "Enter your email address",
      btn_start: "Get Started",
      no_card: "No credit card required for demo.",
      weekly_sales: "Weekly Sales",
      why_title: "Why Join GreenHouse?",
      b1_title: "Your Own Online Store",
      b1_desc: "A professional mini-site dedicated to your brand and story.",
      b2_title: "Access to Customers",
      b2_desc:
        "Reach thousands of buyers across Morocco without leaving your farm.",
      b3_title: "Marketing Done For You",
      b3_desc:
        "We run ads on Facebook and Instagram to drive sales to your products.",
      b4_title: "Easy Management",
      b4_desc: "Track orders, inventory, and earnings from a simple dashboard.",
      pricing_title: "Simple Pricing Plans",
      pricing_sub: "Starting from just 99 MAD/month.",
      view_plans: "View All Plans",
    },

    // ================== DASHBOARD USER (CUSTOMER) ==================
    dashboardUser: {
      hero: {
        title: "My Dashboard",
        subtitle: "Manage your profile and orders.",
      },

      header: {
        title: "Purchase History",
        subtitle: "Tracking your authentic Moroccan treasures.",
        browseMarketplace: "Browse Marketplace",
      },

      empty: {
        title: "No purchases yet",
        description:
          "Your journey to authentic bio-products from Moroccan cooperatives starts here.",
        backToMarketplace: "Back to Marketplace",
      },

      card: {
        qty: "Qty",
        by: "by",
        itemTotal: "Item Total",
        currency: "MAD",
        orderPrefix: "#ORD-",
      },
    },

    // ================== ORDERS (PAGE) ==================
    orders: {
      hero: {
        title: "Shopping Cart",
        subtitle: "Review your items and proceed to checkout.",
      },

      empty: {
        title: "Your cart is empty",
        description:
          "Looks like you haven't added anything to your cart yet. Discover our authentic Moroccan products.",
        startShopping: "Start Shopping",
      },

      cart: {
        title: "Shopping Cart",
        itemsLabel: "items",
        continueShopping: "Continue Shopping",

        removeItemTitle: "Remove item",

        currency: "MAD",
      },

      summary: {
        title: "Order Summary",
        subtotal: "Subtotal",
        total: "Total",
        checkout: "Checkout",
        secureCheckout: "Secure Checkout",
      },
    },

    // ================== ORDER DETAILS (PAGE) ==================
    orderDetails: {
      hero: {
        title: "Order Details",
        subtitle: "Track and manage this order in one place.",
      },

      notFound: {
        title: "Order not found",
        backToDashboard: "Back to Dashboard",
      },

      header: {
        back: "Back to Dashboard",
        title: "Order Details",
        downloadInvoice: "Download Invoice",
      },

      summary: {
        identification: "Identification",
        orderId: "Order ID",

        recipient: "Recipient",
        fullName: "Full Name",
        verifiedCustomer: "Verified Customer",

        customer: "Customer",
        phoneNumber: "Phone Number",
        notProvided: "Not provided",

        delivery: "Delivery",
        address: "Address",
        defaultAddress: "Casablanca, Morocco",

        temporal: "Temporal",
        orderDate: "Order Date",

        totalAmount: "Total Amount",
        currency: "MAD",
        orderPrefix: "#ORD-",
      },

      items: {
        title: "Order Items",
        itemsCountSuffix: "Items",

        table: {
          product: "Product",
          name: "Name",
          unitPrice: "Unit Price",
          subtotal: "Subtotal",
        },

        premiumProduct: "Premium Product",
      },

      status: {
        title: "Status Timeline",
        verified: "Verified",

        steps: {
          pending: "Pending",
          delivered: "Delivered",
          shipped: "Shipped",
        },

        updateBtn: "Update Order Status",
        encrypted: "Encrypted Transaction",

        updateFail: "Failed to update the order status ❌",
      },
    },

    // ================== ORDER INFO (COMPONENT) ==================
    orderInfo: {
      hero: {
        checkoutTitle: "Checkout",
        checkoutSubtitle: "Complete your order securely and quickly.",
        successTitle: "Order Confirmed!",
        successSubtitle: "Your order has been placed successfully.",
      },

      nav: {
        backToCart: "Back to Cart",
      },

      shippingCard: {
        title: "Shipping Details",
        secureEncryption: "Secure encryption",
      },

      form: {
        firstName: "First Name",
        lastName: "Last Name",
        phoneNumber: "Phone Number",
        deliveryAddress: "Delivery Address",

        firstNamePlaceholder: "Ali",
        lastNamePlaceholder: "Benani",
        phonePlaceholder: "+212 6...",
        addressPlaceholder: "Street, City, Zip Code",
      },

      buttons: {
        processing: "Processing...",
        confirmOrder: "Confirm Order",
      },

      summary: {
        title: "Order Summary",
        itemFallback: "Item",

        subtotal: "Subtotal",
        shipping: "Shipping",
        free: "Free",
        total: "Total",
        currency: "MAD",
      },

      success: {
        thanksLinePrefix: "Thank you,",
        thanksLineSuffix:
          ". Your authentic Moroccan products will be on their way soon.",
        orderTotal: "Order Total",
        redirecting: "Redirecting to dashboard...",
      },
    },

    // ================== ADD PRODUCTS (PAGE/FORM) ==================
    addProducts: {
      hero: {
        title: "Add Product",
        subtitle: "Create a new product and publish it to the marketplace.",
      },

      header: {
        back: "Back to Dashboard",
        pageTitle: "Add Product",
      },

      form: {
        sectionTitle: "Product Information",

        productName: "Product Name",
        selectId: "Select ID: #5678",
        productNamePlaceholder: "Enter product name...",

        category: "Category",
        selectCategory: "Select Category",
        categories: {
          Health: "Health",
          Spices: "Spices",
          Food: "Food",
          Drinks: "Drinks",
          Supplements: "Supplements",
        },

        description: "Product Description",
        descriptionPlaceholder:
          "Pure Moroccan organic harvested from mountain...",

        price: "Price",
        currency: "MAD",

        imageUploadLabel: "Product Image Upload",
        uploadImage: "Upload Image",

        ratingLabel: "Product Rating",

        createProduct: "Create Product",
      },

      preview: {
        title: "Live Product Preview",
        noImage: "No Image",
        defaultName: "Product Name",
        defaultCategory: "Category",
      },

      alerts: {
        allFields: "All fields must be filled correctly.",
        addedOk: "Product added successfully ✅",
        addedErr: "Error adding product ❌",
        reviewNote:
          "Once created, your product will go through a quick review process before appearing in the marketplace.",
      },
    },

    // ================== MODIFY PRODUCT (PAGE/FORM) ==================
    modifyProduct: {
      hero: {
        title: "Modify Product",
        subtitle: "Update your product information quickly and easily.",
      },

      header: {
        back: "Back to Products",
        pageTitle: "Modify Product",
      },

      form: {
        sectionTitle: "Product Information",

        productName: "Product Name",
        selectId: "Select ID: #5678",
        productNamePlaceholder: "Enter product name...",

        category: "Category",
        categories: {
          Health: "Health",
          Spices: "Spices",
          Food: "Food",
          Drinks: "Drinks",
          Supplements: "Supplements",
        },

        description: "Product Description",
        descriptionPlaceholder:
          "Pure Moroccan organic harvested from mountain...",

        price: "Price",
        currency: "MAD",

        imageUploadLabel: "Product Image Upload",
        uploadImage: "Upload Image",

        ratingLabel: "Product Rating",

        submit: "Modify Product",
      },

      preview: {
        title: "Live Product Preview",
        noImage: "No Image",
        defaultName: "Product Name",
        defaultCategory: "Category",
      },

      alerts: {
        invalidFields: "All fields must be filled correctly.",
        modifiedOk: "The product has been modified successfully ✅",
        modifiedErr: "A problem occurred during product modification ❌",
        reviewNote:
          "Once created, your product will go through a quick review process before appearing in the marketplace.",
      },
    },

    // ================== PRODUCTS Category ==================
    productsCategory: {
      title: "You might also like",
      subtitlePrefix: "More authentic items from",
      currency: "MAD",
    },

    // ================== AUTH: LOGIN ==================
    incre: {
      title_login: "Welcome Back",
      email_login: "Email Address",
      pass_word: "Password",
      submit_btn: "Sign In",
      error_msg: "Account not found or incorrect password.",
      forgot_pass: "Forgot Password?",
      no_account: "Don't have an account?",
      register_here: "Register here",
    },

    // ================== AUTH: REGISTER (CUSTOMER) ==================
    register: {
      brand: "GreenHouse",
      home: "Home",

      title_register: "Create your account",
      subtitle_register: "Join GreenHouse and start shopping.",

      full_name: "Full name",
      email_address: "Email Address",
      password: "Password",
      confirm_password: "Confirm password",

      placeholder_name: "John Doe",
      placeholder_email: "example@email.com",

      create_account: "Create account",

      have_account: "Already have an account?",
      login_here: "Login here",

      // Benefits (left side)
      fast_creation: "Fast account creation",
      access_instantly: "Access marketplace instantly",
      secure_simple: "Secure & simple",

      // Extra messages you asked to add
      err_fill: "Please fill in all fields.",
      err_pass: "Passwords do not match.",
      err_email: "Please enter a valid email.",
      error_msg: "Something went wrong. Please try again.",
      success_register: "Account created successfully ✅",
    },

    // ================== AUTH: REGISTER SELLER ==================
    registerSeller: {
      hero: {
        title: "Become a Seller",
        subtitle: "Empower your cooperative by reaching customers nationwide.",
      },

      nav: {
        backToHome: "Back to Home",
      },

      cards: {
        storeInfo: "Store Information",
        sellerAuth: "Seller Authentication",
      },

      fields: {
        storeName: "Store Name",
        phoneNumber: "Phone Number",
        city: "City",
        fullAddress: "Full Address",
        storeDescription: "Store Description",
        visualBranding: "Visual Branding",
        subscriptionPlan: "Subscription Plan",

        accountManagerName: "Account Manager Name",
        emailAddress: "Email Address",
        accountPassword: "Account Password",
      },

      placeholders: {
        storeName: "e.g. Atlas Cooperative",
        phone: "+212 6...",
        city: "e.g. Agadir",
        address: "Street name, District...",
        description:
          "Tell customers about your cooperative's mission and history...",
        managerName: "Full Name",
        email: "you@cooperative.ma",
        password: "Minimum 8 characters",
      },

      upload: {
        uploadLogo: "Upload Store Logo",
        uploadBanner: "Upload Store Banner",
      },

      select: {
        choosePlan: "Choose a plan",
        planSuffix: "Plan",
        perMonth: "MAD/mo",
      },

      actions: {
        createStore: "Create My Store",
      },

      preview: {
        title: "Live Store Preview",
        bannerArea: "Banner Area",
        cooperativeName: "Cooperative Name",
        location: "Location",
        descriptionFallback: "Your store description will appear here...",
        officialCooperative: "Official Cooperative",
        ratingLabel: "Rating",
        productsLabel: "Products",
        planLabel: "Plan",
      },

      sideCards: {
        reachGlobalTitle: "Reach a Global Audience",
        reachGlobalDesc: "GreenHouse manages international shipping.",
        verifiedSecureTitle: "Verified & Secure",
        verifiedSecureDesc: "Every transaction is fully protected.",
      },

      plans: {
        starter: {
          name: "Starter",
          features: [
            "Standard Support",
            "Basic Analytics",
            "Standard Visibility",
          ],
        },
        pro: {
          name: "Pro",
          features: [
            "Priority Support",
            "Advanced Analytics",
            "Featured in Search",
            "Social Media Shoutout",
          ],
        },
        premium: {
          name: "Premium",
          features: [
            "Dedicated Manager",
            "Full Data Access",
            "Top Category Placement",
            "0% Transaction Fee",
          ],
        },
      },

      alerts: {
        addressNotFound: "Address not found",
        allFieldsRequired: "All fields are required",
        createdSuccess: "Seller & User created successfully ✅",
        genericError: "Something went wrong ❌",
      },
    },
  },

  ar: {
    // ================== NAVBAR ==================
    nav: {
      market: "المتجر",
      how: "كيف نعمل",
      about: "من نحن",
      become: "كن بائعاً",
      login: "دخول",
      logout: "خروج",
      search: "ابحث عن المنتجات...",
      dashboardSeller: "لوحة القيادة البائع ",
      dashboardUser: "الطلبات",
    },
    // ================== FOOTER ==================
    footer: {
      desc: "تمكين التعاونيات المغربية وجلب أفضل ما في الطبيعة إلى عتبة داركم. أصيلة، عضوية، ومحلية المصدر.",
      quick_links: "روابط سريعة",
      shop: "تسوق المنتجات",
      how: "كيف نعمل",
      story: "قصتنا",
      pricing: "أسعار البائعين",
      support: "الدعم",
      contact: "اتصل بنا",
      faq: "أسئلة شائعة",
      join: "انضم كتعاونية",
      shipping: "سياسة الشحن",
      contact_title: "اتصل",
      rights: "GreenHouse Morocco. جميع الحقوق محفوظة.",
    },

    // ================== COMMON ==================
    common: {
      app_name: "GreenHouse",
      home: "الرئيسية",
      marketplace: "المتجر",
      about: "من نحن",
      how_it_works: "كيف يعمل",
      pricing: "الأسعار",
      dashboard: "لوحة التحكم",
      dashboard_user: "لوحتي",
      orders: "الطلبات",
      products: "المنتجات",
      store: "المتجر",

      search: "بحث",
      loading: "جاري التحميل...",
      save: "حفظ",
      cancel: "إلغاء",
      edit: "تعديل",
      delete: "حذف",
      update: "تحديث",
      create: "إنشاء",
      back: "رجوع",
      view: "عرض",
      details: "تفاصيل",
      actions: "إجراءات",

      status: "الحالة",
      total: "الإجمالي",
      price: "السعر",
      quantity: "الكمية",
      date: "التاريخ",

      required_msg: "يرجى ملء جميع الحقول.",
      error_msg: "حدث خطأ. حاول مرة أخرى.",
      invalid_credentials: "بيانات الدخول غير صحيحة",
      success_msg: "تم بنجاح ✅",

      yes: "نعم",
      no: "لا",
      confirm: "تأكيد",
      close: "إغلاق",
    },

    // ================== HOME ==================
    home: {
      cats_title: "فئات مختارة",
      cats_sub: "اكتشف ثراء التربة المغربية.",
      view_all: "عرض الكل",
      comm_title: "آراء المجتمع",
      ready_title: "مستعد لتجربة الفرق؟",
      ready_sub:
        "انضم إلى آلاف العملاء السعداء الذين يدعمون الزراعة المحلية المغربية.",
      ready_shop: "ابدأ التسوق",
      ready_partner: "كن شريكاً",
    },
    hero: {
      title1: "منتجات مغربية",
      title2: "طبيعية وأصيلة",
      subtitle:
        "اكتشف أجود الكنوز الطبيعية من التعاونيات المحلية الصغيرة. نحن نبني الجسر بين الحرفيين في القرى وبين منزلك.",
      shopBtn: "تسوق الآن",
      joinBtn: "انضم كبائع",
    },
    features: {
      title: "لماذا تختار GreenHouse؟",
      subtitle: "ندعم المجتمعات المحلية ونقدم لك جودة عالية تصل إلى باب دارك.",
      f1_title: "جودة موثوقة",
      f1_text: "يتم توفير كل منتج مباشرة من تعاونيات مغربية معتمدة.",
      f2_title: "دعم المحلي",
      f2_text: "شراؤك يدعم بشكل مباشر المنتجين الصغار والأسر القروية.",
      f3_title: "توصيل لجميع المدن",
      f3_text: "نحن نتعاون مع أفضل شركات التوصيل لضمان شحن سريع وآمن.",
    },

    // ================== HOW IT WORKS ==================
    howItWorks: {
      title: "كيف تعمل GreenHouse",
      subtitle: "بسيط، شفاف، وفعال للجميع.",
      customers_title: "للزبائن",
      c1_title: "1. تصفح السلع المحلية",
      c1_text:
        "استكشف الفئات من الأركان إلى الزليج. قم بالتصفية حسب المنطقة أو نوع المنتج للعثور على ما تحتاجه بالضبط.",
      c2_title: "2. اطلب بأمان",
      c2_text:
        "أضف عناصر من تعاونيات متعددة إلى عربة التسوق الخاصة بك. ادفع بأمان عبر البطاقة أو الدفع عند الاستلام.",
      c3_title: "3. توصيل سريع",
      c3_text:
        "نحن نجمع منتجاتك ونشحنها مباشرة إلى عتبة دارك في أي مكان في المغرب.",
      sellers_title: "للتعاونيات والبائعين",
      s1_title: "1. أنشئ متجرك",
      s1_text: "سجل تعاونيتك واحصل على صفحة متجر مخصصة في دقائق.",
      s2_title: "2. نحن ندير المحتوى",
      s2_text: "نساعدك في تحميل صور احترافية وأوصاف محسنة للمبيعات.",
      s3_title: "3. التسويق مشمول",
      s3_text: "ندير إعلانات على فيسبوك وإنستغرام لجلب الزبائن لمنتجاتك.",
      s4_title: "4. شحن بدون متاعب",
      s4_text: "شركاؤنا اللوجستيون يستلمون الطرد. أنت تركز فقط على التعبئة.",
    },

    // ================== ABOUT ==================
    about: {
      title: "عن GreenHouse",
      subtitle:
        "نحن أكثر من مجرد سوق. نحن حركة للحفاظ على التراث المغربي وتمكين المجتمعات القروية.",
      mission_title: "مهمتنا",
      mission_text1:
        "تأسست GreenHouse في عام 2025 بهدف رقمنة السوق المغربي التقليدي. أدركنا أن العديد من التعاونيات الصغيرة تنتج منتجات عالمية المستوى - زيت أركان نقي، زعفران عضوي، صابون يدوي - لكنها تفتقر إلى الأدوات الرقمية للوصول إلى جمهور أوسع.",
      mission_text2:
        "تتولى منصتنا عبء التكنولوجيا والتسويق والخدمات اللوجستية عن كاهلهم. وهذا يسمح للحرفيين بالتركيز على ما يفعلونه بشكل أفضل: ابتكار منتجات طبيعية عالية الجودة.",
      values_title: "قيمنا الأساسية",
      v1: "الشفافية والتجارة العادلة",
      v2: "الاستدامة والصداقة للبيئة",
      v3: "الاحتفاء بالخيرات المغربية",
    },

    // ================== PRICING ==================
    pricing: {
      title: "أسعار بسيطة وشفافة",
      subtitle: "اختر الخطة التي تناسب حجم تعاونيتك.",
      mad_month: "درهم/شهر",
      limit: "الحد: {count} منتجات",
      choose: "اختر",
      commission: "+ تطبق عمولة على المبيعات الناجحة",
      plans: {
        starter: "البداية",
        pro: "المحترف",
        premium: "المميز",
        starter_features: [
          "صفحة متجر أساسية",
          "دعم قياسي",
          "لوحة تحكم المبيعات",
        ],
        pro_features: [
          "صفحة متجر محسنة",
          "دعم ذو أولوية",
          "تحليلات متقدمة",
          "إشارات مشتركة في التواصل الاجتماعي",
          "10% عمولة لكل بيعة",
        ],
        premium_features: [
          "تصميم متجر مميز",
          "مدير حساب مخصص",
          "جناح تسويق كامل (شامل الإعلانات)",
          "مساعدة في التصوير الاحترافي",
          "15% عمولة لكل بيعة",
        ],
      },
    },

    sellerLanding: {
      badge: "للتعاونيات المغربية",
      title_start: "نمِّ تعاونيتك",
      title_end: "عبر الإنترنت",
      subtitle:
        "نحن نقدم التكنولوجيا والتسويق والخدمات اللوجستية. أنت تقدم المنتجات المغربية الأصيلة.",
      email_placeholder: "أدخل بريدك الإلكتروني",
      btn_start: "ابدأ الآن",
      no_card: "لا حاجة لبطاقة ائتمان للتجربة.",
      weekly_sales: "مبيعات أسبوعية",
      why_title: "لماذا تنضم إلى GreenHouse؟",
      b1_title: "متجرك الإلكتروني الخاص",
      b1_desc: "موقع مصغر احترافي مخصص لعلامتك التجارية وقصتك.",
      b2_title: "الوصول إلى الزبائن",
      b2_desc: "صل إلى آلاف المشترين في جميع أنحاء المغرب دون مغادرة مزرعتك.",
      b3_title: "التسويق نقوم به نحن",
      b3_desc: "ندير إعلانات على فيسبوك وإنستغرام لزيادة مبيعات منتجاتك.",
      b4_title: "إدارة سهلة",
      b4_desc: "تتبع الطلبات والمخزون والأرباح من لوحة تحكم بسيطة.",
      pricing_title: "خطط أسعار بسيطة",
      pricing_sub: "تبدأ من 99 درهم/شهر فقط.",
      view_plans: "عرض جميع الخطط",
    },

    // ================== MARKETPLACE ==================
    marketplace: {
      title: "المتجر",
      search_placeholder: "ابحث عن منتجات أو بائعين...",
      found: "تم العثور على",
      results: "نتائج لـ",
      no_results: "لم يتم العثور على منتجات",
      no_results_desc: "لم نتمكن من العثور على أي منتجات تطابق بحثك.",
      clear: "مسح البحث",
      add: "إضافة",
      visit_store: "زيارة المتجر",
      categories: {
        all: "الكل",
        health: "الصحة",
        spices: "التوابل",
        food: "الطعام",
        drank: "المشروبات",
        supplements: "المكملات الغذائية",
      },
    },
    // ================== PRODUCTS ==================
    products: {
      hero: {
        title: "إدارة المنتجات",
        subtitle: "ابحث وحدث ونظّم منتجات متجرك بسهولة.",
      },

      header: {
        backToDashboard: "العودة إلى لوحة التحكم",
        title: "إدارة المخزون",
        itemsLabel: "منتج",
        addNew: "إضافة منتج جديد",
      },

      toolbar: {
        searchPlaceholder: "ابحث في منتجاتك...",
        filters: "الفلاتر",
      },

      table: {
        product: "المنتج",
        category: "الفئة",
        price: "السعر",
        rating: "التقييم",
        actions: "الإجراءات",
        currency: "MAD",

        idPrefix: "المعرّف:",
        editTitle: "تعديل المنتج",
        deleteTitle: "حذف المنتج",
      },

      deleteConfirm: "واش متأكد بغيتي تحذف هاد المنتج؟ هاد العملية ما كتترجعش.",
      deleteOk: "تم حذف المنتج بنجاح ✅",
      deleteErr: "وقع مشكل، ما قدرناش نحذف المنتج ❌",

      empty: {
        title: "ما لقيناش منتجات",
        notFoundWithSearchPrefix: `ما لقيناش حتى منتج كيتوافق مع "`,
        notFoundWithSearchSuffix: `" فالمخزون ديالك.`,
        storeEmpty:
          "المتجر ديالك دابا خاوي. بدا زيد منتجات أصيلة باش توصل للزبناء.",
        clearSearch: "مسح البحث",
      },

      footer: {
        monitored: "يتم مراقبة المنتجات لضمان الجودة",
      },
    },

    // ================== PRODUCT ITEM ==================
    productItem: {
      hero: {
        title: "تفاصيل المنتج",
        subtitle: "اكتشف المنتجات المغربية الأصيلة مع جميع التفاصيل.",
      },

      breadcrumb: {
        home: "الرئيسية",
        marketplace: "المتجر",
      },

      nav: {
        backToMarket: "العودة إلى المتجر",
      },

      badges: {
        verifiedAuthentic: "منتج أصلي وموثّق",
      },

      sections: {
        description: "الوصف",
      },

      actions: {
        addToCart: "أضف إلى السلة",
        addingToCart: "جاري الإضافة إلى السلة...",
      },

      trust: {
        fastDeliveryTitle: "توصيل سريع",
        fastDeliveryDesc: "2-3 أيام عمل داخل المغرب",
        authenticTitle: "أصلي 100%",
        authenticDesc: "مباشرة من تعاونيات معتمدة",
      },

      currency: "MAD",
    },

    // ================== RELATED PRODUCTS ==================
    relatedProducts: {
      title: "منتجات مشابهة",
      subtitle: "قد تعجبك هذه المنتجات أيضاً.",
    },

    // ================== STORE ==================
    store: {
      reviews: "تقييمات",
      share: "مشاركة",
      contact: "تواصل",
      about: "عن التعاونية",
      products: "المنتجات",
      sort_by: "ترتيب حسب:",
      sort_opts: {
        rec: "موصى به",
        rated: "الأعلى تقييماً",
        low: "السعر: من الأقل للأعلى",
        high: "السعر: من الأعلى للأقل",
      },
      top_rated: "أعلى تقييم",
      add_cart: "أضف للسلة",
    },

    // ================== DASHBOARD ==================
    dashboard: {
      products: "المنتجات",
      title: "لوحة تحكم البائع",
      welcome: "مرحباً بعودتكم",
      add_product: "أضف منتج جديد",
      total_earnings: "إجمالي الأرباح",
      month: "هذا الشهر",
      orders_pending: "طلبات معلقة",
      store_visits: "زيارات المتجر",
      active_plan: "نشط حتى",
      recent_orders: "أحدث الطلبات",
      view_all: "عرض الكل",
      table: {
        id: "رقم الطلب",
        customer: "الزبون",
        date: "التاريخ",
        total: "المجموع",
        status: "الحالة",
        action: "إجراء",
        details: "التفاصيل",
      },
    },

    contact: {
      title: "الاتصال والدعم",
      subtitle: "نحن هنا لمساعدتكم.",
      get_in_touch: "تواصل معنا",
      name: "الاسم",
      email: "البريد الإلكتروني",
      message: "الرسالة",
      send: "إرسال الرسالة",
      faq_title: "الأسئلة الشائعة",
      faqs: [
        {
          q: "كيف أبدأ البيع على GreenHouse؟",
          a: "ببساطة انقر على 'كن بائعاً'، املأ استمارة التسجيل بتفاصيل تعاونيتك، واختر خطة اشتراك. سيقوم فريقنا بالتحقق من حسابك خلال 48 ساعة.",
        },
        {
          q: "كيف يعمل الشحن؟",
          a: "نحن نتشارك مع خدمات التوصيل الوطنية (أمانة، شركات محلية). عندما تتلقى طلباً، تقوم بتعبئته، ويقوم الساعي باستلامه من موقعك.",
        },
        {
          q: "متى أحصل على مستحقاتي؟",
          a: "تتم معالجة المدفوعات أسبوعياً. نقوم بتحويل أرباحك مباشرة إلى حسابك المصرفي بعد خصم العمولة ورسوم الاشتراك.",
        },
        {
          q: "هل المنتجات عضوية حقاً؟",
          a: "نعم. نحن نتحقق من جميع شركائنا من التعاونيات لضمان التزامهم بطرق الإنتاج الطبيعية والمستدامة.",
        },
      ],
    },

    // ================== DASHBOARD USER ==================
    dashboardUser: {
      hero: {
        title: "لوحتي",
        subtitle: "أدر ملفك الشخصي وطلباتك.",
      },

      header: {
        title: "سجل المشتريات",
        subtitle: "نتتبّع كنوزك المغربية الأصيلة.",
        browseMarketplace: "تصفح المتجر",
      },

      empty: {
        title: "لا توجد مشتريات بعد",
        description:
          "رحلتك نحو المنتجات البيولوجية الأصيلة من التعاونيات المغربية تبدأ من هنا.",
        backToMarketplace: "العودة إلى المتجر",
      },

      card: {
        qty: "الكمية",
        by: "من طرف",
        itemTotal: "إجمالي العنصر",
        currency: "MAD",
        orderPrefix: "#ORD-",
      },
    },

    // ================== ORDERS ==================
    orders: {
      hero: {
        title: "سلة التسوق",
        subtitle: "راجع مشترياتك ثم انتقل للدفع.",
      },

      empty: {
        title: "سلتك فارغة",
        description:
          "يبدو أنك لم تضف أي شيء إلى سلتك بعد. اكتشف منتجاتنا المغربية الأصيلة.",
        startShopping: "ابدأ التسوق",
      },

      cart: {
        title: "سلة التسوق",
        itemsLabel: "منتجات",
        continueShopping: "متابعة التسوق",

        removeItemTitle: "حذف العنصر",

        currency: "MAD",
      },

      summary: {
        title: "ملخص الطلب",
        subtotal: "المجموع الفرعي",
        total: "الإجمالي",
        checkout: "الدفع",
        secureCheckout: "دفع آمن",
      },
    },

    // ================== ORDER DETAILS ==================
    orderDetails: {
      hero: {
        title: "تفاصيل الطلب",
        subtitle: "تتبّع الطلب وإدارته من مكان واحد.",
      },

      notFound: {
        title: "الطلب غير موجود",
        backToDashboard: "العودة إلى لوحة التحكم",
      },

      header: {
        back: "العودة إلى لوحة التحكم",
        title: "تفاصيل الطلب",
        downloadInvoice: "تحميل الفاتورة",
      },

      summary: {
        identification: "التعريف",
        orderId: "رقم الطلب",

        recipient: "المستلم",
        fullName: "الاسم الكامل",
        verifiedCustomer: "زبون موثوق",

        customer: "الزبون",
        phoneNumber: "رقم الهاتف",
        notProvided: "غير متوفر",

        delivery: "التوصيل",
        address: "العنوان",
        defaultAddress: "الدار البيضاء، المغرب",

        temporal: "الوقت",
        orderDate: "تاريخ الطلب",

        totalAmount: "المبلغ الإجمالي",
        currency: "MAD",
        orderPrefix: "#ORD-",
      },

      items: {
        title: "عناصر الطلب",
        itemsCountSuffix: "عنصر",

        table: {
          product: "المنتج",
          name: "الاسم",
          unitPrice: "سعر الوحدة",
          subtotal: "المجموع",
        },

        premiumProduct: "منتج مميز",
      },

      status: {
        title: "مخطط الحالة",
        verified: "موثّق",

        steps: {
          pending: "قيد الانتظار",
          delivered: "تم التسليم",
          shipped: "تم الشحن",
        },

        updateBtn: "تحديث حالة الطلب",
        encrypted: "معاملة مشفّرة",

        updateFail: "فشل تحديث حالة الطلب ❌",
      },
    },

    // ================== ORDER INFO ==================
    orderInfo: {
      hero: {
        checkoutTitle: "الدفع",
        checkoutSubtitle: "أكمل طلبك بأمان وبسرعة.",
        successTitle: "تم تأكيد الطلب!",
        successSubtitle: "تم إرسال طلبك بنجاح.",
      },

      nav: {
        backToCart: "العودة إلى السلة",
      },

      shippingCard: {
        title: "معلومات الشحن",
        secureEncryption: "تشفير آمن",
      },

      form: {
        firstName: "الاسم الشخصي",
        lastName: "الاسم العائلي",
        phoneNumber: "رقم الهاتف",
        deliveryAddress: "عنوان التوصيل",

        firstNamePlaceholder: "علي",
        lastNamePlaceholder: "بناني",
        phonePlaceholder: "+212 6...",
        addressPlaceholder: "الشارع، المدينة، الرمز البريدي",
      },

      buttons: {
        processing: "جاري المعالجة...",
        confirmOrder: "تأكيد الطلب",
      },

      summary: {
        title: "ملخص الطلب",
        itemFallback: "عنصر",

        subtotal: "المجموع الفرعي",
        shipping: "الشحن",
        free: "مجاني",
        total: "الإجمالي",
        currency: "MAD",
      },

      success: {
        thanksLinePrefix: "شكراً لك،",
        thanksLineSuffix: ". منتجاتك المغربية الأصيلة في الطريق قريباً.",
        orderTotal: "إجمالي الطلب",
        redirecting: "جاري التحويل إلى لوحة التحكم...",
      },
    },

    // ================== ADD PRODUCTS ==================
    addProducts: {
      hero: {
        title: "إضافة منتج",
        subtitle: "أنشئ منتجًا جديدًا وانشره في المتجر.",
      },

      header: {
        back: "العودة إلى لوحة التحكم",
        pageTitle: "إضافة منتج",
      },

      form: {
        sectionTitle: "معلومات المنتج",

        productName: "اسم المنتج",
        selectId: "المعرّف: #5678",
        productNamePlaceholder: "أدخل اسم المنتج...",

        category: "الفئة",
        selectCategory: "اختر الفئة",
        categories: {
          Health: "الصحة",
          Spices: "التوابل",
          Food: "الطعام",
          Drinks: "المشروبات",
          Supplements: "المكملات",
        },

        description: "وصف المنتج",
        descriptionPlaceholder: "منتج مغربي طبيعي نقي، تم حصاده من الجبال...",

        price: "السعر",
        currency: "MAD",

        imageUploadLabel: "رفع صورة المنتج",
        uploadImage: "ارفع الصورة",

        ratingLabel: "تقييم المنتج",

        createProduct: "إنشاء المنتج",
      },

      preview: {
        title: "معاينة المنتج مباشرة",
        noImage: "لا توجد صورة",
        defaultName: "اسم المنتج",
        defaultCategory: "الفئة",
      },

      alerts: {
        allFields: "يجب ملء جميع الحقول بشكل صحيح.",
        addedOk: "تمت إضافة المنتج بنجاح ✅",
        addedErr: "حدث خطأ أثناء إضافة المنتج ❌",
        reviewNote:
          "بعد الإنشاء، سيمر منتجك بمراجعة سريعة قبل أن يظهر في المتجر.",
      },
    },

    // ================== MODIFY PRODUCT ==================
    modifyProduct: {
      hero: {
        title: "تعديل المنتج",
        subtitle: "حدّث معلومات منتجك بسرعة وسهولة.",
      },

      header: {
        back: "العودة إلى المنتجات",
        pageTitle: "تعديل المنتج",
      },

      form: {
        sectionTitle: "معلومات المنتج",

        productName: "اسم المنتج",
        selectId: "المعرّف: #5678",
        productNamePlaceholder: "أدخل اسم المنتج...",

        category: "الفئة",
        categories: {
          Health: "الصحة",
          Spices: "التوابل",
          Food: "الطعام",
          Drinks: "المشروبات",
          Supplements: "المكملات",
        },

        description: "وصف المنتج",
        descriptionPlaceholder: "منتج مغربي طبيعي نقي، تم حصاده من الجبال...",

        price: "السعر",
        currency: "MAD",

        imageUploadLabel: "رفع صورة المنتج",
        uploadImage: "ارفع الصورة",

        ratingLabel: "تقييم المنتج",

        submit: "تعديل المنتج",
      },

      preview: {
        title: "معاينة المنتج مباشرة",
        noImage: "لا توجد صورة",
        defaultName: "اسم المنتج",
        defaultCategory: "الفئة",
      },

      alerts: {
        invalidFields: "خاص تعمّر جميع الخانات بشكل صحيح",
        modifiedOk: "تم تعديل المنتج بنجاح ✅",
        modifiedErr: "وقع مشكل أثناء تعديل المنتج ❌",
        reviewNote:
          "بعد التعديل، سيمر منتجك بمراجعة سريعة قبل أن يظهر في المتجر.",
      },
    },

    // ================== PRODUCTS Category ==================

    productsCategory: {
      title: "قد يعجبك أيضًا",
      subtitlePrefix: "مزيد من المنتجات الأصيلة من",
      currency: "MAD",
    },

    // ================== LOGIN ==================
    incre: {
      title_login: "مرحبا بعودتك",
      email_login: "البريد الإلكتروني",
      pass_word: "كلمة المرور",
      submit_btn: "تسجيل الدخول",
      error_msg: "الحساب غير موجود أو كلمة المرور غير صحيحة.",
      forgot_pass: "نسيت كلمة المرور؟",
      no_account: "ليس لديك حساب؟",
      register_here: "سجل هنا",
    },

    // ================== REGISTER ==================
    register: {
      brand: "GreenHouse",
      home: "الرئيسية",

      title_register: "أنشئ حسابك",
      subtitle_register: "انضم إلى GreenHouse وابدأ التسوق.",

      full_name: "الاسم الكامل",
      email_address: "البريد الإلكتروني",
      password: "كلمة المرور",
      confirm_password: "تأكيد كلمة المرور",

      placeholder_name: "محمد أحمد",
      placeholder_email: "example@email.com",

      create_account: "إنشاء حساب",

      have_account: "لديك حساب بالفعل؟",
      login_here: "سجّل الدخول هنا",

      // Benefits (left side)
      fast_creation: "إنشاء حساب بسرعة",
      access_instantly: "ولوج فوري للمتجر",
      secure_simple: "آمن وبسيط",

      // Extra messages you asked to add
      err_fill: "يرجى ملء جميع الحقول.",
      err_pass: "كلمتا المرور غير متطابقتين.",
      err_email: "يرجى إدخال بريد إلكتروني صالح.",
      error_msg: "حدث خطأ ما. حاول مرة أخرى.",
      success_register: "تم إنشاء الحساب بنجاح ✅",
    },

    // ================== REGISTER SELLER ==================
    registerSeller: {
      hero: {
        title: "كن بائعًا",
        subtitle: "عزّز تعاونيتك ووسّع وصولك إلى الزبناء على مستوى الوطن.",
      },

      nav: {
        backToHome: "العودة إلى الرئيسية",
      },

      cards: {
        storeInfo: "معلومات المتجر",
        sellerAuth: "توثيق البائع",
      },

      fields: {
        storeName: "اسم المتجر",
        phoneNumber: "رقم الهاتف",
        city: "المدينة",
        fullAddress: "العنوان الكامل",
        storeDescription: "وصف المتجر",
        visualBranding: "الهوية البصرية",
        subscriptionPlan: "خطة الاشتراك",

        accountManagerName: "اسم مسؤول الحساب",
        emailAddress: "البريد الإلكتروني",
        accountPassword: "كلمة مرور الحساب",
      },

      placeholders: {
        storeName: "مثال: تعاونية الأطلس",
        phone: "+212 6...",
        city: "مثال: أكادير",
        address: "اسم الشارع، الحي...",
        description: "عرّف الزبناء برسالة التعاونية وتاريخها...",
        managerName: "الاسم الكامل",
        email: "you@cooperative.ma",
        password: "على الأقل 8 أحرف",
      },

      upload: {
        uploadLogo: "رفع شعار المتجر",
        uploadBanner: "رفع غلاف المتجر",
      },

      select: {
        choosePlan: "اختر خطة",
        planSuffix: "خطة",
        perMonth: "درهم/شهر",
      },

      actions: {
        createStore: "إنشاء متجري",
      },

      preview: {
        title: "معاينة المتجر مباشرة",
        bannerArea: "منطقة الغلاف",
        cooperativeName: "اسم التعاونية",
        location: "الموقع",
        descriptionFallback: "سيظهر وصف متجرك هنا...",
        officialCooperative: "تعاونية رسمية",
        ratingLabel: "التقييم",
        productsLabel: "المنتجات",
        planLabel: "الخطة",
      },

      sideCards: {
        reachGlobalTitle: "الوصول إلى جمهور عالمي",
        reachGlobalDesc: "GreenHouse تتكفّل بالشحن الدولي.",
        verifiedSecureTitle: "موثّق وآمن",
        verifiedSecureDesc: "كل المعاملات محمية بالكامل.",
      },

      plans: {
        starter: {
          name: "مبتدئ",
          features: ["دعم عادي", "تحليلات أساسية", "ظهور قياسي"],
        },
        pro: {
          name: "احترافي",
          features: [
            "دعم أولوية",
            "تحليلات متقدمة",
            "إبراز في البحث",
            "ترويج على وسائل التواصل",
          ],
        },
        premium: {
          name: "مميز",
          features: [
            "مدير مخصص",
            "وصول كامل للبيانات",
            "ظهور أعلى الفئة",
            "0% رسوم معاملات",
          ],
        },
      },

      alerts: {
        addressNotFound: "لم يتم العثور على العنوان",
        allFieldsRequired: "جميع الحقول مطلوبة",
        createdSuccess: "تم إنشاء البائع والمستخدم بنجاح ✅",
        genericError: "حدث خطأ ما ❌",
      },
    },
  },
};

export default content;
