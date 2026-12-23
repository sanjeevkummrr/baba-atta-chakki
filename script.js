/*
 * BABA ATTA CHAKKI - STORE LOGIC
 * Products, cart, coupons, delivery check, UPI/Razorpay payment,
 * loyalty points, accounts, orders, bookings, reviews, FAQ and language.
 */

/* =========================
   LANGUAGE DICTIONARY
   ========================= */
const I18N = {
    en: {
        annDefault: "🌾 Fresh chakki atta ground daily • 🚚 Free delivery on orders ₹500+",
        openNow: "Open now", closedNow: "Closed now",
        navHome: "Home", navProducts: "Products", navServices: "Services", navWhy: "Why Us", navReviews: "Reviews", navContact: "Contact",
        accBtn: "Account", cartLabel: "Cart",
        heroEyebrow: "🌾 Chakki Fresh Every Day",
        heroTitle1: "Freshly Ground Atta,", heroTitle2: "Delivered to Your Doorstep",
        heroText: "Premium grains, traditional milling and convenient home delivery from Baba Atta Chakki.",
        heroExplore: "Explore Products", heroServices: "Book Grinding",
        heroF1: "🌾 100% Natural", heroF2: "🚚 Fast Delivery", heroF3: "⭐ Premium Quality",
        stat1: "Flour varieties", stat2: "Natural grains", stat3: "Orders get free delivery",
        prodEyebrow: "Our Collection", prodTitle: "Choose Your Product", prodText: "Search, filter and select the quantity you need.",
        searchPh: "Search atta, sattu, besan...",
        sortDefault: "Sort: Recommended", sortLow: "Price: Low to High", sortHigh: "Price: High to Low", sortName: "Name: A-Z",
        noProducts: "No product found", noProductsText: "Try another search or category.",
        allProducts: "All Products", showing: "Showing {n} of {m} products", add: "Add", outOfStock: "Out of Stock",
        srvEyebrow: "Book a Service", srvTitle: "Grinding & Bulk Orders", srvText: "Book a time or send your bulk requirement. We reply on WhatsApp.",
        grindTitle: "Grind Your Wheat", grindText: "Bring your wheat. We grind it fresh at our chakki.",
        bulkTitle: "Bulk & Function Orders", bulkText: "For shops, hotels, tiffin centers, weddings and functions.",
        formName: "Your Name", formPhone: "Mobile Number", formWheatKg: "Wheat in KG", formBulkPh: "e.g. 50 kg wheat atta", formNotes: "Notes (optional)",
        slotMorning: "Morning (8 AM – 12 PM)", slotAfternoon: "Afternoon (12 PM – 4 PM)", slotEvening: "Evening (4 PM – 8 PM)",
        slotTomMorning: "Tomorrow Morning (8 AM – 12 PM)", slotTomEvening: "Tomorrow Evening (4 PM – 8 PM)",
        grindBtn: "Book on WhatsApp", bulkBtn: "Send Enquiry on WhatsApp",
        formSuccess: "Request ready. WhatsApp is opening...",
        errName: "Enter your name", errPhone: "Enter a valid 10-digit mobile number", errDate: "Choose a valid date", errKg: "Enter wheat in KG", errNeed: "Write what you need",
        whyEyebrow: "Why Baba Atta Chakki?", whyTitle: "Simple, Fresh & Reliable", whyText: "From grain to doorstep, we keep every step natural.",
        why1Title: "Quality Grains", why1Text: "Carefully selected grains for everyday meals.",
        why2Title: "Traditional Milling", why2Text: "Chakki-style grinding for fresh flour.",
        why3Title: "Local Delivery", why3Text: "Order online and send your details through WhatsApp.",
        why4Title: "Grind Your Wheat", why4Text: "Bring your own wheat and we grind it fresh at our chakki.",
        faqEyebrow: "Common Questions", faqTitle: "FAQ", faqText: "Quick answers to common questions.",
        revEyebrow: "Customer Love", revTitle: "Customer Reviews ⭐", revText: "See what our customers say about Baba Atta Chakki.",
        revFormTitle: "Share Your Experience", revNamePh: "Your Name", revTextPh: "Write your review...", revSubmit: "Submit Review",
        revCustomer: "Customer Review", revError: "Please enter your name and review", revThanks: "Thank you for your review ⭐",
        ownerReply: "Reply from Baba Atta Chakki", starOne: "1 Star", starMany: "{n} Stars",
        orderReady: "Order Ready 🎉", continueShopping: "Continue Shopping", successOrders: "Track My Order",
        orderPrepared: "Order {id} is ready. Total ₹{total}.", orderNext: "Send the WhatsApp message to confirm your order.",
        orderPayCod: "Payment: cash on delivery.", orderPayOnline: "Paid online (ref: {ref}). We will verify it.",
        openWaLink: "Open WhatsApp",
        contactEyebrow: "Get In Touch", contactTitle: "Contact Baba Atta Chakki", contactText: "We are happy to help with orders and custom grinding.",
        callTitle: "Call Us", visitTitle: "Visit Us", hoursTitle: "Shop Hours", deliveryTitle: "Delivery Area:",
        deliveryLink: "Delivery Area", viewMap: "See delivery map →",
        delEyebrow: "Delivery Zone", delTitle: "We Deliver Within {radius} km",
        delText: "Our shop is in Mahabir Nagar Colony, Sonatalab, Daniyalpur, Varanasi. We deliver up to {radius} km around our shop. Check your location to see if we deliver to you.",
        delCheckTitle: "Do we deliver to your location?",
        delCheckText: "Tap the button and allow location access. We will show how far you are from our shop.",
        delCheckBtn: "📍 Check My Location", delShop: "Baba Atta Chakki", delZone: "Delivery area ({radius} km)",
        delDirections: "🗺️ Open in Google Maps",
        deliveryIn: "✓ You are {km} km from our shop. We deliver to your location.",
        deliveryOut: "✕ You are {km} km from our shop. Our delivery limit is {radius} km.",
        deliveryOutSoft: "⚠ You seem to be {km} km from our shop (limit {radius} km). Your location is approximate. Please confirm on WhatsApp.",
        deliveryOutToast: "Your location is {km} km from our shop. We deliver up to {radius} km.",
        locChecking: "Checking your location...",
        locDenied: "Location permission is blocked. Allow location in your browser, or send your location on WhatsApp.",
        locUnavailable: "Could not find your location. Check GPS or internet, or send your location on WhatsApp.",
        locTimeout: "Location check took too long. Please try again.",
        locUnsupported: "This browser cannot check location. Send your location on WhatsApp.",
        checkLocation: "📍 Check delivery to my location",
        whatsappBtn: "💬 WhatsApp Us", directionsBtn: "🗺️ Get Directions", shareBtn: "📤 Share Shop", priceListBtn: "📄 Price List",
        cartEyebrow: "Your Basket", cartTitle: "🛒 Your Cart", cartEmpty: "Your cart is empty", cartEmptyText: "Add your favourite products to continue.",
        reorder: "🔁 Reorder last order", subtotal: "Subtotal", couponDiscount: "Coupon discount", pointsUsed: "Points used", deliveryLabel: "Delivery", total: "Total",
        free: "FREE",
        deliveryFreeUnlocked: "🎉 You unlocked FREE Delivery!", deliveryAddMore: "Add ₹{n} more for FREE Delivery",
        deliveryNoteDefault: "₹{n} or above → Free Delivery", deliveryCouponFree: "🎉 Free delivery from your coupon",
        couponTitle: "🎟️ Coupon Code", couponPh: "Enter code", apply: "Apply", remove: "Remove",
        couponApplied: "Coupon {code} applied", couponInvalid: "Invalid or inactive coupon", couponMin: "Add ₹{n} more to use this coupon",
        offersTitle: "Available offers", referralCouponText: "₹{n} off for new friends (referral code)", offerApplied: "Applied. Tap to remove",
        addressTitle: "📍 Delivery Address", namePh: "Full Name", phonePh: "Mobile Number", housePh: "House / Flat / Shop No.", areaPh: "Area / Locality", cityPh: "City", pincodePh: "Pincode",
        saveAddress: "💾 Save Address", addressSaved: "✓ Address saved successfully", addressLoaded: "✓ Saved address loaded",
        pincodeOk: "✓ Delivery available in your pincode", pincodeAll: "✓ We deliver in your area. Confirm on WhatsApp.",
        pincodeNo: "✕ Sorry, we do not deliver to this pincode yet. WhatsApp us to check.",
        slotTitle: "🕒 Delivery Time", pointsTitle: "⭐ Loyalty Points",
        pointsInfo: "You have {n} points (worth ₹{v}).", pointsInfoZero: "Earn points: 1 point for every ₹100 you spend.",
        usePointsLabel: "Use {n} points (₹{v} off)",
        paymentTitle: "💳 Payment Method", payCod: "Cash / Pay on Delivery", payCodNote: "Pay when your order arrives.",
        payOnline: "Pay Online (UPI / Card)", payOnlineNote: "Pay now. Confirm order after payment.",
        onlineNotSet: "Online payment is not set up yet. Choose Cash on Delivery or pay on WhatsApp.",
        onlineSetupHint: "Online payment is off. Owner can turn it on in Admin → Settings (UPI ID or Razorpay key).",
        payAmount: "Amount to pay:", scanQr: "Scan with any UPI app", upiIdLabel: "UPI ID:", copyUpi: "Copy UPI ID", upiCopied: "UPI ID copied",
        payCard: "💳 Pay by Card / Netbanking", payRefLabel: "After payment, enter UPI reference / UTR number", payRefPh: "e.g. 123456789012",
        payRefNeeded: "Enter the UPI reference number after payment", paySuccess: "Payment received: {id}",
        onlineUnavailable: "Online payment is not available right now", paymentCancelled: "Payment cancelled",
        upiOpening: "Opening UPI app... Scan the QR code if it does not open.",
        placeOrder: "Place Order on WhatsApp", clearCart: "Clear Cart",
        cartEmptyToast: "Your cart is empty", fillAddress: "Please fill all delivery address details",
        validPhone: "Please enter a valid 10-digit mobile number", validPincode: "Please enter a valid 6-digit pincode",
        cartAddToast: "{name} ({label}) added to cart", clearConfirm: "Clear all items from your cart?", cartCleared: "Cart cleared",
        lastOrderAdded: "Last order added to cart", noLastOrder: "No last order found",
        accEyebrow: "My Account", accTitle: "Orders, Points & Referral",
        accProfileTitle: "👤 Saved Profile", accNoProfile: "No saved address yet. Add it in the cart.",
        accEditCart: "Edit in Cart", accPointsTitle: "⭐ Loyalty Points", accPointsBig: "{n} points", accPointsWorth: "worth ₹{v}",
        accPointsNote: "Earn 1 point for every ₹100 you spend. Use points in the cart.",
        accReferralTitle: "🎁 Refer & Earn", accReferralText: "Share your code. Your friend gets ₹{n} off on the first order.",
        accYourCode: "Your code", accCopyCode: "Copy Code", accCopied: "Code copied", accShareWa: "Share on WhatsApp",
        accShareText: "Order fresh chakki atta from Baba Atta Chakki. Use my code {code} to get ₹{n} off.",
        accOrdersTitle: "📦 My Orders", accNoOrders: "No orders yet.", accBookingsTitle: "📅 My Bookings", accNoBookings: "No bookings yet.",
        accOrderLabel: "Order {id}", accReorder: "Reorder", accShareShop: "Share Shop", accPriceList: "Price List",
        accBookingGrind: "Grind wheat", accBookingBulk: "Bulk enquiry", accKg: "{n} kg",
        stepNew: "New", stepConfirmed: "Confirmed", stepGrinding: "Grinding", stepOut: "Out for delivery", stepDelivered: "Delivered", stepCancelled: "Cancelled",
        trackEyebrow: "Order Status", trackTitle: "Track Your Order", trackText: "Enter your Order ID or the mobile number used while ordering.", trackPh: "Order ID or mobile number", trackBtn: "Track Order",
        trackNoNumber: "Enter an Order ID or mobile number", trackSearching: "Checking your order...", trackNotFound: "No order found. Check the Order ID or mobile number.", trackError: "Could not check the order now. Please try again or WhatsApp us.", trackNoSheet: "Order tracking is not set up yet. WhatsApp us to know your order status.",
        trackOrderTitle: "Order {id}", trackTotal: "Total ₹{total}", trackUpdated: "Last update: {date}", trackItems: "Items", trackPay: "Payment", trackSlot: "Delivery time",
        trackNote: "Status is updated by Baba Atta Chakki. For help, WhatsApp us.", navTrack: "Track Order",
        payCodShort: "Pay on delivery", payOnlineShort: "Online payment", payRefShort: "Ref",
        footerAbout: "Fresh chakki atta, sattu and traditional flours. Ground daily with care.",
        quickLinks: "Quick Links", getInTouch: "Get In Touch", adminLink: "Owner Login",
        shareShopText: "Baba Atta Chakki - fresh chakki atta, sattu and flours. Home delivery available.",
        referralApplied: "Referral code {code} added",
        plTitle: "Baba Atta Chakki – Price List", plPrint: "Print / Save as PDF", plProduct: "Product", plPack: "Pack", plPrice: "Price",
        plNote: "To order, send this list on WhatsApp with your name and address.", plDelivery: "Delivery is {charge}. Free on orders of ₹{free}+.",
        faq1q: "How much is delivery?", faq1a: "Delivery is ₹{charge}. It is free on orders of ₹{free} or more. Use coupon FREEDEL for free delivery on smaller orders.",
        faq2q: "How long does delivery take?", faq2a: "We deliver in your area on the same day or the next day. We confirm the time on WhatsApp.",
        faq3q: "Is the atta fresh?", faq3a: "Yes. We grind the atta daily at our chakki.",
        faq4q: "Can I grind my own wheat?", faq4a: "Yes. Fill the 'Grind Your Wheat' form with a date and time. Bring your wheat to our shop at that time.",
        faq5q: "Can I pay online?", faq5a: "Yes. Choose 'Pay Online' in the cart and pay by UPI or card. Cash on delivery is also available.",
        faq6q: "Where do you deliver?", faq6a: "We deliver in {areas}. Send your pincode on WhatsApp to confirm.",
        faq7q: "How do I place a bulk order?", faq7a: "Use the 'Bulk & Function Orders' form or WhatsApp us with your need. We will call you back."
    },
    hi: {
        annDefault: "🌾 रोज़ ताज़ा चक्की आटा • 🚚 ₹500+ के ऑर्डर पर फ्री डिलीवरी",
        openNow: "अभी खुला है", closedNow: "अभी बंद है",
        navHome: "होम", navProducts: "प्रोडक्ट्स", navServices: "सेवाएँ", navWhy: "हम क्यों", navReviews: "रिव्यू", navContact: "संपर्क",
        accBtn: "अकाउंट", cartLabel: "कार्ट",
        heroEyebrow: "🌾 हर दिन चक्की फ्रेश",
        heroTitle1: "ताज़ा पिसा आटा,", heroTitle2: "सीधे आपके दरवाज़े तक",
        heroText: "बाबा आटा चक्की से बढ़िया अनाज, पारंपरिक पिसाई और घर तक आसान डिलीवरी।",
        heroExplore: "प्रोडक्ट्स देखें", heroServices: "पिसाई बुक करें",
        heroF1: "🌾 100% शुद्ध", heroF2: "🚚 तेज़ डिलीवरी", heroF3: "⭐ बढ़िया क्वालिटी",
        stat1: "आटे की किस्में", stat2: "शुद्ध अनाज", stat3: "ऑर्डर पर फ्री डिलीवरी",
        prodEyebrow: "हमारा कलेक्शन", prodTitle: "अपना प्रोडक्ट चुनें", prodText: "खोजें, छाँटें और अपनी मात्रा चुनें।",
        searchPh: "आटा, सत्तू, बेसन खोजें...",
        sortDefault: "क्रम: सुझाया गया", sortLow: "कीमत: कम से ज़्यादा", sortHigh: "कीमत: ज़्यादा से कम", sortName: "नाम: A-Z",
        noProducts: "कोई प्रोडक्ट नहीं मिला", noProductsText: "दूसरा नाम या कैटेगरी आज़माएँ।",
        allProducts: "सभी प्रोडक्ट्स", showing: "{m} में से {n} प्रोडक्ट्स", add: "जोड़ें", outOfStock: "स्टॉक में नहीं",
        srvEyebrow: "सेवा बुक करें", srvTitle: "पिसाई और थोक ऑर्डर", srvText: "समय बुक करें या थोक ज़रूरत भेजें। हम WhatsApp पर जवाब देंगे।",
        grindTitle: "अपना गेहूँ पिसवाएँ", grindText: "अपना गेहूँ लाएँ। हम उसे चक्की पर ताज़ा पीसेंगे।",
        bulkTitle: "थोक और फंक्शन ऑर्डर", bulkText: "दुकान, होटल, टिफिन सेंटर, शादी और फंक्शन के लिए।",
        formName: "आपका नाम", formPhone: "मोबाइल नंबर", formWheatKg: "गेहूँ (किलो में)", formBulkPh: "जैसे: 50 किलो गेहूँ आटा", formNotes: "नोट (जरूरी नहीं)",
        slotMorning: "सुबह (8 – 12)", slotAfternoon: "दोपहर (12 – 4)", slotEvening: "शाम (4 – 8)",
        slotTomMorning: "कल सुबह (8 – 12)", slotTomEvening: "कल शाम (4 – 8)",
        grindBtn: "WhatsApp पर बुक करें", bulkBtn: "WhatsApp पर पूछताछ भेजें",
        formSuccess: "रिक्वेस्ट तैयार। WhatsApp खुल रहा है...",
        errName: "अपना नाम डालें", errPhone: "10 अंकों का सही मोबाइल नंबर डालें", errDate: "सही तारीख चुनें", errKg: "गेहूँ किलो में डालें", errNeed: "लिखें आपको क्या चाहिए",
        whyEyebrow: "बाबा आटा चक्की क्यों?", whyTitle: "आसान, ताज़ा और भरोसेमंद", whyText: "अनाज से दरवाज़े तक, हर कदम शुद्ध।",
        why1Title: "बढ़िया अनाज", why1Text: "रोज़ के खाने के लिए चुना हुआ अनाज।",
        why2Title: "पारंपरिक पिसाई", why2Text: "चक्की से ताज़ा पिसा आटा।",
        why3Title: "लोकल डिलीवरी", why3Text: "ऑनलाइन ऑर्डर करें और WhatsApp पर डिटेल भेजें।",
        why4Title: "अपना गेहूँ पिसवाएँ", why4Text: "अपना गेहूँ लाएँ, हम चक्की पर ताज़ा पीसेंगे।",
        faqEyebrow: "आम सवाल", faqTitle: "सवाल-जवाब", faqText: "आम सवालों के छोटे जवाब।",
        revEyebrow: "ग्राहकों का प्यार", revTitle: "ग्राहक रिव्यू ⭐", revText: "देखें ग्राहक बाबा आटा चक्की के बारे में क्या कहते हैं।",
        revFormTitle: "अपना अनुभव बताएँ", revNamePh: "आपका नाम", revTextPh: "अपना रिव्यू लिखें...", revSubmit: "रिव्यू भेजें",
        revCustomer: "ग्राहक रिव्यू", revError: "कृपया नाम और रिव्यू लिखें", revThanks: "रिव्यू के लिए धन्यवाद ⭐",
        ownerReply: "बाबा आटा चक्की का जवाब", starOne: "1 स्टार", starMany: "{n} स्टार",
        orderReady: "ऑर्डर तैयार 🎉", continueShopping: "और खरीदारी करें", successOrders: "मेरा ऑर्डर देखें",
        orderPrepared: "ऑर्डर {id} तैयार है। कुल ₹{total}।", orderNext: "ऑर्डर पक्का करने के लिए WhatsApp मैसेज भेजें।",
        orderPayCod: "भुगतान: डिलीवरी पर कैश।", orderPayOnline: "ऑनलाइन भुगतान (रेफ: {ref})। हम जाँच करेंगे।",
        openWaLink: "WhatsApp खोलें",
        contactEyebrow: "संपर्क करें", contactTitle: "बाबा आटा चक्की से संपर्क करें", contactText: "ऑर्डर और पिसाई में मदद के लिए हम तैयार हैं।",
        callTitle: "कॉल करें", visitTitle: "हमसे मिलें", hoursTitle: "दुकान का समय", deliveryTitle: "डिलीवरी एरिया:",
        deliveryLink: "डिलीवरी एरिया", viewMap: "डिलीवरी मैप देखें →",
        delEyebrow: "डिलीवरी क्षेत्र", delTitle: "हम {radius} किमी तक डिलीवरी करते हैं",
        delText: "हमारी दुकान महावीर नगर कॉलोनी, सोनाटलाब, दनियालपुर, वाराणसी में है। हम दुकान से {radius} किमी तक डिलीवरी करते हैं। नीचे अपनी लोकेशन जांचें।",
        delCheckTitle: "क्या हम आपके पते पर डिलीवरी करते हैं?",
        delCheckText: "बटन दबाएं और लोकेशन की अनुमति दें। हम बताएंगे कि आप दुकान से कितने दूर हैं।",
        delCheckBtn: "📍 मेरी लोकेशन जांचें", delShop: "बाबा आटा चक्की", delZone: "डिलीवरी क्षेत्र ({radius} किमी)",
        delDirections: "🗺️ Google Maps में खोलें",
        deliveryIn: "✓ आप दुकान से {km} किमी दूर हैं। हम आपके पते पर डिलीवरी करते हैं।",
        deliveryOut: "✕ आप दुकान से {km} किमी दूर हैं। हमारी डिलीवरी सीमा {radius} किमी है।",
        deliveryOutSoft: "⚠ आप दुकान से लगभग {km} किमी दूर हैं (सीमा {radius} किमी)। लोकेशन सही नहीं हो सकती। WhatsApp पर पुष्टि करें।",
        deliveryOutToast: "आपकी लोकेशन दुकान से {km} किमी दूर है। हम {radius} किमी तक डिलीवरी करते हैं।",
        locChecking: "आपकी लोकेशन देखी जा रही है...",
        locDenied: "लोकेशन की अनुमति बंद है। ब्राउज़र में लोकेशन चालू करें, या WhatsApp पर लोकेशन भेजें।",
        locUnavailable: "आपकी लोकेशन नहीं मिली। GPS या इंटरनेट जांचें, या WhatsApp पर लोकेशन भेजें।",
        locTimeout: "लोकेशन जांच में देर हो रही है। फिर कोशिश करें।",
        locUnsupported: "यह ब्राउज़र लोकेशन नहीं जांच सकता। WhatsApp पर लोकेशन भेजें।",
        checkLocation: "📍 मेरी लोकेशन पर डिलीवरी जांचें",
        whatsappBtn: "💬 WhatsApp करें", directionsBtn: "🗺️ रास्ता देखें", shareBtn: "📤 शॉप शेयर करें", priceListBtn: "📄 प्राइस लिस्ट",
        cartEyebrow: "आपकी टोकरी", cartTitle: "🛒 आपका कार्ट", cartEmpty: "आपका कार्ट खाली है", cartEmptyText: "जारी रखने के लिए प्रोडक्ट जोड़ें।",
        reorder: "🔁 पिछला ऑर्डर दोहराएँ", subtotal: "सबटोटल", couponDiscount: "कूपन छूट", pointsUsed: "पॉइंट्स", deliveryLabel: "डिलीवरी", total: "कुल",
        free: "फ्री",
        deliveryFreeUnlocked: "🎉 फ्री डिलीवरी मिल गई!", deliveryAddMore: "फ्री डिलीवरी के लिए ₹{n} और जोड़ें",
        deliveryNoteDefault: "₹{n} या ऊपर → फ्री डिलीवरी", deliveryCouponFree: "🎉 कूपन से फ्री डिलीवरी",
        couponTitle: "🎟️ कूपन कोड", couponPh: "कोड डालें", apply: "लगाएँ", remove: "हटाएँ",
        couponApplied: "कूपन {code} लग गया", couponInvalid: "कूपन गलत या बंद है", couponMin: "इस कूपन के लिए ₹{n} और जोड़ें",
        offersTitle: "उपलब्ध ऑफर", referralCouponText: "नए दोस्तों को ₹{n} छूट (रेफरल कोड)", offerApplied: "लगा हुआ है। हटाने के लिए दबाएँ",
        addressTitle: "📍 डिलीवरी पता", namePh: "पूरा नाम", phonePh: "मोबाइल नंबर", housePh: "घर / फ्लैट / दुकान नंबर", areaPh: "एरिया / मोहल्ला", cityPh: "शहर", pincodePh: "पिनकोड",
        saveAddress: "💾 पता सेव करें", addressSaved: "✓ पता सेव हो गया", addressLoaded: "✓ सेव किया पता लोड हुआ",
        pincodeOk: "✓ आपके पिनकोड पर डिलीवरी है", pincodeAll: "✓ आपके एरिया में डिलीवरी है। WhatsApp पर पुष्टि करें।",
        pincodeNo: "✕ माफ़ करें, इस पिनकोड पर डिलीवरी नहीं है। WhatsApp पर पूछें।",
        slotTitle: "🕒 डिलीवरी का समय", pointsTitle: "⭐ लॉयल्टी पॉइंट्स",
        pointsInfo: "आपके पास {n} पॉइंट्स हैं (कीमत ₹{v})।", pointsInfoZero: "पॉइंट्स कमाएँ: हर ₹100 खर्च पर 1 पॉइंट।",
        usePointsLabel: "{n} पॉइंट्स इस्तेमाल करें (₹{v} छूट)",
        paymentTitle: "💳 पेमेंट तरीका", payCod: "कैश / डिलीवरी पर भुगतान", payCodNote: "ऑर्डर मिलने पर भुगतान करें।",
        payOnline: "ऑनलाइन भुगतान (UPI / कार्ड)", payOnlineNote: "अभी भुगतान करें। पेमेंट के बाद ऑर्डर पक्का करें।",
        onlineNotSet: "ऑनलाइन पेमेंट अभी शुरू नहीं है। कैश ऑन डिलीवरी चुनें या WhatsApp पर भुगतान करें।",
        onlineSetupHint: "ऑनलाइन पेमेंट बंद है। ओनर Admin → Settings में UPI ID या Razorpay key डालें।",
        payAmount: "भुगतान राशि:", scanQr: "किसी भी UPI ऐप से स्कैन करें", upiIdLabel: "UPI आईडी:", copyUpi: "UPI आईडी कॉपी करें", upiCopied: "UPI आईडी कॉपी हो गई",
        payCard: "💳 कार्ड / नेटबैंकिंग से भुगतान", payRefLabel: "भुगतान के बाद UPI रेफरेंस / UTR नंबर डालें", payRefPh: "जैसे 123456789012",
        payRefNeeded: "भुगतान के बाद UPI रेफरेंस नंबर डालें", paySuccess: "भुगतान मिला: {id}",
        onlineUnavailable: "ऑनलाइन पेमेंट अभी उपलब्ध नहीं है", paymentCancelled: "पेमेंट रद्द हुआ",
        upiOpening: "UPI ऐप खुल रहा है... न खुले तो QR स्कैन करें।",
        placeOrder: "WhatsApp पर ऑर्डर भेजें", clearCart: "कार्ट साफ़ करें",
        cartEmptyToast: "आपका कार्ट खाली है", fillAddress: "कृपया पूरा डिलीवरी पता भरें",
        validPhone: "10 अंकों का सही मोबाइल नंबर डालें", validPincode: "6 अंकों का सही पिनकोड डालें",
        cartAddToast: "{name} ({label}) कार्ट में जोड़ा गया", clearConfirm: "कार्ट के सभी आइटम हटाएँ?", cartCleared: "कार्ट साफ़ हुआ",
        lastOrderAdded: "पिछला ऑर्डर कार्ट में जोड़ा गया", noLastOrder: "कोई पिछला ऑर्डर नहीं मिला",
        accEyebrow: "मेरा अकाउंट", accTitle: "ऑर्डर, पॉइंट्स और रेफरल",
        accProfileTitle: "👤 सेव प्रोफ़ाइल", accNoProfile: "अभी कोई पता सेव नहीं है। कार्ट में जोड़ें।",
        accEditCart: "कार्ट में बदलें", accPointsTitle: "⭐ लॉयल्टी पॉइंट्स", accPointsBig: "{n} पॉइंट्स", accPointsWorth: "कीमत ₹{v}",
        accPointsNote: "हर ₹100 खर्च पर 1 पॉइंट पाएँ। पॉइंट्स कार्ट में इस्तेमाल करें।",
        accReferralTitle: "🎁 रेफर करें और कमाएँ", accReferralText: "अपना कोड शेयर करें। आपके दोस्त को पहले ऑर्डर पर ₹{n} की छूट।",
        accYourCode: "आपका कोड", accCopyCode: "कोड कॉपी करें", accCopied: "कोड कॉपी हुआ", accShareWa: "WhatsApp पर शेयर करें",
        accShareText: "बाबा आटा चक्की से ताज़ा आटा ऑर्डर करें। मेरा कोड {code} इस्तेमाल करें और ₹{n} की छूट पाएँ।",
        accOrdersTitle: "📦 मेरे ऑर्डर", accNoOrders: "अभी कोई ऑर्डर नहीं।", accBookingsTitle: "📅 मेरी बुकिंग", accNoBookings: "अभी कोई बुकिंग नहीं।",
        accOrderLabel: "ऑर्डर {id}", accReorder: "फिर ऑर्डर करें", accShareShop: "शॉप शेयर करें", accPriceList: "प्राइस लिस्ट",
        accBookingGrind: "गेहूँ पिसाई", accBookingBulk: "थोक पूछताछ", accKg: "{n} किलो",
        stepNew: "नया", stepConfirmed: "पक्का हुआ", stepGrinding: "पिसाई", stepOut: "डिलीवरी के लिए निकला", stepDelivered: "डिलीवर हुआ", stepCancelled: "रद्द",
        trackEyebrow: "ऑर्डर की स्थिति", trackTitle: "अपना ऑर्डर ट्रैक करें", trackText: "अपना ऑर्डर ID या ऑर्डर में दिया मोबाइल नंबर डालें।", trackPh: "ऑर्डर ID या मोबाइल नंबर", trackBtn: "ट्रैक करें",
        trackNoNumber: "ऑर्डर ID या मोबाइल नंबर डालें", trackSearching: "ऑर्डर देखा जा रहा है...", trackNotFound: "कोई ऑर्डर नहीं मिला। ऑर्डर ID या मोबाइल नंबर जाँचें।", trackError: "अभी ऑर्डर नहीं देखा जा सका। फिर कोशिश करें या WhatsApp करें।", trackNoSheet: "ऑर्डर ट्रैकिंग अभी शुरू नहीं हुई है। स्टेटस जानने के लिए WhatsApp करें।",
        trackOrderTitle: "ऑर्डर {id}", trackTotal: "कुल ₹{total}", trackUpdated: "आखिरी अपडेट: {date}", trackItems: "सामान", trackPay: "भुगतान", trackSlot: "डिलीवरी समय",
        trackNote: "स्टेटस बाबा आटा चक्की अपडेट करती है। मदद के लिए WhatsApp करें।", navTrack: "ऑर्डर ट्रैक करें",
        payCodShort: "डिलीवरी पर भुगतान", payOnlineShort: "ऑनलाइन भुगतान", payRefShort: "रेफ",
        footerAbout: "ताज़ा चक्की आटा, सत्तू और पारंपरिक आटा। रोज़ प्यार से पिसा।",
        quickLinks: "जल्दी लिंक", getInTouch: "संपर्क", adminLink: "ओनर लॉगिन",
        shareShopText: "बाबा आटा चक्की - ताज़ा चक्की आटा, सत्तू और अन्य आटा। होम डिलीवरी उपलब्ध है।",
        referralApplied: "रेफरल कोड {code} जुड़ गया",
        plTitle: "बाबा आटा चक्की – प्राइस लिस्ट", plPrint: "प्रिंट करें / PDF सेव करें", plProduct: "प्रोडक्ट", plPack: "पैक", plPrice: "कीमत",
        plNote: "ऑर्डर के लिए यह लिस्ट, अपना नाम और पता WhatsApp पर भेजें।", plDelivery: "डिलीवरी {charge} है। ₹{free}+ के ऑर्डर पर फ्री।",
        faq1q: "डिलीवरी का चार्ज कितना है?", faq1a: "डिलीवरी ₹{charge} है। ₹{free} या ऊपर के ऑर्डर पर फ्री है। छोटे ऑर्डर पर FREEDEL कूपन लगाएँ।",
        faq2q: "डिलीवरी में कितना समय लगता है?", faq2a: "आपके एरिया में हम उसी दिन या अगले दिन डिलीवरी करते हैं। समय WhatsApp पर पक्का होता है।",
        faq3q: "आटा ताज़ा होता है?", faq3a: "हाँ। हम रोज़ चक्की पर ताज़ा आटा पीसते हैं।",
        faq4q: "क्या अपना गेहूँ पिसवा सकते हैं?", faq4a: "हाँ। 'अपना गेहूँ पिसवाएँ' फॉर्म में तारीख और समय भरें। उस समय गेहूँ दुकान पर लाएँ।",
        faq5q: "क्या ऑनलाइन भुगतान होता है?", faq5a: "हाँ। कार्ट में 'ऑनलाइन भुगतान' चुनें और UPI या कार्ड से भुगतान करें। कैश ऑन डिलीवरी भी है।",
        faq6q: "डिलीवरी कहाँ-कहाँ होती है?", faq6a: "हम {areas} में डिलीवरी करते हैं। पुष्टि के लिए अपना पिनकोड WhatsApp पर भेजें।",
        faq7q: "थोक ऑर्डर कैसे करें?", faq7a: "'थोक और फंक्शन ऑर्डर' फॉर्म भरें या WhatsApp पर अपनी ज़रूरत भेजें। हम आपको कॉल करेंगे।"
    }
};

