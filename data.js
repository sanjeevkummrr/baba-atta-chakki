/*
 * BABA ATTA CHAKKI - BASE DATA
 * Products, default settings, coupons and delivery info.
 * The owner can change settings from admin.html (exports shop-data.js).
 */

window.BABA_PRODUCTS = [
    {
        id: "mp-sarbati",
        name: "MP Sarbati Wheat Atta",
        nameHi: "MP सरबती गेहूँ आटा",
        category: "Wheat Atta",
        categoryHi: "गेहूँ आटा",
        image: "mp-sarbati.jpg",
        description: "Premium MP Sarbati wheat flour.",
        descriptionHi: "बढ़िया MP सरबती गेहूँ का आटा।",
        prices: [
            { label: "250 GM", price: 15 }, { label: "500 GM", price: 28 },
            { label: "1 KG", price: 50 }, { label: "2 KG", price: 98 },
            { label: "5 KG", price: 240 }, { label: "10 KG", price: 470 }
        ]
    },
    {
        id: "wheat-atta",
        name: "Wheat Atta",
        nameHi: "गेहूँ का आटा",
        category: "Wheat Atta",
        categoryHi: "गेहूँ आटा",
        image: "wheat-atta.jpg",
        description: "Everyday fresh wheat atta.",
        descriptionHi: "रोज़ के लिए ताज़ा गेहूँ का आटा।",
        prices: [
            { label: "250 GM", price: 15 }, { label: "500 GM", price: 28 },
            { label: "1 KG", price: 50 }, { label: "2 KG", price: 98 },
            { label: "5 KG", price: 240 }, { label: "10 KG", price: 470 }
        ]
    },
    {
        id: "multigrain",
        name: "Multi Grain Atta",
        nameHi: "मल्टी ग्रेन आटा",
        category: "Special Atta",
        categoryHi: "स्पेशल आटा",
        image: "multigrain-atta.jpg",
        description: "A wholesome multi-grain flour blend.",
        descriptionHi: "कई अनाजों का पौष्टिक आटा।",
        prices: [
            { label: "250 GM", price: 30 }, { label: "500 GM", price: 55 },
            { label: "1 KG", price: 100 }, { label: "2 KG", price: 195 },
            { label: "5 KG", price: 480 }, { label: "10 KG", price: 950 }
        ]
    },
    {
        id: "chana-sattu",
        name: "Chana Sattu",
        nameHi: "चना सत्तू",
        category: "Sattu",
        categoryHi: "सत्तू",
        image: "chana-sattu.jpg",
        description: "Roasted chana sattu for traditional drinks and recipes.",
        descriptionHi: "पारंपरिक पेय और रेसिपी के लिए भुना चना सत्तू।",
        prices: [
            { label: "250 GM", price: 40 }, { label: "500 GM", price: 80 },
            { label: "1 KG", price: 150 }, { label: "2 KG", price: 295 },
            { label: "5 KG", price: 730 }, { label: "10 KG", price: 1450 }
        ]
    },
    {
        id: "jau-sattu",
        name: "Jau Sattu",
        nameHi: "जौ सत्तू",
        category: "Sattu",
        categoryHi: "सत्तू",
        image: "jau-sattu.jpg",
        description: "Fresh barley sattu.",
        descriptionHi: "ताज़ा जौ का सत्तू।",
        prices: [
            { label: "250 GM", price: 30 }, { label: "500 GM", price: 60 },
            { label: "1 KG", price: 110 }, { label: "2 KG", price: 215 },
            { label: "5 KG", price: 530 }, { label: "10 KG", price: 1050 }
        ]
    },
    {
        id: "chana-besan",
        name: "Chana Besan",
        nameHi: "चना बेसन",
        category: "Besan",
        categoryHi: "बेसन",
        image: "chana-besan.jpg",
        description: "Fine chana besan for snacks and cooking.",
        descriptionHi: "स्नैक्स और खाना बनाने के लिए बारीक चना बेसन।",
        prices: [
            { label: "250 GM", price: 30 }, { label: "500 GM", price: 60 },
            { label: "1 KG", price: 110 }, { label: "2 KG", price: 215 },
            { label: "5 KG", price: 530 }, { label: "10 KG", price: 1050 }
        ]
    },
    {
        id: "makka",
        name: "Makka Atta",
        nameHi: "मक्का आटा",
        category: "Millet & Other",
        categoryHi: "मिलेट और अन्य",
        image: "makka-atta.jpg",
        description: "Fresh corn flour for traditional meals.",
        descriptionHi: "पारंपरिक खाने के लिए ताज़ा मक्के का आटा।",
        prices: [
            { label: "250 GM", price: 15 }, { label: "500 GM", price: 28 },
            { label: "1 KG", price: 50 }, { label: "2 KG", price: 98 },
            { label: "5 KG", price: 240 }, { label: "10 KG", price: 470 }
        ]
    },
    {
        id: "bajra",
        name: "Bajra Atta",
        nameHi: "बाजरा आटा",
        category: "Millet & Other",
        categoryHi: "मिलेट और अन्य",
        image: "bajra-atta.jpg",
        description: "Fresh bajra flour.",
        descriptionHi: "ताज़ा बाजरे का आटा।",
        prices: [
            { label: "250 GM", price: 15 }, { label: "500 GM", price: 28 },
            { label: "1 KG", price: 50 }, { label: "2 KG", price: 98 },
            { label: "5 KG", price: 240 }, { label: "10 KG", price: 470 }
        ]
    },
    {
        id: "jau-guri",
        name: "Jau/Guri Atta",
        nameHi: "जौ/गुरी आटा",
        category: "Millet & Other",
        categoryHi: "मिलेट और अन्य",
        image: "jau-guri-atta.jpg",
        description: "Traditional barley flour.",
        descriptionHi: "पारंपरिक जौ का आटा।",
        prices: [
            { label: "250 GM", price: 20 }, { label: "500 GM", price: 40 },
            { label: "1 KG", price: 70 }, { label: "2 KG", price: 138 },
            { label: "5 KG", price: 340 }, { label: "10 KG", price: 670 }
        ]
    },
    {
        id: "ragi",
        name: "Madua/Ragi Atta",
        nameHi: "मड़ुआ/रागी आटा",
        category: "Millet & Other",
        categoryHi: "मिलेट और अन्य",
        image: "madua-ragi-atta.jpg",
        description: "Fresh ragi flour.",
        descriptionHi: "ताज़ा रागी का आटा।",
        prices: [
            { label: "250 GM", price: 30 }, { label: "500 GM", price: 60 },
            { label: "1 KG", price: 100 }, { label: "2 KG", price: 195 },
            { label: "5 KG", price: 480 }, { label: "10 KG", price: 950 }
        ]
    },
    {
        id: "jwar",
        name: "Jwar Atta",
        nameHi: "ज्वार आटा",
        category: "Millet & Other",
        categoryHi: "मिलेट और अन्य",
        image: "jwar-atta.jpg",
        description: "Fresh jowar flour.",
        descriptionHi: "ताज़ा ज्वार का आटा।",
        prices: [
            { label: "250 GM", price: 30 }, { label: "500 GM", price: 60 },
            { label: "1 KG", price: 100 }, { label: "2 KG", price: 195 },
            { label: "5 KG", price: 480 }, { label: "10 KG", price: 950 }
        ]
    }
];

