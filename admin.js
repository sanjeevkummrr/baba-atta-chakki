/*
 * BABA ATTA CHAKKI - OWNER ADMIN LOGIC
 * Edits are saved in this browser (localStorage) and can be exported
 * as shop-data.js for publishing to the live site.
 */

const STORAGE_KEY = "babaAttaShopData";
const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const ORDER_STATUSES = [
    ["placed", "Order placed"],
    ["sent", "Sent on WhatsApp"],
    ["confirmed", "Confirmed"],
    ["grinding", "Grinding"],
    ["out", "Out for delivery"],
    ["delivered", "Delivered"],
    ["cancelled", "Cancelled"]
];

const DEFAULT_PIN_SALT = "baba-atta-chakki-v1";
const WEAK_PINS = ["1234", "12345", "123456", "1234567", "12345678", "123456789", "1234567890", "0000", "000000", "00000000", "111111", "11111111", "222222", "333333", "444444", "555555", "666666", "777777", "888888", "999999", "121212", "212121", "112233", "654321", "987654", "987654321"];
const AUTH_KEY = "babaAdminAuth";
const AUTH_IDLE_MS = 15 * 60 * 1000;
const AUTH_MAX_MS = 2 * 60 * 60 * 1000;
const LOCK_KEY = "babaAdminLock";
const MAX_FAILS = 5;
const LOCK_MS = 5 * 60 * 1000;
let authTimer = null;
let lastActivityWrite = 0;
let pinChangedThisSave = false;

let state = null;

/* =========================
   DATA MERGE
   ========================= */
function resolveAdminPin(pubSettings, localSettings) {
    const base = window.BABA_DEFAULTS.settings;
    if (localSettings.adminPinHash && localSettings.adminPinSalt) {
        return { adminPinHash: localSettings.adminPinHash, adminPinSalt: localSettings.adminPinSalt };
    }
    const plain = localSettings.adminPin != null ? String(localSettings.adminPin).trim()
        : (pubSettings.adminPin != null ? String(pubSettings.adminPin).trim() : "");
    if (plain) {
        const isDefault = sha256(base.adminPinSalt + ":" + plain) === base.adminPinHash;
        if (isDefault) return { adminPinHash: base.adminPinHash, adminPinSalt: base.adminPinSalt };
        return { adminPinHash: sha256(DEFAULT_PIN_SALT + ":" + plain), adminPinSalt: DEFAULT_PIN_SALT };
    }
    if (pubSettings.adminPinHash && pubSettings.adminPinSalt) {
        return { adminPinHash: pubSettings.adminPinHash, adminPinSalt: pubSettings.adminPinSalt };
    }
    return { adminPinHash: base.adminPinHash, adminPinSalt: base.adminPinSalt };
}

function mergeShopData(published, local) {
    const base = window.BABA_DEFAULTS;
    const a = published || {};
    const b = local || {};
    const settings = Object.assign({}, base.settings, a.settings || {}, b.settings || {});
    const pin = resolveAdminPin(a.settings || {}, b.settings || {});
    settings.adminPinHash = pin.adminPinHash;
    settings.adminPinSalt = pin.adminPinSalt;
    delete settings.adminPin;
    return {
        settings,
        pincodes: b.pincodes != null ? b.pincodes : (a.pincodes != null ? a.pincodes : base.pincodes),
        coupons: b.coupons != null ? b.coupons : (a.coupons != null ? a.coupons : base.coupons),
        reviews: b.reviews !== undefined ? b.reviews : (a.reviews !== undefined ? a.reviews : base.reviews),
        products: Object.assign({}, a.products || {}, b.products || {})
    };
}

function clone(value) { return JSON.parse(JSON.stringify(value)); }

function loadState() {
    const local = loadJSON(STORAGE_KEY, null);
    return mergeShopData(window.BABA_DATA || {}, local);
}

function loadJSON(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch { return fallback; }
}

function saveLocalState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

/* =========================
   SECURITY HELPERS
   ========================= */