/* =========================
   STATE + BASE DATA
   ========================= */
const DEFAULT_REVIEWS = window.BABA_DEFAULT_REVIEWS || [
    { name: "Rahul Sharma", rating: 5, text: "Fresh atta and very good quality. Delivery was also on time." },
    { name: "Priya Singh", rating: 5, text: "Sattu was very fresh and tasty. Highly recommended!" },
    { name: "Amit Kumar", rating: 4, text: "Good quality atta and reasonable prices. Will order again." },
    { name: "Neha Verma", rating: 5, text: "Very fresh chakki atta. The quality is really good." },
    { name: "Vikas Gupta", rating: 5, text: "Baba Atta Chakki ka atta bahut fresh aur soft hai. Quality kaafi achhi lagi." },
    { name: "Anjali Mishra", rating: 5, text: "Makka atta aur wheat atta dono excellent quality ke hain. Packing bhi achhi thi." }
];

const SLOT_KEYS = [
    ["morning", "slotMorning"],
    ["afternoon", "slotAfternoon"],
    ["evening", "slotEvening"],
    ["tomorrow-morning", "slotTomMorning"],
    ["tomorrow-evening", "slotTomEvening"]
];

let lang = localStorage.getItem("babaAttaLang") || "en";
let DATA = null;
let PRODUCTS = [];
let cart = [];
let selectedPrices = {};
let activeCategory = "all";
let appliedCoupon = localStorage.getItem("babaAttaCoupon") || "";
let pendingCoupon = "";
let usePoints = false;
let selectedPayment = "cod";
let selectedSlot = "morning";
let paymentInfo = null; // { method: "razorpay" | "upi", ref, amount }
let payStatus = null;   // { text, err }
let lastQrUrl = "";
let lastOrdersOpen = false;
let trackOrders = null;
let deliveryCheck = null;   // { km, within, accurate }
let deliveryMap = null;
let deliveryShopMarker = null;
let deliveryUserMarker = null;
let deliveryUserLine = null;