window.BABA_DEFAULT_REVIEWS = [
    { name: "Rahul Sharma", rating: 5, text: "Fresh atta and very good quality. Delivery was also on time." },
    { name: "Priya Singh", rating: 5, text: "Sattu was very fresh and tasty. Highly recommended!" },
    { name: "Amit Kumar", rating: 4, text: "Good quality atta and reasonable prices. Will order again." },
    { name: "Neha Verma", rating: 5, text: "Very fresh chakki atta. The quality is really good." },
    { name: "Vikas Gupta", rating: 5, text: "Baba Atta Chakki ka atta bahut fresh aur soft hai. Quality kaafi achhi lagi." },
    { name: "Anjali Mishra", rating: 5, text: "Makka atta aur wheat atta dono excellent quality ke hain. Packing bhi achhi thi." }
];

window.BABA_DEFAULTS = {
    settings: {
        whatsapp: "919415626558",
        upiId: "",
        upiName: "Baba Atta Chakki",
        razorpayKeyId: "",
        freeDeliveryAbove: 500,
        deliveryCharge: 30,
        openTime: "08:00",
        closeTime: "20:00",
        openDays: [0, 1, 2, 3, 4, 5, 6],
        announcement: "",
        deliveryAreas: "Mahabir Nagar Colony, Sonatalab, Daniyalpur, Varanasi and 10 km around our shop",
        shopLat: 25.3472651,
        shopLng: 83.0186074,
        deliveryRadiusKm: 10,
        pointsPerHundred: 1,
        pointValue: 1,
        maxPointsPercent: 10,
        referralDiscount: 20,
        referralCode: "REFER20",
        adminPinHash: "7eafff2a9ea18d7f4883cdc084b814bd32f53937838b0c3f68b555e79b90f434",
        adminPinSalt: "baba-atta-chakki-v1",
        orderSheetUrl: "",
        sheetLink: ""
    },
    pincodes: [],
    coupons: [
        { code: "ATTA10", type: "flat", value: 10, minOrder: 200, active: true },
        { code: "FREEDEL", type: "delivery", value: 0, minOrder: 300, active: true },
        { code: "WHEAT5", type: "percent", value: 5, maxDiscount: 50, minOrder: 500, active: true }
    ],
    products: {},
    reviews: null
};