function sha256(input) {
    const msg = String(input);
    const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
    let H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    const bytes = [];
    for (let i = 0; i < msg.length; i++) {
        const c = msg.charCodeAt(i);
        if (c < 128) bytes.push(c);
        else if (c < 2048) bytes.push(192 | (c >> 6), 128 | (c & 63));
        else bytes.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63));
    }
    const bitLen = bytes.length * 8;
    bytes.push(0x80);
    while (bytes.length % 64 !== 56) bytes.push(0);
    const hi = Math.floor(bitLen / 0x100000000);
    bytes.push((hi >>> 24) & 255, (hi >>> 16) & 255, (hi >>> 8) & 255, hi & 255);
    bytes.push((bitLen >>> 24) & 255, (bitLen >>> 16) & 255, (bitLen >>> 8) & 255, bitLen & 255);
    const rotr = (x, n) => (x >>> n) | (x << (32 - n));
    for (let off = 0; off < bytes.length; off += 64) {
        const w = new Array(64);
        for (let i = 0; i < 16; i++) {
            w[i] = ((bytes[off + i * 4] << 24) | (bytes[off + i * 4 + 1] << 16) | (bytes[off + i * 4 + 2] << 8) | bytes[off + i * 4 + 3]) >>> 0;
        }
        for (let i = 16; i < 64; i++) {
            const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
            const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
            w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
        }
        let a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
        for (let i = 0; i < 64; i++) {
            const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
            const ch = (e & f) ^ (~e & g);
            const t1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
            const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
            const maj = (a & b) ^ (a & c) ^ (b & c);
            const t2 = (S0 + maj) >>> 0;
            h = g; g = f; f = e; e = (d + t1) >>> 0;
            d = c; c = b; b = a; a = (t1 + t2) >>> 0;
        }
        H = [(H[0] + a) >>> 0, (H[1] + b) >>> 0, (H[2] + c) >>> 0, (H[3] + d) >>> 0, (H[4] + e) >>> 0, (H[5] + f) >>> 0, (H[6] + g) >>> 0, (H[7] + h) >>> 0];
    }
    return H.map(x => x.toString(16).padStart(8, "0")).join("");
}

function randomSalt() {
    const bytes = new Uint8Array(16);
    if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(bytes);
    else for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
    return Array.from(bytes).map(b => b.toString(16).padStart(2, "0")).join("");
}

function pinWeakReason(pin) {
    if (!/^[0-9]{6,12}$/.test(pin)) return "New PIN must be 6 to 12 digits.";
    if (WEAK_PINS.includes(pin)) return "This PIN is too easy to guess. Choose a different PIN.";
    if (/^(\d)\1+$/.test(pin)) return "PIN must not use the same digit again and again.";
    let asc = true;
    let desc = true;
    for (let i = 1; i < pin.length; i++) {
        if (Number(pin[i]) !== (Number(pin[i - 1]) + 1) % 10) asc = false;
        if (Number(pin[i]) !== (Number(pin[i - 1]) + 9) % 10) desc = false;
    }
    if (asc || desc) return "PIN must not use simple number order like 123456.";
    return "";
}

function isUsingDefaultPin() {
    const s = state.settings;
    return !!(s.adminPinHash && s.adminPinSalt && sha256(s.adminPinSalt + ":1234") === s.adminPinHash);
}

function updateSecurityUI() {
    const warn = document.getElementById("default-pin-warn");
    if (warn) warn.hidden = !isUsingDefaultPin();
}

/* =========================
   LOGIN + SESSION
   ========================= */
function loadAuth() {
    try {
        const raw = sessionStorage.getItem(AUTH_KEY);
        if (!raw) return null;
        const a = JSON.parse(raw);
        return a && a.exp ? a : null;
    } catch { return null; }
}

function isLoggedIn() {
    const a = loadAuth();
    const now = Date.now();
    return !!(a && a.exp > now && a.max > now);
}

function startSession() {
    const now = Date.now();
    sessionStorage.setItem(AUTH_KEY, JSON.stringify({ exp: now + AUTH_IDLE_MS, max: now + AUTH_MAX_MS }));
    clearInterval(authTimer);
    authTimer = setInterval(checkSession, 20000);
}

function touchSession() {
    if (!isLoggedIn()) return;
    const now = Date.now();
    if (now - lastActivityWrite < 30000) return;
    lastActivityWrite = now;
    const a = loadAuth();
    if (!a) return;
    a.exp = Math.min(now + AUTH_IDLE_MS, a.max);
    sessionStorage.setItem(AUTH_KEY, JSON.stringify(a));
}

function checkSession() {
    const app = document.getElementById("app");
    if (!app || app.style.display === "none" || !authTimer) return;
    if (!isLoggedIn()) logout("Session expired. Please login again.");
}

function getLock() {
    const lock = loadJSON(LOCK_KEY, null);
    if (!lock || typeof lock !== "object") return { fails: 0, until: 0 };
    return { fails: Number(lock.fails) || 0, until: Number(lock.until) || 0 };
}

function lockRemainingMs() {
    return Math.max(0, getLock().until - Date.now());
}

function lockMessage() {
    const ms = lockRemainingMs();
    if (ms <= 0) return "";
    return "Too many wrong PINs. Try again in " + Math.ceil(ms / 60000) + " min.";
}

function tryLogin() {
    const input = document.getElementById("pin-input");
    const err = document.getElementById("login-err");
    if (lockRemainingMs() > 0) {
        err.textContent = lockMessage();
        input.value = "";
        return;
    }
    const guess = input.value.trim();
    if (!guess) {
        err.textContent = "Enter your PIN.";
        input.focus();
        return;
    }
    const s = state.settings;
    const hash = sha256(String(s.adminPinSalt || "") + ":" + guess);
    if (hash === String(s.adminPinHash || "")) {
        localStorage.removeItem(LOCK_KEY);
        err.textContent = "";
        input.value = "";
        lastActivityWrite = 0;
        startSession();
        showApp();
        return;
    }
    const lock = getLock();
    lock.fails += 1;
    if (lock.fails >= MAX_FAILS) {
        lock.fails = 0;
        lock.until = Date.now() + LOCK_MS;
        localStorage.setItem(LOCK_KEY, JSON.stringify(lock));
        err.textContent = lockMessage();
    } else {
        localStorage.setItem(LOCK_KEY, JSON.stringify(lock));
        err.textContent = "Wrong PIN. " + (MAX_FAILS - lock.fails) + " tries left.";
    }
    input.value = "";
    input.focus();
}