/* =========================
   START
   ========================= */
document.addEventListener("DOMContentLoaded", () => {
    DATA = loadShopData();
    PRODUCTS = buildProducts();
    cart = loadJSON("babaAttaCart", []);

    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    fillDates();
    setupStaticLinks();
    applyLanguage();
    loadSavedAddress();
    setupMobileNav();
    setupHeaderEffects();
    setupEvents();
    setupTracking();
    setupDeliveryZone();
    setupReveal();
    handleReferralFromUrl();
    updateOpenStatus();
    updateAnnouncement();
    setInterval(updateOpenStatus, 60000);
});

/* =========================
   DATA HELPERS
   ========================= */
function mergeShopData(published, local) {
    const base = window.BABA_DEFAULTS;
    const a = published || {};
    const b = local || {};
    return {
        settings: Object.assign({}, base.settings, a.settings || {}, b.settings || {}),
        pincodes: b.pincodes != null ? b.pincodes : (a.pincodes != null ? a.pincodes : base.pincodes),
        coupons: b.coupons != null ? b.coupons : (a.coupons != null ? a.coupons : base.coupons),
        reviews: b.reviews !== undefined ? b.reviews : (a.reviews !== undefined ? a.reviews : base.reviews),
        products: Object.assign({}, a.products || {}, b.products || {})
    };
}

function loadShopData() {
    const published = window.BABA_DATA || {};
    const local = loadJSON("babaAttaShopData", null);
    return mergeShopData(published, local);
}

function buildProducts() {
    const list = window.BABA_PRODUCTS || [];
    return list.map(p => {
        const override = (DATA.products && DATA.products[p.id]) || {};
        const prices = p.prices.map(pack => {
            const custom = override.prices && override.prices[pack.label];
            return { label: pack.label, price: custom != null && custom !== "" ? Number(custom) : pack.price };
        });
        return Object.assign({}, p, { prices, stock: override.stock !== false });
    });
}

function getSettings() { return DATA.settings; }
function getPoints() { return Math.max(0, Number(localStorage.getItem("babaAttaLoyalty") || 0) || 0); }
function setPoints(n) { localStorage.setItem("babaAttaLoyalty", String(Math.max(0, Math.floor(n)))); }
function getOrders() { return loadJSON("babaAttaOrders", []); }
function getBookings() { return loadJSON("babaAttaBookings", []); }

/* =========================
   GOOGLE SHEET SYNC (saves orders for the owner)
   ========================= */
function getSheetUrl() {
    return String((getSettings() && getSettings().orderSheetUrl) || "").trim();
}

function sheetPost(payload) {
    return fetch(getSheetUrl(), {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
    }).then(res => res.text()).then(text => {
        try { return JSON.parse(text); } catch { return { ok: false }; }
    });
}

function queuePendingSheet(payload) {
    const list = loadJSON("babaAttaPendingSync", []);
    const arr = Array.isArray(list) ? list : [];
    arr.push(payload);
    localStorage.setItem("babaAttaPendingSync", JSON.stringify(arr.slice(-20)));
}

function sendToSheet(payload) {
    if (!getSheetUrl()) return;
    sheetPost(payload).then(data => {
        if (!data || data.ok !== true) queuePendingSheet(payload);
    }).catch(() => queuePendingSheet(payload));
}

function flushPendingSheet() {
    if (!getSheetUrl()) return;
    const list = loadJSON("babaAttaPendingSync", []);
    if (!Array.isArray(list) || !list.length) return;
    sheetPost(list[0]).then(data => {
        if (data && data.ok === true) {
            const rest = loadJSON("babaAttaPendingSync", []).slice(1);
            localStorage.setItem("babaAttaPendingSync", JSON.stringify(rest));
            flushPendingSheet();
        }
    }).catch(() => {});
}

/* =========================
   LANGUAGE
   ========================= */
function t(key, vars) {
    const dict = I18N[lang] || I18N.en;
    let str = dict[key] != null ? dict[key] : (I18N.en[key] != null ? I18N.en[key] : key);
    if (vars) {
        Object.keys(vars).forEach(k => { str = str.split("{" + k + "}").join(String(vars[k])); });
    }
    return str;
}

function pName(p) { return lang === "hi" && p.nameHi ? p.nameHi : p.name; }
function pDesc(p) { return lang === "hi" && p.descriptionHi ? p.descriptionHi : p.description; }
function catLabel(cat) {
    if (cat === "all") return t("allProducts");
    const p = PRODUCTS.find(x => x.category === cat);
    return lang === "hi" && p && p.categoryHi ? p.categoryHi : cat;
}

function toggleLanguage() {
    lang = lang === "en" ? "hi" : "en";
    localStorage.setItem("babaAttaLang", lang);
    applyLanguage();
}

function applyLanguage() {
    document.documentElement.lang = lang === "hi" ? "hi" : "en";
    document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.setAttribute("placeholder", t(el.dataset.i18nPh)); });
    document.querySelectorAll(".js-lang-toggle").forEach(btn => {
        btn.textContent = lang === "en" ? "हिंदी" : "English";
        btn.setAttribute("aria-label", lang === "en" ? "Switch to Hindi" : "Switch to English");
    });

    document.querySelectorAll("#review-rating option").forEach(opt => {
        const n = Number(opt.value);
        opt.textContent = "★".repeat(n) + "☆".repeat(5 - n) + " — " + t(n === 1 ? "starOne" : "starMany", { n });
    });

    updateAnnouncement();
    updateOpenStatus();
    updateDeliveryAreas();
    updateDeliveryInfo();
    buildCategories();
    renderProducts();
    fillSlots();
    renderReviews();
    renderFaq();
    renderCart();
    if (trackOrders) renderTrackOrders();
    if (document.getElementById("account-modal").classList.contains("open")) renderAccount();
}