function logout(reason) {
    sessionStorage.removeItem(AUTH_KEY);
    clearInterval(authTimer);
    authTimer = null;
    document.getElementById("app").style.display = "none";
    document.getElementById("login-screen").style.display = "flex";
    document.getElementById("pin-input").value = "";
    document.getElementById("login-err").textContent = typeof reason === "string" ? reason : "";
}

function showApp() {
    document.getElementById("login-screen").style.display = "none";
    document.getElementById("app").style.display = "block";
    if (!authTimer) authTimer = setInterval(checkSession, 20000);
    renderAll();
    updateSecurityUI();
}

/* =========================
   RENDER: SETTINGS
   ========================= */
function setVal(id, value) {
    const el = document.getElementById(id);
    if (el) el.value = value == null ? "" : value;
}

function renderSettings() {
    const s = state.settings;
    setVal("set-whatsapp", s.whatsapp);
    setVal("set-upiId", s.upiId);
    setVal("set-upiName", s.upiName);
    setVal("set-razorpayKeyId", s.razorpayKeyId);
    setVal("set-deliveryCharge", s.deliveryCharge);
    setVal("set-freeDeliveryAbove", s.freeDeliveryAbove);
    setVal("set-openTime", s.openTime);
    setVal("set-closeTime", s.closeTime);
    setVal("set-announcement", s.announcement);
    setVal("set-deliveryAreas", s.deliveryAreas);
    setVal("set-pointsPerHundred", s.pointsPerHundred);
    setVal("set-pointValue", s.pointValue);
    setVal("set-maxPointsPercent", s.maxPointsPercent);
    setVal("set-referralDiscount", s.referralDiscount);
    setVal("set-referralCode", s.referralCode);
    setVal("set-adminPin", "");
    setVal("set-adminPin2", "");
    setVal("set-shopLat", s.shopLat);
    setVal("set-shopLng", s.shopLng);
    setVal("set-deliveryRadiusKm", s.deliveryRadiusKm);
    setVal("set-orderSheetUrl", s.orderSheetUrl);
    setVal("set-sheetLink", s.sheetLink);

    const openDays = Array.isArray(s.openDays) ? s.openDays : [0, 1, 2, 3, 4, 5, 6];
    document.getElementById("set-days").innerHTML = DAY_NAMES.map((name, idx) =>
        `<label><input type="checkbox" data-day="${idx}" ${openDays.includes(idx) ? "checked" : ""}> ${name}</label>`
    ).join("");
}

function collectSettings() {
    const s = state.settings;
    s.whatsapp = document.getElementById("set-whatsapp").value.replace(/[^0-9]/g, "");
    s.upiId = document.getElementById("set-upiId").value.trim();
    s.upiName = document.getElementById("set-upiName").value.trim() || "Baba Atta Chakki";
    s.razorpayKeyId = document.getElementById("set-razorpayKeyId").value.trim();
    s.deliveryCharge = numVal("set-deliveryCharge", 30);
    s.freeDeliveryAbove = numVal("set-freeDeliveryAbove", 500);
    s.openTime = document.getElementById("set-openTime").value || "08:00";
    s.closeTime = document.getElementById("set-closeTime").value || "20:00";
    s.announcement = document.getElementById("set-announcement").value.trim();
    s.deliveryAreas = document.getElementById("set-deliveryAreas").value.trim();
    s.pointsPerHundred = numVal("set-pointsPerHundred", 1);
    s.pointValue = Math.max(1, numVal("set-pointValue", 1));
    s.maxPointsPercent = Math.min(100, Math.max(0, numVal("set-maxPointsPercent", 10)));
    s.referralDiscount = numVal("set-referralDiscount", 20);
    s.referralCode = (document.getElementById("set-referralCode").value.trim() || "REFER20").toUpperCase();
    delete s.adminPin;
    s.shopLat = clampNum("set-shopLat", 25.3472651, -90, 90);
    s.shopLng = clampNum("set-shopLng", 83.0186074, -180, 180);
    s.deliveryRadiusKm = clampNum("set-deliveryRadiusKm", 10, 1, 100);
    s.orderSheetUrl = document.getElementById("set-orderSheetUrl").value.trim();
    s.sheetLink = document.getElementById("set-sheetLink").value.trim();
    s.openDays = [...document.querySelectorAll("#set-days input[type=checkbox]")]
        .filter(cb => cb.checked).map(cb => Number(cb.dataset.day));
    if (!s.whatsapp) s.whatsapp = "919415626558";
}