/* =========================
   LINKS + OPEN STATUS + ANNOUNCEMENT
   ========================= */
function setupStaticLinks() {
    const wa = getSettings().whatsapp || "919415626558";
    document.querySelectorAll(".js-wa-link").forEach(a => { a.href = "https://wa.me/" + wa; });
}

function updateAnnouncement() {
    const el = document.getElementById("announcement");
    if (!el) return;
    const custom = (getSettings().announcement || "").trim();
    el.textContent = custom || t("annDefault");
}

function isShopOpen(now, s) {
    const days = Array.isArray(s.openDays) ? s.openDays : [0, 1, 2, 3, 4, 5, 6];
    if (days.length && !days.includes(now.getDay())) return false;
    const toMin = str => { const parts = String(str || "").split(":"); return (Number(parts[0]) || 0) * 60 + (Number(parts[1]) || 0); };
    const cur = now.getHours() * 60 + now.getMinutes();
    const open = toMin(s.openTime || "08:00");
    const close = toMin(s.closeTime || "20:00");
    if (close > open) return cur >= open && cur < close;
    return cur >= open || cur < close;
}

function formatTime(str) {
    const parts = String(str || "").split(":");
    let h = Number(parts[0]) || 0;
    const m = String(parts[1] || "00").padStart(2, "0");
    const suffix = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return `${h}:${m} ${suffix}`;
}

function updateOpenStatus() {
    const s = getSettings();
    const open = isShopOpen(new Date(), s);
    const labels = [document.getElementById("open-status"), document.getElementById("open-status-contact")];
    labels.forEach(el => {
        if (!el) return;
        el.textContent = open ? t("openNow") : t("closedNow");
        el.classList.toggle("open", open);
        el.classList.toggle("closed", !open);
    });
    const hoursEl = document.getElementById("shop-hours-text");
    if (hoursEl) hoursEl.textContent = `${formatTime(s.openTime)} – ${formatTime(s.closeTime)}`;
}

function updateDeliveryAreas() {
    const el = document.getElementById("delivery-areas-text");
    if (el) el.textContent = getSettings().deliveryAreas || "";
}

/* =========================
   DELIVERY AREA (10 km around the shop)
   ========================= */
function getShopLocation() {
    const s = getSettings() || {};
    const lat = Number(s.shopLat);
    const lng = Number(s.shopLng);
    const radius = Number(s.deliveryRadiusKm);
    return {
        lat: Number.isFinite(lat) ? lat : 25.3472651,
        lng: Number.isFinite(lng) ? lng : 83.0186074,
        radius: Number.isFinite(radius) && radius > 0 ? radius : 10
    };
}

function distanceKm(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const toRad = deg => deg * Math.PI / 180;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function updateDeliveryInfo() {
    const loc = getShopLocation();
    const title = document.getElementById("delivery-title");
    if (title) title.textContent = t("delTitle", { radius: loc.radius });
    const text = document.getElementById("delivery-text");
    if (text) text.textContent = t("delText", { radius: loc.radius });
    const legend = document.getElementById("delivery-legend-zone");
    if (legend) legend.textContent = t("delZone", { radius: loc.radius });
    paintDeliveryMessage("delivery-check-msg");
    paintDeliveryMessage("cart-delivery-msg");
}

function mapPinIcon(kind, emoji) {
    return L.divIcon({
        className: "map-pin " + kind,
        html: emoji,
        iconSize: [34, 34],
        iconAnchor: [17, 17],
        popupAnchor: [0, -16]
    });
}

function setupDeliveryZone() {
    const checkBtn = document.getElementById("check-delivery-btn");
    if (checkBtn) checkBtn.addEventListener("click", () => checkMyLocation("delivery-check-msg"));
    const cartBtn = document.getElementById("check-location-btn");
    if (cartBtn) cartBtn.addEventListener("click", () => checkMyLocation("cart-delivery-msg"));

    const mapEl = document.getElementById("delivery-map");
    const loc = getShopLocation();
    if (!mapEl || !window.L) {
        if (mapEl) mapEl.hidden = true;
        const fb = document.getElementById("delivery-map-fallback");
        if (fb) fb.hidden = false;
        return;
    }

    deliveryMap = L.map(mapEl, { scrollWheelZoom: false }).setView([loc.lat, loc.lng], 12);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "&copy; OpenStreetMap"
    }).addTo(deliveryMap);

    const circle = L.circle([loc.lat, loc.lng], {
        radius: loc.radius * 1000,
        color: "#b26b12",
        weight: 2,
        fillColor: "#e3a23a",
        fillOpacity: 0.22
    }).addTo(deliveryMap);

    deliveryShopMarker = L.marker([loc.lat, loc.lng], { icon: mapPinIcon("shop", "🌾") })
        .addTo(deliveryMap)
        .bindPopup(t("delShop"));
    deliveryMap.fitBounds(circle.getBounds(), { padding: [14, 14] });
}

function checkMyLocation(targetId) {
    const msg = document.getElementById(targetId);
    if (!msg) return;
    if (!navigator.geolocation) {
        setDeliveryMessage(targetId, t("locUnsupported"), "err");
        return;
    }
    setDeliveryMessage(targetId, t("locChecking"), "");
    navigator.geolocation.getCurrentPosition(position => {
        const loc = getShopLocation();
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        const km = distanceKm(loc.lat, loc.lng, lat, lng);
        const accuracy = Number(position.coords.accuracy) || 0;
        deliveryCheck = { km, within: km <= loc.radius, accurate: accuracy > 0 && accuracy <= 2000 };
        paintDeliveryMessage(targetId);
        showUserOnMap(lat, lng);
    }, error => {
        const key = error && error.code === 1 ? "locDenied" : (error && error.code === 3 ? "locTimeout" : "locUnavailable");
        setDeliveryMessage(targetId, t(key), "err");
    }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
}

function setDeliveryMessage(id, text, kind) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = text || "";
    el.className = "pincode-check" + (kind ? " " + kind : "");
}

function paintDeliveryMessage(targetId) {
    const el = document.getElementById(targetId);
    if (!el || !deliveryCheck) return;
    const loc = getShopLocation();
    const km = deliveryCheck.km.toFixed(1);
    if (deliveryCheck.within) {
        setDeliveryMessage(targetId, t("deliveryIn", { km, radius: loc.radius }), "ok");
    } else if (deliveryCheck.accurate) {
        setDeliveryMessage(targetId, t("deliveryOut", { km, radius: loc.radius }), "err");
    } else {
        setDeliveryMessage(targetId, t("deliveryOutSoft", { km, radius: loc.radius }), "warn");
    }
}

function showUserOnMap(lat, lng) {
    if (!deliveryMap || !window.L || !deliveryCheck) return;
    const loc = getShopLocation();
    if (deliveryUserMarker) deliveryMap.removeLayer(deliveryUserMarker);
    if (deliveryUserLine) deliveryMap.removeLayer(deliveryUserLine);

    deliveryUserMarker = L.marker([lat, lng], { icon: mapPinIcon("user", "📍") })
        .addTo(deliveryMap)
        .bindPopup(deliveryCheck.within
            ? t("deliveryIn", { km: deliveryCheck.km.toFixed(1), radius: loc.radius })
            : t("deliveryOut", { km: deliveryCheck.km.toFixed(1), radius: loc.radius }));
    deliveryUserLine = L.polyline([[loc.lat, loc.lng], [lat, lng]], {
        color: deliveryCheck.within ? "#238b45" : "#b03a3a",
        weight: 2,
        dashArray: "6 6"
    }).addTo(deliveryMap);

    const bounds = L.latLngBounds([[loc.lat, loc.lng], [lat, lng]]);
    deliveryMap.fitBounds(bounds, { padding: [30, 30], maxZoom: 14 });
}

/* =========================
   PRODUCTS
   ========================= */
function buildCategories() {
    const wrap = document.getElementById("category-chips");
    if (!wrap) return;

    const categories = ["all", ...([...new Set(PRODUCTS.map(p => p.category))].sort())];
    if (!categories.includes(activeCategory)) activeCategory = "all";

    wrap.innerHTML = categories.map(category => `
        <button type="button" class="chip${category === activeCategory ? " active" : ""}" data-category="${escapeAttr(category)}">
            ${escapeHTML(catLabel(category))}
        </button>
    `).join("");
}

function renderProducts() {
    const container = document.getElementById("product-container");
    if (!container) return;

    const query = document.getElementById("product-search").value.trim().toLowerCase();
    const sort = document.getElementById("sort-products").value;

    let products = PRODUCTS.filter(product => {
        const text = [product.name, product.nameHi || "", product.category, product.categoryHi || "", product.description, product.descriptionHi || ""].join(" ").toLowerCase();
        const matchesText = !query || text.includes(query);
        const matchesCategory = activeCategory === "all" || product.category === activeCategory;
        return matchesText && matchesCategory;
    });

    if (sort === "low") products.sort((a, b) => getStartingPrice(a) - getStartingPrice(b));
    if (sort === "high") products.sort((a, b) => getStartingPrice(b) - getStartingPrice(a));
    if (sort === "name") products.sort((a, b) => pName(a).localeCompare(pName(b)));

    container.innerHTML = products.map(product => createProductCard(product)).join("");
    document.getElementById("no-products").hidden = products.length !== 0;

    const countEl = document.getElementById("product-count");
    if (countEl) countEl.textContent = t("showing", { n: products.length, m: PRODUCTS.length });
}

function createProductCard(product) {
    const selected = selectedPrices[product.id] ?? product.prices.find(p => p.label === "1 KG") ?? product.prices[0];
    const name = pName(product);
    const out = product.stock === false;

    return `
        <article class="product-card${out ? " out-of-stock" : ""}">
            <div class="product-image-wrap">
                <span class="category-badge">${escapeHTML(catLabel(product.category))}</span>
                ${out ? `<span class="stock-badge">${escapeHTML(t("outOfStock"))}</span>` : ""}
                <img src="Images/${escapeAttr(product.image)}"
                     alt="${escapeAttr(name)}"
                     loading="lazy"
                     onerror="this.style.display='none'; this.nextElementSibling.style.display='grid'">
                <div class="image-fallback">🌾</div>
            </div>

            <div class="product-info">
                <h3>${escapeHTML(name)}</h3>
                <p>${escapeHTML(pDesc(product))}</p>

                <label class="sr-only" for="weight-${product.id}">Choose pack size</label>
                <select id="weight-${product.id}" class="weight-select"
                    onchange="selectProductPrice('${product.id}', this.value)">
                    ${product.prices.map(p =>
                        `<option value="${escapeAttr(p.label)}" ${p.label === selected.label ? "selected" : ""}>
                            ${escapeHTML(p.label)} - ₹${p.price}
                        </option>`
                    ).join("")}
                </select>

                <div class="product-bottom">
                    <strong class="product-price">₹<span id="price-${product.id}">${selected.price}</span></strong>
                    <button class="add-btn" type="button" ${out ? "disabled" : ""}
                        aria-label="${out ? "Out of stock" : "Add " + escapeAttr(name) + " to cart"}"
                        onclick="addProduct('${product.id}')"><span aria-hidden="true">+</span> ${escapeHTML(out ? t("outOfStock") : t("add"))}</button>
                </div>
            </div>
        </article>
    `;
}

function selectProductPrice(productId, label) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    const price = product.prices.find(p => p.label === label);
    if (!price) return;

    selectedPrices[productId] = price;
    const priceElement = document.getElementById(`price-${productId}`);
    if (priceElement) priceElement.textContent = price.price;
}

/* =========================
   CART
   ========================= */
function addProduct(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    if (product.stock === false) { showToast(t("outOfStock")); return; }

    const selected = selectedPrices[productId] ??
        product.prices.find(p => p.label === "1 KG") ?? product.prices[0];

    const cartKey = `${product.id}__${selected.label}`;
    const existing = cart.find(item => item.key === cartKey);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            key: cartKey,
            id: product.id,
            name: product.name,
            weight: selected.label,
            price: selected.price,
            qty: 1
        });
    }

    saveCart();
    renderCart();
    showToast(t("cartAddToast", { name: pName(product), label: selected.label }));
}

function itemDisplayName(item) {
    const p = PRODUCTS.find(x => x.id === item.id);
    return p ? pName(p) : item.name;
}

function getCoupon(code) {
    const c = String(code || "").trim().toUpperCase();
    if (!c) return null;
    const found = (DATA.coupons || []).find(x => String(x.code || "").toUpperCase() === c);
    if (found) return found;
    const s = getSettings();
    const refCode = String(s.referralCode || "REFER20").toUpperCase();
    if (c === refCode || /^BA[A-Z0-9]{4,6}$/.test(c)) {
        return { code: c, type: "flat", value: Number(s.referralDiscount) || 20, minOrder: 0, active: true, referral: true };
    }
    return null;
}

function getOffers() {
    const list = (DATA.coupons || []).filter(c => c.active !== false).map(c => Object.assign({}, c));
    const s = getSettings();
    if (Number(s.referralDiscount) > 0 && !list.some(c => c.referral)) {
        list.push({ code: String(s.referralCode || "REFER20").toUpperCase(), type: "flat", value: Number(s.referralDiscount) || 20, minOrder: 0, active: true, referral: true });
    }
    return list;
}

function describeCoupon(c) {
    if (c.referral) return t("referralCouponText", { n: c.value });
    const min = Number(c.minOrder) || 0;
    if (lang === "hi") {
        if (c.type === "delivery") return `₹${min}+ के ऑर्डर पर फ्री डिलीवरी`;
        if (c.type === "percent") return `₹${min}+ पर ${c.value}% छूट${c.maxDiscount ? ` (₹${c.maxDiscount} तक)` : ""}`;
        return `₹${min}+ के ऑर्डर पर ₹${c.value} छूट`;
    }
    if (c.type === "delivery") return `Free delivery on orders ₹${min}+`;
    if (c.type === "percent") return `${c.value}% off${c.maxDiscount ? ` up to ₹${c.maxDiscount}` : ""} on ₹${min}+`;
    return `₹${c.value} off on orders ₹${min}+`;
}

function computeTotals() {
    const s = getSettings();
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const coupon = getCoupon(appliedCoupon);
    let discount = 0;
    let couponOk = false;

    if (cart.length && coupon && coupon.active !== false && subtotal >= (Number(coupon.minOrder) || 0)) {
        if (coupon.type === "flat") discount = Math.min(Number(coupon.value) || 0, subtotal);
        if (coupon.type === "percent") {
            discount = Math.floor((subtotal * (Number(coupon.value) || 0)) / 100);
            if (coupon.maxDiscount) discount = Math.min(discount, Number(coupon.maxDiscount));
            discount = Math.min(discount, subtotal);
        }
        couponOk = true;
    }

    const pointValue = Number(s.pointValue) || 1;
    const afterCoupon = Math.max(0, subtotal - discount);
    let pointsUsed = 0;
    if (usePoints && cart.length) {
        const capRupees = Math.floor((afterCoupon * (Number(s.maxPointsPercent) || 10)) / 100);
        pointsUsed = Math.min(getPoints(), Math.floor(capRupees / pointValue));
    }
    const pointsValue = pointsUsed * pointValue;
    const payable = Math.max(0, afterCoupon - pointsValue);
    const freeByThreshold = payable >= (Number(s.freeDeliveryAbove) || 500);
    const freeByCoupon = couponOk && coupon.type === "delivery";
    const delivery = (!cart.length || freeByThreshold || freeByCoupon) ? 0 : (Number(s.deliveryCharge) || 0);
    const total = Math.max(0, payable + delivery);
    const pointsEarned = Math.floor(total / 100) * (Number(s.pointsPerHundred) || 1);

    return { subtotal, discount, coupon, couponOk, pointsUsed, pointsValue, delivery, total, pointsEarned, freeByCoupon, afterCoupon };
}

function maxUsablePoints(totals) {
    const s = getSettings();
    const pointValue = Number(s.pointValue) || 1;
    const capRupees = Math.floor((totals.afterCoupon * (Number(s.maxPointsPercent) || 10)) / 100);
    return Math.min(getPoints(), Math.floor(capRupees / pointValue));
}

function renderCart() {
    if (!document.getElementById("cart-items")) return;
    const container = document.getElementById("cart-items");
    const empty = document.getElementById("cart-empty");

    // A coupon that needed a higher cart value turns on by itself once the cart is big enough
    if (!appliedCoupon && pendingCoupon) {
        const pending = getCoupon(pendingCoupon);
        const sub = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
        if (pending && pending.active !== false && sub >= (Number(pending.minOrder) || 0)) {
            appliedCoupon = pendingCoupon;
            pendingCoupon = "";
            localStorage.setItem("babaAttaCoupon", appliedCoupon);
        }
    }

    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    let totals = computeTotals();
    if (usePoints && maxUsablePoints(totals) < 1) { usePoints = false; totals = computeTotals(); }

    const s = getSettings();
    const freeAbove = Number(s.freeDeliveryAbove) || 500;

    const countEl = document.getElementById("cart-count");
    countEl.textContent = totalQty;
    countEl.classList.remove("bump");
    void countEl.offsetWidth;
    if (totalQty > 0) countEl.classList.add("bump");

    const progress = document.getElementById("delivery-progress");
    if (progress) {
        progress.style.width = Math.min(100, freeAbove > 0 ? (totals.subtotal / freeAbove) * 100 : 100) + "%";
    }

    document.getElementById("cart-subtotal").textContent = totals.subtotal.toLocaleString("en-IN");
    document.getElementById("delivery-charge").textContent = totals.delivery === 0 ? t("free") : "₹" + totals.delivery;
    document.getElementById("cart-total").textContent = totals.total.toLocaleString("en-IN");

    const discountRow = document.getElementById("discount-row");
    discountRow.hidden = !(totals.discount > 0);
    document.getElementById("cart-discount").textContent = totals.discount.toLocaleString("en-IN");

    const pointsRow = document.getElementById("points-row");
    pointsRow.hidden = !(totals.pointsValue > 0);
    document.getElementById("cart-points").textContent = totals.pointsValue.toLocaleString("en-IN");

    const note = document.getElementById("delivery-note");
    if (note) {
        if (!cart.length) {
            note.textContent = t("deliveryNoteDefault", { n: freeAbove });
        } else if (totals.freeByCoupon || totals.delivery === 0) {
            note.textContent = totals.freeByCoupon ? t("deliveryCouponFree") : t("deliveryFreeUnlocked");
        } else {
            const remaining = Math.max(0, freeAbove - Math.max(0, totals.subtotal - totals.discount - totals.pointsValue));
            note.textContent = remaining > 0 ? t("deliveryAddMore", { n: remaining.toLocaleString("en-IN") }) : t("deliveryFreeUnlocked");
        }
    }

    empty.style.display = cart.length ? "none" : "block";

    container.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <div class="cart-item-top">
                <div>
                    <strong>${escapeHTML(itemDisplayName(item))}</strong>
                    <small>${escapeHTML(item.weight)} × ₹${item.price}</small>
                </div>
                <strong>₹${(item.price * item.qty).toLocaleString("en-IN")}</strong>
            </div>
            <div class="cart-controls">
                <button onclick="changeQty(${index}, -1)" aria-label="Decrease quantity">−</button>
                <span>${item.qty}</span>
                <button onclick="changeQty(${index}, 1)" aria-label="Increase quantity">+</button>
                <button class="remove-btn" onclick="removeItem(${index})">${escapeHTML(t("remove"))}</button>
            </div>
        </div>
    `).join("");

    const lastCart = loadJSON("babaAttaLastCart", null);
    const reorderBtn = document.getElementById("reorder-btn");
    if (reorderBtn) reorderBtn.hidden = !(Array.isArray(lastCart) && lastCart.length && !cart.length);

    renderCouponUI(totals);
    renderPointsUI(totals);
    renderPayment(totals);
}

function renderCouponUI(totals) {
    const input = document.getElementById("coupon-input");
    const msg = document.getElementById("coupon-msg");
    if (!input || !msg) return;

    if (document.activeElement !== input) input.value = appliedCoupon || pendingCoupon || "";

    msg.className = "coupon-msg";
    msg.textContent = "";

    const coupon = getCoupon(appliedCoupon);
    if (appliedCoupon) {
        if (!coupon || coupon.active === false) {
            msg.textContent = t("couponInvalid");
            msg.classList.add("err");
        } else if (cart.length && totals.subtotal < (Number(coupon.minOrder) || 0)) {
            msg.textContent = t("couponMin", { n: ((Number(coupon.minOrder) || 0) - totals.subtotal).toLocaleString("en-IN") });
            msg.classList.add("err");
        } else if (cart.length) {
            msg.textContent = t("couponApplied", { code: coupon.code });
            msg.classList.add("ok");
        }
    } else if (pendingCoupon) {
        const pending = getCoupon(pendingCoupon);
        if (!pending || pending.active === false) {
            msg.textContent = t("couponInvalid");
            msg.classList.add("err");
        } else {
            const need = (Number(pending.minOrder) || 0) - totals.subtotal;
            if (need > 0) {
                msg.textContent = t("couponMin", { n: need.toLocaleString("en-IN") });
                msg.classList.add("err");
            }
        }
    }

    const offersWrap = document.getElementById("offers-list");
    if (!offersWrap) return;
    const offers = getOffers();
    if (!offers.length) { offersWrap.innerHTML = ""; return; }

    offersWrap.innerHTML = `<span class="offers-title">${escapeHTML(t("offersTitle"))}</span>` + offers.map(c => {
        const applied = appliedCoupon && c.code.toUpperCase() === appliedCoupon.toUpperCase();
        return `<button type="button" class="offer-item" data-offer="${escapeAttr(c.code)}">
            <code>${escapeHTML(c.code)}</code>
            <span>${escapeHTML(applied ? t("offerApplied") : describeCoupon(c))}</span>
        </button>`;
    }).join("");
}

function renderPointsUI(totals) {
    const info = document.getElementById("points-info");
    const label = document.getElementById("use-points-label");
    const checkbox = document.getElementById("use-points");
    const text = document.getElementById("use-points-text");
    if (!info || !checkbox) return;

    const s = getSettings();
    const points = getPoints();
    const pointValue = Number(s.pointValue) || 1;

    info.textContent = points > 0
        ? t("pointsInfo", { n: points, v: (points * pointValue).toLocaleString("en-IN") })
        : t("pointsInfoZero");

    const usable = cart.length ? maxUsablePoints(totals) : 0;
    if (usable < 1) {
        usePoints = false;
        label.hidden = true;
        checkbox.checked = false;
        return;
    }

    label.hidden = false;
    checkbox.checked = usePoints;
    text.textContent = t("usePointsLabel", { n: usable, v: (usable * pointValue).toLocaleString("en-IN") });
}

function applyCoupon(codeValue) {
    const code = String(codeValue != null ? codeValue : valueOf("coupon-input")).trim().toUpperCase();
    if (!code) return;
    const coupon = getCoupon(code);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (!coupon || coupon.active === false) {
        pendingCoupon = "";
        renderCart();
        showToast(t("couponInvalid"));
        return;
    }
    if (subtotal < (Number(coupon.minOrder) || 0)) {
        pendingCoupon = code;
        renderCart();
        return;
    }

    appliedCoupon = code;
    pendingCoupon = "";
    localStorage.setItem("babaAttaCoupon", code);
    renderCart();
    showToast(t("couponApplied", { code }));
}

function removeCoupon() {
    appliedCoupon = "";
    pendingCoupon = "";
    localStorage.removeItem("babaAttaCoupon");
    renderCart();
}

function changeQty(index, delta) {
    if (!cart[index]) return;
    cart[index].qty += delta;
    if (cart[index].qty <= 0) cart.splice(index, 1);
    saveCart();
    renderCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    renderCart();
}

function clearCart() {
    if (!cart.length) return;
    if (!confirm(t("clearConfirm"))) return;
    cart = [];
    usePoints = false;
    pendingCoupon = "";
    paymentInfo = null;
    payStatus = null;
    saveCart();
    renderCart();
    showToast(t("cartCleared"));
}

function openCart() {
    document.getElementById("cart-section").classList.add("open");
    document.getElementById("cart-overlay").classList.add("open");
    document.body.classList.add("no-scroll");
    loadSavedAddress();
    renderCart();
}

function closeCart() {
    document.getElementById("cart-section").classList.remove("open");
    document.getElementById("cart-overlay").classList.remove("open");
    if (!document.getElementById("account-modal").classList.contains("open")) {
        document.body.classList.remove("no-scroll");
    }
}

function saveCart() {
    localStorage.setItem("babaAttaCart", JSON.stringify(cart));
}

/* =========================
   REFERRAL
   ========================= */
function handleReferralFromUrl() {
    let params;
    try { params = new URLSearchParams(window.location.search); } catch { return; }
    const ref = (params.get("ref") || "").trim().toUpperCase();
    if (!ref) return;
    localStorage.setItem("babaAttaRef", ref);
    if (!appliedCoupon) {
        appliedCoupon = ref;
        localStorage.setItem("babaAttaCoupon", ref);
        renderCart();
        showToast(t("referralApplied", { code: ref }));
    }
}

function getMyCode() {
    let code = localStorage.getItem("babaAttaMyCode");
    if (code && /^BA[A-Z0-9]{4}$/.test(code)) return code;
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let tail = "";
    for (let i = 0; i < 4; i++) tail += chars[Math.floor(Math.random() * chars.length)];
    code = "BA" + tail;
    localStorage.setItem("babaAttaMyCode", code);
    return code;
}

function pageUrl() {
    return location.href.split("#")[0].split("?")[0];
}

/* =========================
   ADDRESS + PINCODE CHECK
   ========================= */
function saveAddress() {
    const address = getAddress();
    if (!validateAddress(address)) return;
    if (isPincodeBlocked(address.pincode)) {
        showToast(t("pincodeNo"));
        checkPincodeDisplay();
        return;
    }
    localStorage.setItem("babaAttaDeliveryAddress", JSON.stringify(address));
    showAddressMessage(t("addressSaved"));
}

function loadSavedAddress() {
    const address = loadJSON("babaAttaDeliveryAddress", null);
    if (!address) return;

    setValue("customer-name", address.name);
    setValue("customer-phone", address.phone);
    setValue("customer-house", address.house);
    setValue("customer-area", address.area);
    setValue("customer-city", address.city);
    setValue("customer-pincode", address.pincode);

    showAddressMessage(t("addressLoaded"));
    checkPincodeDisplay();
}

function getAddress() {
    return {
        name: valueOf("customer-name"),
        phone: valueOf("customer-phone"),
        house: valueOf("customer-house"),
        area: valueOf("customer-area"),
        city: valueOf("customer-city"),
        pincode: valueOf("customer-pincode")
    };
}

function validateAddress(address) {
    if (Object.values(address).some(v => !v)) {
        showToast(t("fillAddress"));
        return false;
    }
    if (!/^[0-9]{10}$/.test(address.phone)) {
        showToast(t("validPhone"));
        return false;
    }
    if (!/^[0-9]{6}$/.test(address.pincode)) {
        showToast(t("validPincode"));
        return false;
    }
    return true;
}

function isPincodeBlocked(pincode) {
    const list = Array.isArray(DATA.pincodes) ? DATA.pincodes.map(String) : [];
    if (!list.length) return false;
    return !list.includes(String(pincode));
}

function checkPincodeDisplay() {
    const el = document.getElementById("pincode-check");
    if (!el) return;
    const pin = valueOf("customer-pincode");
    el.className = "pincode-check";
    if (!/^[0-9]{6}$/.test(pin)) { el.textContent = ""; return; }

    const list = Array.isArray(DATA.pincodes) ? DATA.pincodes : [];
    if (!list.length) {
        el.textContent = t("pincodeAll");
        el.classList.add("ok");
    } else if (list.map(String).includes(pin)) {
        el.textContent = t("pincodeOk");
        el.classList.add("ok");
    } else {
        el.textContent = t("pincodeNo");
        el.classList.add("err");
    }
}

function showAddressMessage(text) {
    const el = document.getElementById("address-saved");
    if (!el) return;
    el.textContent = text;
    el.style.display = "block";
    clearTimeout(showAddressMessage.timer);
    showAddressMessage.timer = setTimeout(() => { el.style.display = "none"; }, 3000);
}

/* =========================
   DELIVERY SLOT
   ========================= */
function fillSlots() {
    const sel = document.getElementById("delivery-slot");
    if (!sel) return;
    if (!SLOT_KEYS.some(([v]) => v === selectedSlot)) selectedSlot = "morning";
    sel.innerHTML = SLOT_KEYS.map(([value, key]) =>
        `<option value="${value}" ${value === selectedSlot ? "selected" : ""}>${escapeHTML(t(key))}</option>`
    ).join("");
}

function slotLabelEn(value) {
    const labels = {
        "morning": "Morning (8 AM - 12 PM)",
        "afternoon": "Afternoon (12 PM - 4 PM)",
        "evening": "Evening (4 PM - 8 PM)",
        "tomorrow-morning": "Tomorrow Morning (8 AM - 12 PM)",
        "tomorrow-evening": "Tomorrow Evening (4 PM - 8 PM)"
    };
    return labels[value] || labels.morning;
}

/* =========================
   PAYMENT (UPI + RAZORPAY)
   ========================= */
function getPaymentConfig() {
    const s = getSettings();
    const upiId = String(s.upiId || "").trim();
    const razorpayKeyId = String(s.razorpayKeyId || "").trim();
    return { upiId, upiName: s.upiName || "Baba Atta Chakki", razorpayKeyId, enabled: !!(upiId || razorpayKeyId) };
}

function buildUpiUrl(cfg, amount, app) {
    const params =
        `pa=${encodeURIComponent(cfg.upiId)}` +
        `&pn=${encodeURIComponent(cfg.upiName)}` +
        `&am=${encodeURIComponent(amount)}` +
        `&cu=INR` +
        `&tn=${encodeURIComponent("Baba Atta Chakki Order")}`;
    const bases = { gpay: "tez://upi/pay?", phonepe: "phonepe://pay?", paytm: "paytmmp://pay?" };
    return (bases[app] || "upi://pay?") + params;
}

function renderPayment(totals) {
    const cfg = getPaymentConfig();
    const onlineRadio = document.querySelector('input[name="payment"][value="online"]');
    const codRadio = document.querySelector('input[name="payment"][value="cod"]');
    const onlineOption = document.getElementById("online-option");
    const onlineNote = document.getElementById("online-note");
    const panel = document.getElementById("online-panel");
    if (!onlineRadio || !codRadio || !panel) return;

    onlineRadio.disabled = !cfg.enabled;
    onlineOption.classList.toggle("disabled", !cfg.enabled);
    if (onlineNote) {
        onlineNote.hidden = cfg.enabled;
        if (!cfg.enabled) onlineNote.textContent = t("onlineNotSet");
    }
    if (!cfg.enabled && selectedPayment === "online") selectedPayment = "cod";
    codRadio.checked = selectedPayment === "cod";
    onlineRadio.checked = selectedPayment === "online";

    const showOnline = selectedPayment === "online" && cfg.enabled;
    panel.hidden = !showOnline;
    if (!showOnline) return;

    if (paymentInfo && paymentInfo.amount !== totals.total) { paymentInfo = null; payStatus = null; }

    const amountEl = document.getElementById("pay-amount");
    if (amountEl) amountEl.textContent = totals.total.toLocaleString("en-IN");

    const upiSection = document.getElementById("upi-section");
    if (upiSection) upiSection.hidden = !cfg.upiId;

    const refLabel = panel.querySelector(".ref-label");
    const refInput = document.getElementById("payment-ref");
    if (refLabel) refLabel.style.display = cfg.upiId ? "" : "none";
    if (refInput) refInput.style.display = cfg.upiId ? "" : "none";

    const razorBtn = document.getElementById("pay-razorpay");
    if (razorBtn) razorBtn.hidden = !cfg.razorpayKeyId;

    if (cfg.upiId) {
        const upiApps = document.getElementById("upi-apps");
        if (upiApps) {
            const apps = [
                { id: "gpay", label: "Google Pay" },
                { id: "phonepe", label: "PhonePe" },
                { id: "paytm", label: "Paytm" },
                { id: "any", label: lang === "hi" ? "कोई भी UPI ऐप" : "Any UPI app" }
            ];
            upiApps.innerHTML = apps.map(a =>
                `<button type="button" class="upi-app-btn" onclick="payWithUpi('${a.id}')">${escapeHTML(a.label)}</button>`
            ).join("");
        }

        const qrImg = document.getElementById("upi-qr");
        const upiUrl = buildUpiUrl(cfg, totals.total, "any");
        const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=8&data=${encodeURIComponent(upiUrl)}`;
        if (qrImg && qrSrc !== lastQrUrl && totals.total > 0) {
            qrImg.src = qrSrc;
            lastQrUrl = qrSrc;
        }
        const upiText = document.getElementById("upi-id-text");
        if (upiText) upiText.textContent = cfg.upiId;
    }

    if (paymentInfo && refInput && paymentInfo.method === "razorpay") refInput.value = paymentInfo.ref;
    paintPayStatus();
}