function numVal(id, fallback) {
    const v = Number(document.getElementById(id).value);
    return Number.isFinite(v) && document.getElementById(id).value !== "" ? v : fallback;
}

function clampNum(id, fallback, min, max) {
    const v = numVal(id, fallback);
    return Math.min(max, Math.max(min, v));
}

/* =========================
   RENDER: PRODUCTS
   ========================= */
function productOverride(product) {
    const ov = (state.products && state.products[product.id]) || {};
    const prices = {};
    product.prices.forEach(pack => {
        const custom = ov.prices && ov.prices[pack.label];
        prices[pack.label] = custom != null && custom !== "" ? Number(custom) : pack.price;
    });
    return { stock: ov.stock !== false, prices };
}

function renderProducts() {
    const wrap = document.getElementById("products-list");
    wrap.innerHTML = (window.BABA_PRODUCTS || []).map(product => {
        const ov = productOverride(product);
        return `<div class="prod-row" data-product="${product.id}">
            <div class="prod-head">
                <strong>${escapeHTML(product.name)} <span style="color:#7a6a5e;font-weight:500">· ${escapeHTML(product.category)}</span></strong>
                <label class="stock-check"><input type="checkbox" class="p-stock" ${ov.stock ? "checked" : ""}> In stock</label>
            </div>
            <div class="price-grid">
                ${product.prices.map(pack => `
                    <div>
                        <label>${escapeHTML(pack.label)} (₹)</label>
                        <input type="number" min="0" class="p-price" data-pack="${escapeAttr(pack.label)}" value="${ov.prices[pack.label]}">
                    </div>
                `).join("")}
            </div>
        </div>`;
    }).join("");
}

function collectProducts() {
    const products = {};
    document.querySelectorAll("#products-list .prod-row").forEach(row => {
        const id = row.dataset.product;
        const prices = {};
        row.querySelectorAll(".p-price").forEach(input => {
            const v = Number(input.value);
            if (Number.isFinite(v) && v >= 0) prices[input.dataset.pack] = v;
        });
        products[id] = {
            stock: row.querySelector(".p-stock").checked,
            prices
        };
    });
    state.products = products;
}

/* =========================
   RENDER: COUPONS
   ========================= */
function couponTypeOptions(selected) {
    const opts = [["flat", "Flat ₹ off"], ["percent", "Percent % off"], ["delivery", "Free delivery"]];
    return opts.map(([v, label]) => `<option value="${v}" ${v === selected ? "selected" : ""}>${label}</option>`).join("");
}

function renderCoupons() {
    const wrap = document.getElementById("coupons-list");
    const list = state.coupons || [];
    if (!list.length) {
        wrap.innerHTML = `<p class="empty" style="margin-bottom:10px">No coupons. Click "Add Coupon".</p>`;
        return;
    }
    wrap.innerHTML = list.map((c, i) => `
        <div class="coupon-row" data-index="${i}">
            <div><label>Code</label><input class="c-code" type="text" value="${escapeAttr(c.code || "")}" placeholder="ATTA10"></div>
            <div><label>Type</label><select class="c-type">${couponTypeOptions(c.type || "flat")}</select></div>
            <div><label>Value</label><input class="c-value" type="number" min="0" value="${Number(c.value) || 0}"></div>
            <div><label>Min order ₹</label><input class="c-min" type="number" min="0" value="${Number(c.minOrder) || 0}"></div>
            <div><label>Max ₹ off</label><input class="c-max" type="number" min="0" value="${Number(c.maxDiscount) || 0}"></div>
            <label class="check-inline"><input class="c-active" type="checkbox" ${c.active !== false ? "checked" : ""}> Active</label>
            <button type="button" class="btn danger small c-remove" data-index="${i}" style="margin-bottom:2px">Remove</button>
        </div>
    `).join("");
}

function collectCoupons() {
    const coupons = [];
    document.querySelectorAll("#coupons-list .coupon-row").forEach(row => {
        const code = row.querySelector(".c-code").value.trim().toUpperCase();
        if (!code) return;
        const type = row.querySelector(".c-type").value;
        const value = Number(row.querySelector(".c-value").value) || 0;
        const minOrder = Number(row.querySelector(".c-min").value) || 0;
        const maxDiscount = Number(row.querySelector(".c-max").value) || 0;
        const active = row.querySelector(".c-active").checked;
        const coupon = { code, type, value, minOrder, active };
        if (type === "percent" && maxDiscount > 0) coupon.maxDiscount = maxDiscount;
        coupons.push(coupon);
    });
    state.coupons = coupons;
}

/* =========================
   RENDER: REVIEWS
   ========================= */
function publishedReviews() {
    if (Array.isArray(state.reviews)) return state.reviews;
    return clone(window.BABA_DEFAULT_REVIEWS || []);
}