function paintPayStatus() {
    const el = document.getElementById("pay-status");
    if (!el) return;
    el.className = "pay-status";
    if (paymentInfo) {
        el.textContent = t("paySuccess", { id: paymentInfo.ref });
    } else if (payStatus) {
        el.textContent = payStatus.text;
        if (payStatus.err) el.classList.add("err");
    } else {
        el.textContent = "";
    }
}

function payWithUpi(app) {
    const cfg = getPaymentConfig();
    const totals = computeTotals();
    if (!cfg.upiId) { showToast(t("onlineUnavailable")); return; }
    window.location.href = buildUpiUrl(cfg, totals.total, app);
    showToast(t("upiOpening"));
}

function loadScript(src) {
    return new Promise((resolve, reject) => {
        if (window.Razorpay) { resolve(); return; }
        const existing = document.querySelector(`script[src="${src}"]`);
        if (existing) {
            existing.addEventListener("load", resolve);
            existing.addEventListener("error", reject);
            return;
        }
        const script = document.createElement("script");
        script.src = src;
        script.onload = resolve;
        script.onerror = reject;
        document.body.appendChild(script);
    });
}

function payWithRazorpay() {
    const cfg = getPaymentConfig();
    const totals = computeTotals();
    if (!cfg.razorpayKeyId) { showToast(t("onlineUnavailable")); return; }
    if (totals.total <= 0) { showToast(t("cartEmptyToast")); return; }

    loadScript("https://checkout.razorpay.com/v1/checkout.js").then(() => {
        const options = {
            key: cfg.razorpayKeyId,
            amount: Math.round(totals.total * 100),
            currency: "INR",
            name: cfg.upiName,
            description: "Baba Atta Chakki order",
            prefill: { name: valueOf("customer-name"), contact: valueOf("customer-phone") },
            notes: { area: valueOf("customer-area"), pincode: valueOf("customer-pincode") },
            theme: { color: "#b26b12" },
            handler: function (response) {
                paymentInfo = { method: "razorpay", ref: response.razorpay_payment_id, amount: totals.total };
                payStatus = null;
                renderPayment(computeTotals());
                placeOrder();
            },
            modal: { ondismiss: function () { showToast(t("paymentCancelled")); } }
        };
        const rzp = new window.Razorpay(options);
        rzp.open();
    }).catch(() => showToast(t("onlineUnavailable")));
}

/* =========================
   PLACE ORDER
   ========================= */
function placeOrder() {
    if (!cart.length) { showToast(t("cartEmptyToast")); return; }

    const address = getAddress();
    if (!validateAddress(address)) return;

    if (isPincodeBlocked(address.pincode)) {
        checkPincodeDisplay();
        showToast(t("pincodeNo"));
        document.getElementById("customer-pincode").focus();
        return;
    }

    if (deliveryCheck && !deliveryCheck.within && deliveryCheck.accurate) {
        paintDeliveryMessage("cart-delivery-msg");
        const loc = getShopLocation();
        showToast(t("deliveryOutToast", { km: deliveryCheck.km.toFixed(1), radius: loc.radius }));
        const msgEl = document.getElementById("cart-delivery-msg");
        if (msgEl) msgEl.scrollIntoView({ block: "center", behavior: "smooth" });
        return;
    }

    const totals = computeTotals();
    const cfg = getPaymentConfig();
    let payment = { method: "cod", ref: "", status: "cod" };

    if (selectedPayment === "online") {
        if (!cfg.enabled) { showToast(t("onlineUnavailable")); return; }
        if (paymentInfo && paymentInfo.method === "razorpay") {
            payment = { method: "razorpay", ref: paymentInfo.ref, status: "paid" };
        } else if (cfg.upiId) {
            const ref = valueOf("payment-ref");
            if (ref.length < 6) {
                payStatus = { text: t("payRefNeeded"), err: true };
                paintPayStatus();
                showToast(t("payRefNeeded"));
                document.getElementById("payment-ref").focus();
                return;
            }
            payment = { method: "upi", ref, status: "paid" };
        } else {
            payStatus = { text: t("onlineUnavailable"), err: true };
            paintPayStatus();
            showToast(t("onlineUnavailable"));
            return;
        }
    }

    localStorage.setItem("babaAttaDeliveryAddress", JSON.stringify(address));

    const orderId = "BA" + Date.now().toString().slice(-8);
    const waNumber = getSettings().whatsapp || "919415626558";
    const referredBy = localStorage.getItem("babaAttaRef") || "";
    const now = new Date();

    const lines = [];
    lines.push("Hello, I want to place an order from Baba Atta Chakki.");
    lines.push("");
    lines.push("*Order ID:* " + orderId);
    lines.push("*Date:* " + now.toLocaleString("en-IN"));
    lines.push("");
    lines.push("*Products:*");
    cart.forEach(item => {
        const base = PRODUCTS.find(x => x.id === item.id);
        lines.push("- " + (base ? base.name : item.name) + " (" + item.weight + ") x " + item.qty + " = ₹" + (item.price * item.qty));
    });
    lines.push("");
    lines.push("Subtotal: ₹" + totals.subtotal);
    if (totals.discount > 0) lines.push("Coupon " + appliedCoupon + ": -₹" + totals.discount);
    if (totals.pointsValue > 0) lines.push("Loyalty points used: " + totals.pointsUsed + " (-₹" + totals.pointsValue + ")");
    lines.push("Delivery: " + (totals.delivery === 0 ? "FREE" : "₹" + totals.delivery));
    lines.push("*Grand Total: ₹" + totals.total + "*");
    lines.push("");
    if (payment.method === "cod") {
        lines.push("*Payment:* Cash on Delivery");
    } else if (payment.method === "razorpay") {
        lines.push("*Payment:* Online (Razorpay) - paid");
        lines.push("*Razorpay Payment ID:* " + payment.ref + " (please verify)");
    } else {
        lines.push("*Payment:* Online (UPI) - paid");
        lines.push("*UPI Ref / UTR:* " + payment.ref + " (please verify)");
    }
    lines.push("*Delivery Time:* " + slotLabelEn(selectedSlot));
    lines.push("");
    lines.push("*Delivery Address:*");
    lines.push("Name: " + address.name);
    lines.push("Mobile: " + address.phone);
    lines.push("Address: " + address.house + ", " + address.area);
    lines.push("City: " + address.city);
    lines.push("Pincode: " + address.pincode);
    if (referredBy) lines.push("Referred by: " + referredBy);
    if (totals.pointsEarned > 0) lines.push("Loyalty points to add: " + totals.pointsEarned);

    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    const waWin = window.open(waUrl, "_blank");

    // Save order history
    const order = {
        id: orderId,
        createdAt: now.toISOString(),
        items: cart.map(item => ({ id: item.id, name: item.name, weight: item.weight, price: item.price, qty: item.qty })),
        subtotal: totals.subtotal,
        discount: totals.discount,
        coupon: totals.discount > 0 ? appliedCoupon : "",
        pointsUsed: totals.pointsUsed,
        pointsValue: totals.pointsValue,
        pointsEarned: totals.pointsEarned,
        delivery: totals.delivery,
        total: totals.total,
        address,
        slot: slotLabelEn(selectedSlot),
        payment,
        referredBy,
        status: waWin ? "sent" : "placed"
    };
    const orders = getOrders();
    orders.unshift(order);
    localStorage.setItem("babaAttaOrders", JSON.stringify(orders.slice(0, 30)));

    // Send the order to the owner's Google Sheet (when set up)
    sendToSheet({ action: "place", order });
    const trackInputEl = document.getElementById("track-input");
    if (trackInputEl && getSheetUrl()) trackInputEl.value = orderId;

    // Save last order for quick reorder
    localStorage.setItem("babaAttaLastCart", JSON.stringify(order.items));

    // Update points
    setPoints(getPoints() - totals.pointsUsed + totals.pointsEarned);

    // Reset cart and offers
    cart = [];
    usePoints = false;
    appliedCoupon = "";
    pendingCoupon = "";
    paymentInfo = null;
    payStatus = null;
    selectedPayment = "cod";
    selectedSlot = "morning";
    localStorage.removeItem("babaAttaCoupon");
    saveCart();

    // Success panel
    const successText = document.getElementById("order-success-text");
    const payLine = payment.method === "cod"
        ? t("orderPayCod")
        : t("orderPayOnline", { ref: payment.ref });
    let html = `${escapeHTML(t("orderPrepared", { id: orderId, total: totals.total.toLocaleString("en-IN") }))}<br>${escapeHTML(payLine)}<br>${escapeHTML(t("orderNext"))}`;
    if (!waWin) {
        html += ` <a href="${escapeAttr(waUrl)}" target="_blank" rel="noopener" style="color:#b26b12;font-weight:800;text-decoration:underline">${escapeHTML(t("openWaLink"))}</a>`;
    }
    successText.innerHTML = html;

    const successSection = document.getElementById("order-success");
    successSection.hidden = false;
    closeCart();
    renderCart();
    successSection.scrollIntoView({ behavior: "smooth" });
    showToast(t("orderPrepared", { id: orderId, total: totals.total.toLocaleString("en-IN") }));
}

/* =========================
   REORDER
   ========================= */
function reorderItems(items) {
    if (!Array.isArray(items) || !items.length) { showToast(t("noLastOrder")); return false; }
    let added = 0;

    items.forEach(it => {
        const p = PRODUCTS.find(x => x.id === it.id);
        if (!p || p.stock === false) return;
        const pack = p.prices.find(pr => pr.label === it.weight);
        if (!pack) return;

        const key = `${p.id}__${pack.label}`;
        const qty = Math.max(1, Number(it.qty) || 1);
        const existing = cart.find(c => c.key === key);
        if (existing) existing.qty += qty;
        else cart.push({ key, id: p.id, name: p.name, weight: pack.label, price: pack.price, qty });
        added++;
    });

    if (!added) { showToast(t("noLastOrder")); return false; }
    saveCart();
    renderCart();
    showToast(t("lastOrderAdded"));
    return true;
}

function reorderLast() {
    const last = loadJSON("babaAttaLastCart", null);
    if (reorderItems(last)) openCart();
}

function reorderOrder(id) {
    const order = getOrders().find(o => o.id === id);
    if (order && reorderItems(order.items)) {
        closeAccount();
        openCart();
    }
}

/* =========================
   ACCOUNT
   ========================= */
function openAccount() {
    renderAccount();
    document.getElementById("account-modal").classList.add("open");
    document.body.classList.add("no-scroll");
}

function closeAccount() {
    document.getElementById("account-modal").classList.remove("open");
    if (!document.getElementById("cart-section").classList.contains("open")) {
        document.body.classList.remove("no-scroll");
    }
}

function editAddressFromAccount() {
    closeAccount();
    openCart();
    setTimeout(() => { const el = document.getElementById("customer-name"); if (el) el.focus(); }, 300);
}

const STATUS_STEPS = ["new", "confirmed", "grinding", "out", "delivered"];

function statusKey(raw) {
    const map = {
        placed: "new", sent: "new", new: "new", confirmed: "confirmed", grinding: "grinding",
        out: "out", "out for delivery": "out", delivered: "delivered", cancelled: "cancelled", canceled: "cancelled"
    };
    return map[String(raw || "new").trim().toLowerCase()] || "new";
}

function renderSteps(status) {
    const key = statusKey(status);
    if (key === "cancelled") {
        return `<span class="acc-step cancel">${escapeHTML(t("stepCancelled"))}</span>`;
    }
    const idx = Math.max(0, STATUS_STEPS.indexOf(key));
    const keys = { new: "stepNew", confirmed: "stepConfirmed", grinding: "stepGrinding", out: "stepOut", delivered: "stepDelivered" };
    return STATUS_STEPS.map((s, i) =>
        `<span class="acc-step${i <= idx ? " done" : ""}">${escapeHTML(t(keys[s]))}</span>`
    ).join("");
}

/* =========================
   TRACK ORDER (reads status from the owner's Google Sheet)
   ========================= */
function setupTracking() {
    const on = !!getSheetUrl();
    const section = document.getElementById("track");
    if (section) section.hidden = !on;
    document.querySelectorAll(".js-track-link").forEach(el => { el.hidden = !on; });
    const successBtn = document.getElementById("track-success-btn");
    if (successBtn) successBtn.hidden = !on;
    if (!on) return;

    const form = document.getElementById("track-form");
    if (form) form.addEventListener("submit", event => { event.preventDefault(); trackOrder(); });
    flushPendingSheet();
}

function setTrackMsg(text, err) {
    const el = document.getElementById("track-msg");
    if (!el) return;
    el.textContent = text || "";
    el.className = "track-msg" + (text ? (err ? " err" : "") : "");
}

function trackOrder() {
    const input = document.getElementById("track-input");
    const q = input ? input.value.trim() : "";
    const wrap = document.getElementById("track-results");
    if (q.length < 4) { setTrackMsg(t("trackNoNumber"), true); return; }
    if (!getSheetUrl()) { setTrackMsg(t("trackNoSheet"), true); return; }

    trackOrders = null;
    if (wrap) wrap.innerHTML = "";
    setTrackMsg(t("trackSearching"), false);
    const btn = document.getElementById("track-btn");
    if (btn) btn.disabled = true;

    const base = getSheetUrl();
    const url = base + (base.indexOf("?") >= 0 ? "&" : "?") + "action=track&q=" + encodeURIComponent(q);
    fetch(url)
        .then(res => res.text())
        .then(text => {
            let data = null;
            try { data = JSON.parse(text); } catch { data = null; }
            if (!data || data.ok !== true) throw new Error("bad reply");
            const orders = Array.isArray(data.orders) ? data.orders : [];
            if (!orders.length) { setTrackMsg(t("trackNotFound"), true); return; }
            trackOrders = orders;
            setTrackMsg("", false);
            renderTrackOrders();
        })
        .catch(() => setTrackMsg(t("trackError"), true))
        .then(() => { if (btn) btn.disabled = false; });
}

function renderTrackOrders() {
    const wrap = document.getElementById("track-results");
    if (!wrap) return;
    if (!Array.isArray(trackOrders) || !trackOrders.length) { wrap.innerHTML = ""; return; }
    wrap.innerHTML = trackOrders.map(o => `
        <div class="track-card">
            <div class="track-top">
                <div><strong>${escapeHTML(t("trackOrderTitle", { id: o.id }))}</strong><small>${escapeHTML(o.createdAt || "")}${o.name ? " · " + escapeHTML(o.name) : ""}</small></div>
                <span class="track-total">${escapeHTML(t("trackTotal", { total: Number(o.total || 0).toLocaleString("en-IN") }))}</span>
            </div>
            <div class="acc-steps">${renderSteps(o.status)}</div>
            ${o.items ? `<div class="track-line"><strong>${escapeHTML(t("trackItems"))}:</strong> ${escapeHTML(o.items)}</div>` : ""}
            ${o.slot ? `<div class="track-line"><strong>${escapeHTML(t("trackSlot"))}:</strong> ${escapeHTML(o.slot)}</div>` : ""}
            ${o.paymentMode ? `<div class="track-line"><strong>${escapeHTML(t("trackPay"))}:</strong> ${escapeHTML(o.paymentMode)}${o.paymentStatus ? " · " + escapeHTML(o.paymentStatus) : ""}</div>` : ""}
            ${o.updatedAt ? `<div class="track-line muted">${escapeHTML(t("trackUpdated", { date: o.updatedAt }))}</div>` : ""}
        </div>
    `).join("");
}

function trackLastOrder() {
    const section = document.getElementById("track");
    if (!section || section.hidden) return;
    const orders = getOrders();
    const input = document.getElementById("track-input");
    if (input && orders.length) input.value = orders[0].id;
    section.scrollIntoView({ behavior: "smooth" });
    trackOrder();
}

function formatDate(iso) {
    try {
        return new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
    } catch { return ""; }
}

function renderAccount() {
    const body = document.getElementById("account-body");
    if (!body) return;

    const s = getSettings();
    const address = loadJSON("babaAttaDeliveryAddress", null);
    const points = getPoints();
    const pointValue = Number(s.pointValue) || 1;
    const myCode = getMyCode();
    const orders = getOrders();
    const bookings = getBookings();

    let html = "";

    // Profile
    html += `<div class="acc-section">
        <h3>${escapeHTML(t("accProfileTitle"))}</h3>
        ${address ? `
            <p class="acc-profile-line"><strong>${escapeHTML(address.name)}</strong> · ${escapeHTML(address.phone)}<br>
            ${escapeHTML(address.house)}, ${escapeHTML(address.area)}, ${escapeHTML(address.city)} – ${escapeHTML(address.pincode)}</p>
            <div class="acc-actions"><button type="button" class="acc-btn ghost" onclick="editAddressFromAccount()">${escapeHTML(t("accEditCart"))}</button></div>
        ` : `
            <p class="acc-muted">${escapeHTML(t("accNoProfile"))}</p>
            <div class="acc-actions"><button type="button" class="acc-btn ghost" onclick="editAddressFromAccount()">${escapeHTML(t("accEditCart"))}</button></div>
        `}
    </div>`;

    // Points
    html += `<div class="acc-section">
        <h3>${escapeHTML(t("accPointsTitle"))}</h3>
        <div class="acc-points-big"><strong>${points}</strong><span>${escapeHTML(t("accPointsBig", { n: points }).replace(points + " ", ""))} · ${escapeHTML(t("accPointsWorth", { v: (points * pointValue).toLocaleString("en-IN") }))}</span></div>
        <p class="acc-muted">${escapeHTML(t("accPointsNote"))}</p>
    </div>`;

    // Referral
    html += `<div class="acc-section">
        <h3>${escapeHTML(t("accReferralTitle"))}</h3>
        <p>${escapeHTML(t("accReferralText", { n: Number(s.referralDiscount) || 20 }))}</p>
        <div class="acc-code-box">
            <span class="acc-code" id="my-ref-code">${escapeHTML(myCode)}</span>
            <button type="button" class="acc-btn" onclick="copyReferral()">${escapeHTML(t("accCopyCode"))}</button>
            <button type="button" class="acc-btn green" onclick="shareReferral()">${escapeHTML(t("accShareWa"))}</button>
        </div>
    </div>`;

    // Orders
    html += `<div class="acc-section">
        <h3>${escapeHTML(t("accOrdersTitle"))}</h3>
        ${orders.length ? orders.map(o => `
            <div class="acc-order">
                <div class="acc-order-top">
                    <div><strong>${escapeHTML(t("accOrderLabel", { id: o.id }))}</strong><small>${escapeHTML(formatDate(o.createdAt))}</small></div>
                    <span class="acc-order-total">₹${Number(o.total || 0).toLocaleString("en-IN")}</span>
                </div>
                <div class="acc-order-items">${(o.items || []).map(it => {
                    const p = PRODUCTS.find(x => x.id === it.id);
                    return escapeHTML((p ? pName(p) : it.name) + " (" + it.weight + ") × " + it.qty);
                }).join(", ")}</div>
                <div class="acc-order-pay">${escapeHTML(o.payment && o.payment.method !== "cod" ? t("payOnlineShort") + (o.payment.ref ? " · " + t("payRefShort") + ": " + o.payment.ref : "") : t("payCodShort"))}</div>
                <div class="acc-steps">${renderSteps(o.status)}</div>
                ${o.status !== "cancelled" ? `<button type="button" class="acc-btn green" onclick="reorderOrder('${escapeAttr(o.id)}')">🔁 ${escapeHTML(t("accReorder"))}</button>` : ""}
            </div>
        `).join("") : `<p class="acc-muted">${escapeHTML(t("accNoOrders"))}</p>`}
    </div>`;

    // Bookings
    html += `<div class="acc-section">
        <h3>${escapeHTML(t("accBookingsTitle"))}</h3>
        ${bookings.length ? bookings.map(b => `
            <div class="acc-booking">
                <strong>${escapeHTML(b.type === "grind" ? t("accBookingGrind") : t("accBookingBulk"))}</strong> · ${escapeHTML(b.date || "")} · ${escapeHTML(b.slot || "")}<br>
                ${escapeHTML(b.type === "grind" ? t("accKg", { n: b.kg || 0 }) : (b.need || ""))}${b.notes ? " · " + escapeHTML(b.notes) : ""}
            </div>
        `).join("") : `<p class="acc-muted">${escapeHTML(t("accNoBookings"))}</p>`}
    </div>`;

    // Quick actions
    html += `<div class="acc-section">
        <div class="acc-actions" style="margin-top:0">
            <button type="button" class="acc-btn ghost" onclick="shareShop()">📤 ${escapeHTML(t("accShareShop"))}</button>
            <button type="button" class="acc-btn ghost" onclick="downloadPriceList()">📄 ${escapeHTML(t("accPriceList"))}</button>
        </div>
    </div>`;

    body.innerHTML = html;

    // Keep the modal close action available
    document.getElementById("close-account").onclick = closeAccount;
}

function copyReferral() {
    copyText(getMyCode(), t("accCopied"));
}

function shareReferral() {
    const s = getSettings();
    const code = getMyCode();
    const text = t("accShareText", { code, n: Number(s.referralDiscount) || 20 });
    const url = pageUrl() + "?ref=" + encodeURIComponent(code);
    const wa = s.whatsapp || "";
    window.open("https://wa.me/?text=" + encodeURIComponent(text + "\n" + url), "_blank");
}

/* =========================
   SHARE + PRICE LIST
   ========================= */
function shareShop() {
    const url = pageUrl();
    const text = t("shareShopText");
    if (navigator.share) {
        navigator.share({ title: "Baba Atta Chakki", text, url }).catch(() => {});
    } else {
        window.open("https://wa.me/?text=" + encodeURIComponent(text + "\n" + url), "_blank");
    }
}