function renderPublishedReviews() {
    const wrap = document.getElementById("reviews-list");
    const list = publishedReviews();
    wrap.innerHTML = list.map((r, i) => `
        <div class="rev-row" data-index="${i}">
            <div class="grid-2">
                <div><label>Name</label><input class="r-name" type="text" value="${escapeAttr(r.name || "")}"></div>
                <div><label>Rating</label>
                    <select class="r-rating">
                        ${[5, 4, 3, 2, 1].map(n => `<option value="${n}" ${Number(r.rating) === n ? "selected" : ""}>${"★".repeat(n)}${"☆".repeat(5 - n)} (${n})</option>`).join("")}
                    </select>
                </div>
            </div>
            <div class="field" style="margin-bottom:8px"><label>Review</label><textarea class="r-text">${escapeHTML(r.text || "")}</textarea></div>
            <div class="field" style="margin-bottom:8px"><label>Owner reply (optional)</label><input class="r-reply" type="text" value="${escapeAttr(r.reply || "")}" placeholder="Thanks for your feedback!"></div>
            <button type="button" class="btn danger small r-remove" data-index="${i}">Remove Review</button>
        </div>
    `).join("");
}

function collectPublishedReviews() {
    const reviews = [];
    document.querySelectorAll("#reviews-list .rev-row").forEach(row => {
        const name = row.querySelector(".r-name").value.trim();
        const text = row.querySelector(".r-text").value.trim();
        if (!name || !text) return;
        const review = {
            name,
            rating: Number(row.querySelector(".r-rating").value) || 5,
            text
        };
        const reply = row.querySelector(".r-reply").value.trim();
        if (reply) review.reply = reply;
        reviews.push(review);
    });
    state.reviews = reviews;
}

function renderLocalReviews() {
    const wrap = document.getElementById("local-reviews-list");
    const list = loadJSON("babaAttaReviews", []);
    if (!Array.isArray(list) || !list.length) {
        wrap.innerHTML = `<p class="empty">No customer reviews from this device.</p>`;
        return;
    }
    wrap.innerHTML = list.map((r, i) => `
        <div class="local-rev">
            <div><strong>${escapeHTML(r.name || "Guest")}</strong> · ${"★".repeat(Number(r.rating) || 5)}<p>${escapeHTML(r.text || "")}</p></div>
            <button type="button" class="btn danger small lr-remove" data-index="${i}">Delete</button>
        </div>
    `).join("");
}

/* =========================
   RENDER: ORDERS + BOOKINGS
   ========================= */
function renderOrders() {
    const wrap = document.getElementById("orders-list");
    const orders = loadJSON("babaAttaOrders", []);
    if (!Array.isArray(orders) || !orders.length) {
        wrap.innerHTML = `<p class="empty">No orders on this device.</p>`;
    } else {
        wrap.innerHTML = orders.map(o => `
            <div class="order-card" data-order="${escapeAttr(o.id)}">
                <div class="row">
                    <strong>${escapeHTML(o.id)} · ₹${Number(o.total || 0)}</strong>
                    <select class="o-status">
                        ${ORDER_STATUSES.map(([v, label]) => `<option value="${v}" ${o.status === v ? "selected" : ""}>${label}</option>`).join("")}
                    </select>
                </div>
                <div>${escapeHTML((o.items || []).map(it => `${it.name} (${it.weight}) × ${it.qty}`).join(", "))}</div>
                <div><strong>Pay:</strong> ${escapeHTML(o.payment && o.payment.method !== "cod" ? `Online (${o.payment.method}) ${o.payment.ref || ""}` : "Cash on delivery")} · <strong>Slot:</strong> ${escapeHTML(o.slot || "")}</div>
                <div><strong>Address:</strong> ${escapeHTML([o.address && o.address.name, o.address && o.address.phone, o.address && o.address.house, o.address && o.address.area, o.address && o.address.city, o.address && o.address.pincode].filter(Boolean).join(", "))}</div>
                ${o.coupon ? `<div><strong>Coupon:</strong> ${escapeHTML(o.coupon)} (−₹${Number(o.discount) || 0})</div>` : ""}
                ${o.referredBy ? `<div><strong>Referred by:</strong> ${escapeHTML(o.referredBy)}</div>` : ""}
            </div>
        `).join("");
    }

    const bWrap = document.getElementById("bookings-list");
    const bookings = loadJSON("babaAttaBookings", []);
    if (!Array.isArray(bookings) || !bookings.length) {
        bWrap.innerHTML = `<p class="empty">No bookings on this device.</p>`;
        return;
    }
    bWrap.innerHTML = bookings.map(b => `
        <div class="order-card">
            <div class="row"><strong>${escapeHTML(b.id)} · ${b.type === "grind" ? "Grind wheat" : "Bulk enquiry"}</strong></div>
            <div><strong>Name:</strong> ${escapeHTML(b.name || "")} · ${escapeHTML(b.phone || "")}</div>
            <div><strong>Need:</strong> ${escapeHTML(b.type === "grind" ? `${b.kg || 0} kg wheat` : (b.need || ""))}</div>
            <div><strong>When:</strong> ${escapeHTML(b.date || "")} · ${escapeHTML(b.slot || "")}</div>
            ${b.notes ? `<div><strong>Notes:</strong> ${escapeHTML(b.notes)}</div>` : ""}
        </div>
    `).join("");
}