function downloadPriceList() {
    const s = getSettings();
    const freeAbove = Number(s.freeDeliveryAbove) || 500;
    const charge = Number(s.deliveryCharge) || 0;
    const rows = [];
    PRODUCTS.forEach(p => {
        p.prices.forEach(pack => {
            rows.push(`<tr><td>${escapeHTML(pName(p))}</td><td>${escapeHTML(pack.label)}</td><td>₹${pack.price}</td></tr>`);
        });
    });
    const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${escapeHTML(t("plTitle"))}</title>
<style>
    body{font-family:Arial,Helvetica,sans-serif;color:#2b1a10;max-width:760px;margin:24px auto;padding:0 16px}
    h1{font-family:Georgia,serif;color:#2b1a10;margin-bottom:4px}
    .sub{color:#7a6a5e;font-size:13px;margin-bottom:16px;line-height:1.5}
    table{width:100%;border-collapse:collapse;margin:14px 0}
    th,td{border:1px solid #eadfcd;padding:8px 10px;text-align:left;font-size:13.5px}
    th{background:#2b1a10;color:#fff;font-size:12.5px}
    tr:nth-child(even) td{background:#fdf8ef}
    td:last-child,th:last-child{text-align:right}
    .note{font-size:13px;color:#5b4a3c;line-height:1.6;margin-top:12px}
    button{background:#e3a23a;border:0;color:#2b1a10;font-weight:bold;padding:10px 18px;border-radius:999px;cursor:pointer;margin-top:12px;font-size:14px}
    @media print{button{display:none}}
</style>
</head>
<body>
<h1>Baba Atta Chakki</h1>
<div class="sub">Mahabir Nagar Colony, Sonatalab, Daniyalpur<br>WhatsApp / Call: 94156 26558 · 94503 26864</div>
<table>
<thead><tr><th>${escapeHTML(t("plProduct"))}</th><th>${escapeHTML(t("plPack"))}</th><th>${escapeHTML(t("plPrice"))}</th></tr></thead>
<tbody>${rows.join("")}</tbody>
</table>
<p class="note">${escapeHTML(t("plDelivery", { charge: "₹" + charge, free: freeAbove }))}<br>${escapeHTML(t("plNote"))}</p>
<button onclick="window.print()">${escapeHTML(t("plPrint"))}</button>
</body>
</html>`;
    downloadFile("Baba-Atta-Chakki-Price-List.html", html, "text/html");
}

function downloadFile(filename, content, type) {
    const blob = new Blob([content], { type: type + ";charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
}

/* =========================
   SERVICE FORMS (GRIND / BULK)
   ========================= */
function fillDates() {
    const today = new Date();
    const iso = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0");
    ["grind-date", "bulk-date"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.min = iso;
    });
}

function setFormMsg(id, text, ok) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = text || "";
    el.className = "form-msg" + (text ? (ok ? " ok" : " err") : "");
}

function handleServiceForm(kind) {
    return function (event) {
        event.preventDefault();
        const isGrind = kind === "grind";
        const prefix = isGrind ? "grind" : "bulk";
        const msgId = prefix + "-msg";
        const name = valueOf(prefix + "-name");
        const phone = valueOf(prefix + "-phone");
        const date = valueOf(prefix + "-date");
        const slot = valueOf(prefix + "-slot") || slotLabelEn("morning");
        const notes = valueOf(prefix + "-notes");
        const kg = isGrind ? Number(valueOf("grind-kg")) : 0;
        const need = isGrind ? "" : valueOf("bulk-need");

        const fail = key => { setFormMsg(msgId, t(key), false); showToast(t(key)); };

        if (name.length < 2) return fail("errName");
        if (!/^[0-9]{10}$/.test(phone)) return fail("errPhone");
        if (isGrind) {
            if (!(kg >= 1)) return fail("errKg");
            if (!date || date < (document.getElementById("grind-date").min || "")) return fail("errDate");
        } else {
            if (need.length < 2) return fail("errNeed");
        }

        const now = new Date();
        const bookingId = "BK" + Date.now().toString().slice(-6);
        const lines = [];
        if (isGrind) {
            lines.push("Hello Baba Atta Chakki, I want to book wheat grinding.");
            lines.push("");
            lines.push("*Booking ID:* " + bookingId);
            lines.push("Name: " + name);
            lines.push("Mobile: " + phone);
            lines.push("Wheat: " + kg + " kg");
            lines.push("Date: " + date);
            lines.push("Time: " + slot);
        } else {
            lines.push("Hello Baba Atta Chakki, I have a bulk order enquiry.");
            lines.push("");
            lines.push("*Enquiry ID:* " + bookingId);
            lines.push("Name: " + name);
            lines.push("Mobile: " + phone);
            lines.push("Requirement: " + need);
            if (date) lines.push("Date: " + date);
            lines.push("Time: " + slot);
        }
        if (notes) lines.push("Notes: " + notes);

        const waNumber = getSettings().whatsapp || "919415626558";
        window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank");

        const booking = {
            id: bookingId,
            type: kind,
            name,
            phone,
            kg: isGrind ? kg : "",
            need: isGrind ? "" : need,
            date: date || "",
            slot,
            notes,
            createdAt: now.toISOString()
        };
        const bookings = getBookings();
        bookings.unshift(booking);
        localStorage.setItem("babaAttaBookings", JSON.stringify(bookings.slice(0, 30)));
        sendToSheet({ action: "booking", booking });

        setFormMsg(msgId, t("formSuccess"), true);
        showToast(t("formSuccess"));
    };
}

/* =========================
   FAQ
   ========================= */
function renderFaq() {
    const wrap = document.getElementById("faq-list");
    if (!wrap) return;

    const s = getSettings();
    const areas = s.deliveryAreas || "";
    const free = Number(s.freeDeliveryAbove) || 500;
    const charge = Number(s.deliveryCharge) || 0;

    const items = [];
    for (let i = 1; i <= 7; i++) {
        const q = (I18N[lang] && I18N[lang]["faq" + i + "q"]) || I18N.en["faq" + i + "q"];
        const a = ((I18N[lang] && I18N[lang]["faq" + i + "a"]) || I18N.en["faq" + i + "a"])
            .split("{areas}").join(areas)
            .split("{free}").join(String(free))
            .split("{charge}").join("₹" + charge);
        items.push({ q, a });
    }

    wrap.innerHTML = items.map(item => `
        <details class="faq-item">
            <summary>${escapeHTML(item.q)}</summary>
            <p>${escapeHTML(item.a)}</p>
        </details>
    `).join("");
}

/* =========================
   REVIEWS
   ========================= */
function loadLocalReviews() {
    const list = loadJSON("babaAttaReviews", []);
    return Array.isArray(list) ? list : [];
}

function loadPublishedReviews() {
    if (Array.isArray(DATA.reviews)) return DATA.reviews;
    return DEFAULT_REVIEWS;
}

function renderReviews() {
    const container = document.getElementById("reviews-list");
    if (!container) return;
    const reviews = [...loadLocalReviews(), ...loadPublishedReviews()];

    container.innerHTML = reviews.map(review => `
        <article class="review-card">
            <div class="review-top">
                <strong>${escapeHTML(review.name)}</strong>
                <span class="stars">${"★".repeat(Number(review.rating))}${"☆".repeat(5 - Number(review.rating))}</span>
            </div>
            <p>${escapeHTML(review.text)}</p>
            <small>${escapeHTML(t("revCustomer"))}</small>
            ${review.reply ? `<div class="review-reply"><strong>${escapeHTML(t("ownerReply"))}</strong><p>${escapeHTML(review.reply)}</p></div>` : ""}
        </article>
    `).join("");
}

function submitReview() {
    const name = document.getElementById("review-name").value.trim();
    const rating = Number(document.getElementById("review-rating").value);
    const text = document.getElementById("review-text").value.trim();

    if (!name || !text) {
        showToast(t("revError"));
        return;
    }

    const reviews = loadLocalReviews();
    const published = loadPublishedReviews().slice(0, 12);
    reviews.unshift({ name, rating, text });
    localStorage.setItem("babaAttaReviews", JSON.stringify(reviews.slice(0, Math.max(0, 12 - published.length) || 12)));

    document.getElementById("review-name").value = "";
    document.getElementById("review-text").value = "";
    renderReviews();
    showToast(t("revThanks"));
}

/* =========================
   EVENTS
   ========================= */
function setupEvents() {
    document.getElementById("product-search").addEventListener("input", renderProducts);
    document.getElementById("sort-products").addEventListener("change", renderProducts);

    document.getElementById("category-chips").addEventListener("click", event => {
        const chip = event.target.closest(".chip");
        if (!chip) return;
        activeCategory = chip.dataset.category;
        document.querySelectorAll("#category-chips .chip").forEach(c => c.classList.toggle("active", c === chip));
        renderProducts();
    });

    document.getElementById("cart-trigger").addEventListener("click", openCart);
    document.getElementById("close-cart").addEventListener("click", closeCart);
    document.getElementById("cart-overlay").addEventListener("click", closeCart);

    document.getElementById("save-address").addEventListener("click", saveAddress);
    document.getElementById("place-order").addEventListener("click", placeOrder);
    document.getElementById("clear-cart").addEventListener("click", clearCart);
    document.getElementById("customer-pincode").addEventListener("input", checkPincodeDisplay);
    document.getElementById("reorder-btn").addEventListener("click", reorderLast);

    document.getElementById("coupon-input").addEventListener("keydown", e => {
        if (e.key === "Enter") { e.preventDefault(); applyCoupon(); }
    });
    document.getElementById("apply-coupon").addEventListener("click", () => applyCoupon());
    document.getElementById("offers-list").addEventListener("click", event => {
        const btn = event.target.closest(".offer-item");
        if (!btn) return;
        const code = btn.dataset.offer;
        if (appliedCoupon && appliedCoupon.toUpperCase() === code.toUpperCase()) removeCoupon();
        else { document.getElementById("coupon-input").value = code; applyCoupon(code); }
    });

    document.getElementById("use-points").addEventListener("change", e => {
        usePoints = e.target.checked;
        renderCart();
    });

    document.querySelectorAll('input[name="payment"]').forEach(radio => {
        radio.addEventListener("change", e => {
            selectedPayment = e.target.value;
            payStatus = null;
            renderCart();
        });
    });

    document.getElementById("delivery-slot").addEventListener("change", e => {
        selectedSlot = e.target.value;
    });

    document.getElementById("copy-upi").addEventListener("click", () => {
        const cfg = getPaymentConfig();
        if (cfg.upiId) copyText(cfg.upiId, t("upiCopied"));
    });
    document.getElementById("pay-razorpay").addEventListener("click", payWithRazorpay);
    document.getElementById("payment-ref").addEventListener("input", () => {
        if (payStatus) { payStatus = null; paintPayStatus(); }
    });

    document.getElementById("account-btn").addEventListener("click", openAccount);
    document.getElementById("close-account").addEventListener("click", closeAccount);
    document.getElementById("account-modal").addEventListener("click", event => {
        if (event.target === event.currentTarget) closeAccount();
    });

    document.getElementById("submit-review").addEventListener("click", submitReview);

    document.querySelectorAll(".js-lang-toggle").forEach(btn => btn.addEventListener("click", toggleLanguage));

    document.getElementById("share-btn").addEventListener("click", shareShop);
    document.getElementById("price-list-btn").addEventListener("click", downloadPriceList);

    document.getElementById("continue-shopping").addEventListener("click", () => {
        document.getElementById("order-success").hidden = true;
        document.getElementById("products").scrollIntoView({ behavior: "smooth" });
    });
    document.getElementById("view-orders-btn").addEventListener("click", openAccount);
    document.getElementById("track-success-btn").addEventListener("click", trackLastOrder);

    document.getElementById("grind-form").addEventListener("submit", handleServiceForm("grind"));
    document.getElementById("bulk-form").addEventListener("submit", handleServiceForm("bulk"));

    document.addEventListener("keydown", e => {
        if (e.key === "Escape") {
            closeCart();
            closeMobileNav();
            closeAccount();
        }
    });
}

/* =========================
   TOAST + UTILITIES
   ========================= */
function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "mini-toast";
    toast.textContent = `✓ ${message}`;
    document.getElementById("toast-container").appendChild(toast);
    setTimeout(() => toast.remove(), 2200);
}

function loadJSON(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch {
        return fallback;
    }
}

function valueOf(id) {
    const el = document.getElementById(id);
    return el ? String(el.value).trim() : "";
}

function setValue(id, value) {
    const el = document.getElementById(id);
    if (el) el.value = value || "";
}

function getStartingPrice(product) {
    return product.prices[0]?.price ?? 0;
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    }[char]));
}

function escapeAttr(value) {
    return escapeHTML(value);
}

function copyText(text, successMsg) {
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
    } else {
        fallbackCopy(text, successMsg);
    }
}

function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); showToast(successMsg); } catch { /* ignore */ }
    ta.remove();
}

/* ================================
   OWNER'S NOTE POPUP
================================ */
function openOwnerNote() {
    const modal = document.getElementById("ownerNoteModal");
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
}

function closeOwnerNote() {
    const modal = document.getElementById("ownerNoteModal");
    modal.style.display = "none";
    document.body.style.overflow = "";
}

window.addEventListener("click", function (event) {
    const modal = document.getElementById("ownerNoteModal");
    if (event.target === modal) closeOwnerNote();
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeOwnerNote();
});

/* ================================
   MOBILE NAV, HEADER & REVEAL
================================ */
function setupMobileNav() {
    const toggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("main-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");
        toggle.classList.toggle("open", isOpen);
        toggle.setAttribute("aria-expanded", String(isOpen));
        toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMobileNav));
}

function closeMobileNav() {
    const toggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("main-nav");
    if (!nav) return;
    nav.classList.remove("open");
    if (toggle) {
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
    }
}

function setupHeaderEffects() {
    const header = document.getElementById("site-header");
    if (!header) return;

    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const links = [...document.querySelectorAll('nav a[href^="#"]')];
    const sections = links
        .map(link => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);

    if (!("IntersectionObserver" in window) || !sections.length) return;

    const navObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            links.forEach(link => {
                link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
            });
        });
    }, { rootMargin: "-45% 0px -50% 0px" });

    sections.forEach(section => navObserver.observe(section));
}

function setupReveal() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window)) return;

    const targets = document.querySelectorAll(
        ".section-heading, .why-grid article, .service-card, .faq-item, .owner-note-inner, .review-form-card, .contact-card, .delivery-map-card, .delivery-check-card"
    );
    if (!targets.length) return;

    targets.forEach(el => el.classList.add("reveal"));

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    targets.forEach(el => observer.observe(el));
}