/* =========================
   EXCEL (CSV) DOWNLOAD + GOOGLE SHEET HELPERS
   ========================= */
function sheetStatus(status) {
    const map = {
        placed: "New", sent: "New", new: "New", confirmed: "Confirmed", grinding: "Grinding",
        out: "Out for delivery", "out for delivery": "Out for delivery", delivered: "Delivered",
        cancelled: "Cancelled", canceled: "Cancelled"
    };
    return map[String(status || "").trim().toLowerCase()] || "New";
}

function payModeLabel(payment) {
    const m = payment && payment.method;
    return m === "upi" ? "UPI" : (m === "razorpay" ? "Razorpay" : "Cash on Delivery");
}

function localDT(iso) {
    try {
        return new Date(iso).toLocaleString("en-IN", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
    } catch { return ""; }
}

function csvCell(value) {
    let s = value == null ? "" : String(value);
    if (/^[=+\-@]/.test(s)) s = "'" + s;
    if (/[",\r\n]/.test(s)) s = '"' + s.replace(/"/g, '""') + '"';
    return s;
}

function csvDate() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function downloadCSV(filename, rows) {
    const csv = "\uFEFF" + rows.map(r => r.map(csvCell).join(",")).join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function downloadOrdersCSV() {
    const orders = loadJSON("babaAttaOrders", []);
    if (!Array.isArray(orders) || !orders.length) { alert("No orders on this device to download."); return; }
    const rows = [[
        "Order ID", "Date & Time", "Customer Name", "Mobile", "House / Shop", "Area", "City", "Pincode",
        "Products", "Total Qty", "Subtotal (Rs)", "Coupon", "Discount (Rs)", "Points Used", "Points (Rs)",
        "Delivery (Rs)", "Grand Total (Rs)", "Payment Mode", "Payment Ref / UTR", "Payment Status",
        "Delivery Slot", "Referred By", "Status"
    ]];
    orders.forEach(o => {
        const a = o.address || {};
        const items = Array.isArray(o.items) ? o.items : [];
        rows.push([
            o.id, localDT(o.createdAt), a.name || "", a.phone || "", a.house || "", a.area || "", a.city || "", a.pincode || "",
            items.map(it => it.name + " (" + it.weight + ") x " + it.qty).join(", "),
            items.reduce((sum, it) => sum + (Number(it.qty) || 0), 0),
            Number(o.subtotal) || 0, o.coupon || "", Number(o.discount) || 0, Number(o.pointsUsed) || 0, Number(o.pointsValue) || 0,
            Number(o.delivery) || 0, Number(o.total) || 0, payModeLabel(o.payment), (o.payment && o.payment.ref) || "",
            (o.payment && o.payment.method !== "cod") ? "Verify" : "Pending",
            o.slot || "", o.referredBy || "", sheetStatus(o.status)
        ]);
    });
    downloadCSV("Baba-Atta-Chakki-Orders-" + csvDate() + ".csv", rows);
    document.getElementById("save-state").textContent = "✓ Orders Excel (CSV) downloaded";
}

function downloadBookingsCSV() {
    const bookings = loadJSON("babaAttaBookings", []);
    if (!Array.isArray(bookings) || !bookings.length) { alert("No bookings on this device to download."); return; }
    const rows = [[
        "Booking ID", "Date & Time", "Type", "Name", "Mobile", "Details", "Preferred Date", "Time Slot", "Notes", "Status"
    ]];
    bookings.forEach(b => {
        rows.push([
            b.id, localDT(b.createdAt), b.type === "grind" ? "Grind wheat" : "Bulk enquiry", b.name || "", b.phone || "",
            b.type === "grind" ? ("Grind wheat: " + (Number(b.kg) || 0) + " kg") : ("Bulk need: " + (b.need || "")),
            b.date || "", b.slot || "", b.notes || "", "New"
        ]);
    });
    downloadCSV("Baba-Atta-Chakki-Bookings-" + csvDate() + ".csv", rows);
    document.getElementById("save-state").textContent = "✓ Bookings Excel (CSV) downloaded";
}

function sheetUrlValue() {
    const el = document.getElementById("set-orderSheetUrl");
    return el ? el.value.trim() : "";
}

function testSheetConnection() {
    const msg = document.getElementById("sheet-test-msg");
    const url = sheetUrlValue();
    if (!url) { msg.textContent = "Paste the Web App URL first."; msg.style.color = "var(--red)"; return; }
    msg.textContent = "Checking...";
    msg.style.color = "var(--muted)";
    const pingUrl = url + (url.indexOf("?") >= 0 ? "&" : "?") + "action=ping";
    fetch(pingUrl)
        .then(r => r.text())
        .then(text => {
            let data = null;
            try { data = JSON.parse(text); } catch { data = null; }
            if (data && data.ok) {
                msg.textContent = "✓ Connected. Orders will save in your Google Sheet. Now click Save Changes → Download shop-data.js → upload it to your hosting.";
                msg.style.color = "var(--green)";
            } else {
                msg.textContent = "✕ Wrong reply. Check that the Web App is deployed with access: Anyone.";
                msg.style.color = "var(--red)";
            }
        })
        .catch(() => {
            msg.textContent = "✕ Could not connect. Check the URL and your internet.";
            msg.style.color = "var(--red)";
        });
}

function openMySheet() {
    const input = document.getElementById("set-sheetLink");
    const link = (input ? input.value.trim() : "") || (state.settings.sheetLink || "").trim();
    if (!link) { alert("Paste your Google Sheet link first, then click Save Changes."); return; }
    window.open(link, "_blank", "noopener");
}

function copySheetUrl() {
    const url = sheetUrlValue();
    if (!url) { alert("Paste the Web App URL first."); return; }
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(url).then(() => {
            document.getElementById("sheet-test-msg").textContent = "✓ Web App URL copied.";
            document.getElementById("sheet-test-msg").style.color = "var(--green)";
        }).catch(() => alert(url));
    } else {
        alert(url);
    }
}

function renderDataTab() {
    const ta = document.getElementById("data-json");
    if (ta) ta.value = JSON.stringify(state, null, 2);
}

/* =========================
   RENDER ALL
   ========================= */
function renderAll() {
    renderSettings();
    renderProducts();
    renderCoupons();
    document.getElementById("pincodes-input").value = (state.pincodes || []).join("\n");
    renderPublishedReviews();
    renderLocalReviews();
    renderOrders();
    renderDataTab();
    updateSecurityUI();
}

/* =========================
   SAVE + COLLECT
   ========================= */
function collectAll() {
    pinChangedThisSave = false;
    const newPin = document.getElementById("set-adminPin").value.trim();
    const confirmPin = document.getElementById("set-adminPin2").value.trim();
    if (newPin || confirmPin) {
        const err = pinWeakReason(newPin);
        if (err) throw new Error(err);
        if (newPin !== confirmPin) throw new Error("The two PINs do not match. Please type the new PIN again.");
    }
    collectSettings();
    collectProducts();
    collectCoupons();
    collectPublishedReviews();
    state.pincodes = document.getElementById("pincodes-input").value
        .split(/[\s,]+/).map(s => s.trim()).filter(s => /^[0-9]{6}$/.test(s));
    // remove duplicate pincodes
    state.pincodes = [...new Set(state.pincodes)];
    if (newPin) {
        const salt = randomSalt();
        state.settings.adminPinSalt = salt;
        state.settings.adminPinHash = sha256(salt + ":" + newPin);
        delete state.settings.adminPin;
        document.getElementById("set-adminPin").value = "";
        document.getElementById("set-adminPin2").value = "";
        pinChangedThisSave = true;
    }
}

function saveChanges(showMsg) {
    try { collectAll(); } catch (err) {
        alert(err && err.message ? err.message : "Could not save. Check the form.");
        return;
    }
    saveLocalState();
    renderDataTab();
    updateSecurityUI();
    const el = document.getElementById("save-state");
    el.textContent = pinChangedThisSave ? "✓ Saved. New PIN is active." : "✓ Saved on this browser";
    clearTimeout(saveChanges.timer);
    saveChanges.timer = setTimeout(() => { el.textContent = ""; }, 3000);
    if (showMsg) alert(pinChangedThisSave
        ? "Changes saved and PIN changed. Use the new PIN next time you login. Download shop-data.js and upload it to your hosting."
        : "Changes saved on this browser. To make them live for customers, download shop-data.js and upload it to your hosting.");
}

/* =========================
   EXPORT / IMPORT / RESET
   ========================= */
function exportShopData() {
    try { collectAll(); } catch (err) {
        alert(err && err.message ? err.message : "Could not export. Check the form.");
        return;
    }
    saveLocalState();
    updateSecurityUI();
    const content = "/*\n * BABA ATTA CHAKKI - SHOP DATA\n * Made by admin.html. Upload this file to your hosting.\n */\nwindow.BABA_DATA = " + JSON.stringify(state, null, 2) + ";\n";
    const blob = new Blob([content], { type: "text/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "shop-data.js";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    document.getElementById("save-state").textContent = "✓ shop-data.js downloaded. Now upload it to your hosting.";
}

function importJson() {
    const ta = document.getElementById("data-json");
    try {
        const parsed = JSON.parse(ta.value);
        if (!parsed || typeof parsed !== "object") throw new Error("bad data");
        setVal("set-adminPin", "");
        setVal("set-adminPin2", "");
        state = mergeShopData({}, parsed);
        collectAll();
        saveLocalState();
        renderAll();
        updateSecurityUI();
        alert("Backup imported and saved on this browser.");
    } catch (err) {
        if (err && /PIN/.test(err.message)) alert(err.message);
        else alert("Could not read the JSON. Please check it and try again.");
    }
}

function resetLocal() {
    if (!confirm("Remove local changes on this browser and use the published shop-data.js again?")) return;
    localStorage.removeItem(STORAGE_KEY);
    state = loadState();
    renderAll();
    document.getElementById("save-state").textContent = "✓ Local preview reset";
}

/* =========================
   EVENTS
   ========================= */
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    }[char]));
}
function escapeAttr(value) { return escapeHTML(value); }

document.addEventListener("DOMContentLoaded", () => {
    state = loadState();

    document.getElementById("pin-btn").addEventListener("click", tryLogin);
    document.getElementById("pin-input").addEventListener("keydown", e => { if (e.key === "Enter") tryLogin(); });
    document.getElementById("logout-btn").addEventListener("click", logout);
    document.getElementById("view-shop").addEventListener("click", () => window.open("index.html", "_blank"));
    document.getElementById("save-btn").addEventListener("click", () => saveChanges(true));
    document.getElementById("export-btn").addEventListener("click", exportShopData);

    document.getElementById("tabs").addEventListener("click", e => {
        const tab = e.target.closest(".tab");
        if (!tab) return;
        document.querySelectorAll("#tabs .tab").forEach(t => t.classList.toggle("active", t === tab));
        document.querySelectorAll(".panel").forEach(p => p.classList.toggle("active", p.id === "tab-" + tab.dataset.tab));
    });

    document.getElementById("add-coupon-btn").addEventListener("click", () => {
        collectCoupons();
        state.coupons = state.coupons || [];
        state.coupons.push({ code: "", type: "flat", value: 10, minOrder: 200, active: true });
        renderCoupons();
    });
    document.getElementById("coupons-list").addEventListener("click", e => {
        const btn = e.target.closest(".c-remove");
        if (!btn) return;
        collectCoupons();
        state.coupons.splice(Number(btn.dataset.index), 1);
        renderCoupons();
    });

    document.getElementById("add-review-btn").addEventListener("click", () => {
        collectPublishedReviews();
        if (!Array.isArray(state.reviews)) state.reviews = publishedReviews();
        state.reviews.unshift({ name: "", rating: 5, text: "" });
        renderPublishedReviews();
    });
    document.getElementById("reviews-list").addEventListener("click", e => {
        const btn = e.target.closest(".r-remove");
        if (!btn) return;
        collectPublishedReviews();
        if (!Array.isArray(state.reviews)) state.reviews = publishedReviews();
        state.reviews.splice(Number(btn.dataset.index), 1);
        renderPublishedReviews();
    });

    document.getElementById("local-reviews-list").addEventListener("click", e => {
        const btn = e.target.closest(".lr-remove");
        if (!btn) return;
        const list = loadJSON("babaAttaReviews", []);
        if (!Array.isArray(list)) return;
        list.splice(Number(btn.dataset.index), 1);
        localStorage.setItem("babaAttaReviews", JSON.stringify(list));
        renderLocalReviews();
    });

    document.getElementById("orders-list").addEventListener("change", e => {
        const sel = e.target.closest(".o-status");
        if (!sel) return;
        const card = sel.closest(".order-card");
        const id = card && card.dataset.order;
        const orders = loadJSON("babaAttaOrders", []);
        const order = Array.isArray(orders) ? orders.find(o => o.id === id) : null;
        if (order) {
            order.status = sel.value;
            localStorage.setItem("babaAttaOrders", JSON.stringify(orders));
            const sheetUrl = (state.settings.orderSheetUrl || "").trim();
            if (sheetUrl) {
                fetch(sheetUrl, {
                    method: "POST",
                    headers: { "Content-Type": "text/plain;charset=utf-8" },
                    body: JSON.stringify({ action: "status", id, status: sheetStatus(sel.value) })
                }).catch(() => {});
            }
            document.getElementById("save-state").textContent = "✓ Order status saved on this device";
        }
    });

    document.getElementById("orders-csv-btn").addEventListener("click", downloadOrdersCSV);
    document.getElementById("bookings-csv-btn").addEventListener("click", downloadBookingsCSV);
    document.getElementById("test-sheet-btn").addEventListener("click", testSheetConnection);
    document.getElementById("open-sheet-btn").addEventListener("click", openMySheet);
    document.getElementById("copy-sheet-btn").addEventListener("click", copySheetUrl);

    document.getElementById("import-btn").addEventListener("click", importJson);
    document.getElementById("reset-btn").addEventListener("click", resetLocal);

    const previewMapBtn = document.getElementById("preview-map-btn");
    if (previewMapBtn) previewMapBtn.addEventListener("click", () => window.open("index.html#delivery", "_blank"));

    ["click", "keydown", "input", "touchstart"].forEach(evt => {
        document.addEventListener(evt, touchSession, { passive: true });
    });

    if (isLoggedIn()) showApp();
});
