/**
 * BABA ATTA CHAKKI — ORDER SHEET (Google Apps Script)
 * =====================================================
 * This script saves every website order in your Google Sheet.
 * Customers can also check their order status on the website.
 *
 * ONE-TIME SETUP (about 5 minutes):
 *  1. Open https://sheets.new and make a new Google Sheet.
 *     Name it "Baba Atta Chakki Orders".
 *  2. In the Sheet, click: Extensions -> Apps Script.
 *  3. Delete the sample code. Paste this whole file. Click Save (disk icon).
 *  4. Click "Run" (the function "setup" is selected). Allow the permissions.
 *     Two tabs appear in your Sheet: "Orders" and "Bookings".
 *  5. Click: Deploy -> New deployment -> gear icon -> Web app.
 *     - Execute as: Me
 *     - Who has access: Anyone
 *     Click Deploy and copy the "Web app URL" (it ends with /exec).
 *  6. Open admin.html on your website -> "Sheet & Tracking" tab.
 *     Paste the Web app URL there. Also paste your Google Sheet link.
 *     Click Save Changes, then "Download shop-data.js".
 *  7. Upload the new shop-data.js to your hosting.
 *
 * HOW TO USE THE SHEET:
 *  - New orders come at the top of the "Orders" tab.
 *  - Change the "Status" column to update the customer's Track Order page.
 *  - Click "Send WhatsApp update" (last column) to send the status to the customer.
 *  - Put the delivery person name in "Delivery Person" and any note in "Owner Note".
 *  - Mark "Payment Status" as Received after you check UPI / Razorpay.
 *  - Download as Excel: File -> Download -> Microsoft Excel (.xlsx).
 *
 * NOTE: Keep the Web app URL only in shop-data.js. Anyone who has the URL
 * can send data to this Sheet, so do not post it on social media.
 */

var SHEET_ORDERS = "Orders";
var SHEET_BOOKINGS = "Bookings";
var TZ = "Asia/Kolkata";

var ORDER_STATUSES = ["New", "Confirmed", "Grinding", "Out for delivery", "Delivered", "Cancelled"];
var PAY_STATUSES = ["Pending", "Verify", "Received"];
var BOOKING_STATUSES = ["New", "Confirmed", "Done", "Cancelled"];

var ORDER_HEADERS = [
    "Order ID", "Date & Time", "Customer Name", "Mobile", "House / Shop", "Area", "City", "Pincode",
    "Products", "Total Qty", "Subtotal (Rs)", "Coupon", "Discount (Rs)", "Points Used", "Points (Rs)",
    "Delivery (Rs)", "Grand Total (Rs)", "Payment Mode", "Payment Ref / UTR", "Payment Status",
    "Delivery Slot", "Referred By", "Status", "Delivery Person", "Owner Note", "Updated At", "WhatsApp Update"
];

var BOOKING_HEADERS = [
    "Booking ID", "Date & Time", "Type", "Name", "Mobile", "Details", "Preferred Date", "Time Slot", "Notes", "Status", "Updated At"
];

/* =========================
   SETUP (run this once)
   ========================= */
function setup() {
    var orders = getOrCreateSheet_(SHEET_ORDERS, ORDER_HEADERS);
    applyDropdown_(orders, 20, PAY_STATUSES);
    applyDropdown_(orders, 23, ORDER_STATUSES);
    orders.setColumnWidth(2, 150);
    orders.setColumnWidth(9, 260);
    orders.setColumnWidth(25, 180);
    orders.setColumnWidth(27, 180);
    orders.getRange(2, 27, Math.max(1, orders.getMaxRows() - 1), 1).setHorizontalAlignment("center");

    var bookings = getOrCreateSheet_(SHEET_BOOKINGS, BOOKING_HEADERS);
    applyDropdown_(bookings, 10, BOOKING_STATUSES);
    bookings.setColumnWidth(2, 150);
    bookings.setColumnWidth(6, 260);

    SpreadsheetApp.getActiveSpreadsheet().toast("Setup done. 'Orders' and 'Bookings' tabs are ready.", "Baba Atta Chakki", 6);
}

/* =========================
   WEB APP: POST (save order / booking / status)
   ========================= */
function doPost(e) {
    var lock = LockService.getScriptLock();
    try {
        lock.waitLock(20000);
        var body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
        if (body.action === "place") return json_(placeOrder_(body.order));
        if (body.action === "booking") return json_(placeBooking_(body.booking));
        if (body.action === "status") return json_(updateStatus_(body.id, body.status));
        return json_({ ok: false, error: "Unknown action" });
    } catch (err) {
        return json_({ ok: false, error: String(err) });
    } finally {
        try { lock.releaseLock(); } catch (ignore) {}
    }
}

/* =========================
   WEB APP: GET (ping / track)
   ========================= */
function doGet(e) {
    try {
        var p = (e && e.parameter) || {};
        var action = p.action || "ping";
        if (action === "ping") return json_({ ok: true, shop: "Baba Atta Chakki" });
        if (action === "track") return json_(track_(p.q));
        return json_({ ok: false, error: "Unknown action" });
    } catch (err) {
        return json_({ ok: false, error: String(err) });
    }
}

/* =========================
   ORDERS
   ========================= */
function placeOrder_(o) {
    if (!o || !o.id) throw new Error("Order is empty");
    var sh = getOrCreateSheet_(SHEET_ORDERS, ORDER_HEADERS);

    // Same order sent twice (retry). Do not add it again.
    if (sh.getLastRow() > 1) {
        var ids = sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues();
        for (var i = 0; i < ids.length; i++) {
            if (String(ids[i][0]).trim() === String(o.id).trim()) return { ok: true, duplicate: true, id: o.id };
        }
    }

    var addr = o.address || {};
    var pay = o.payment || {};
    var items = o.items || [];
    var products = items.map(function (it) {
        return it.name + " (" + it.weight + ") x " + it.qty;
    }).join(", ");
    var qty = items.reduce(function (sum, it) { return sum + (Number(it.qty) || 0); }, 0);
    var payMode = pay.method === "upi" ? "UPI" : (pay.method === "razorpay" ? "Razorpay" : "Cash on Delivery");
    var payStatus = (pay.method && pay.method !== "cod") ? "Verify" : "Pending";

    sh.insertRowBefore(2);
    var row = [
        o.id,
        formatDateTime_(o.createdAt),
        addr.name || "",
        addr.phone || "",
        addr.house || "",
        addr.area || "",
        addr.city || "",
        addr.pincode || "",
        products,
        qty,
        Number(o.subtotal) || 0,
        o.coupon || "",
        Number(o.discount) || 0,
        Number(o.pointsUsed) || 0,
        Number(o.pointsValue) || 0,
        Number(o.delivery) || 0,
        Number(o.total) || 0,
        payMode,
        pay.ref || "",
        payStatus,
        o.slot || "",
        o.referredBy || "",
        "New",
        "",
        "",
        formatNow_(),
        waFormula_(2)
    ];
    sh.getRange(2, 1, 1, row.length).setValues([row]);
    applyDropdownRow_(sh, 2, 20, PAY_STATUSES);
    applyDropdownRow_(sh, 2, 23, ORDER_STATUSES);
    return { ok: true, id: o.id };
}

function updateStatus_(id, status) {
    if (!id || !status) throw new Error("Missing order id or status");
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(SHEET_ORDERS);
    if (!sh || sh.getLastRow() < 2) return { ok: false, notFound: true };
    var ids = sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues();
    var wanted = String(id).trim();
    for (var i = 0; i < ids.length; i++) {
        if (String(ids[i][0]).trim() === wanted) {
            sh.getRange(i + 2, 23).setValue(normalizeStatus_(status));
            sh.getRange(i + 2, 26).setValue(formatNow_());
            return { ok: true, id: wanted };
        }
    }
    return { ok: false, notFound: true };
}

/* =========================
   BOOKINGS (grinding / bulk)
   ========================= */
function placeBooking_(b) {
    if (!b || !b.id) throw new Error("Booking is empty");
    var sh = getOrCreateSheet_(SHEET_BOOKINGS, BOOKING_HEADERS);

    if (sh.getLastRow() > 1) {
        var ids = sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues();
        for (var i = 0; i < ids.length; i++) {
            if (String(ids[i][0]).trim() === String(b.id).trim()) return { ok: true, duplicate: true, id: b.id };
        }
    }

    var details = b.type === "grind"
        ? ("Grind wheat: " + (Number(b.kg) || 0) + " kg")
        : ("Bulk need: " + (b.need || ""));

    sh.insertRowBefore(2);
    sh.getRange(2, 1, 1, BOOKING_HEADERS.length).setValues([[
        b.id,
        formatDateTime_(b.createdAt),
        b.type === "grind" ? "Grind wheat" : "Bulk enquiry",
        b.name || "",
        b.phone || "",
        details,
        b.date || "",
        b.slot || "",
        b.notes || "",
        "New",
        formatNow_()
    ]]);
    applyDropdownRow_(sh, 2, 10, BOOKING_STATUSES);
    return { ok: true, id: b.id };
}

/* =========================
   TRACK (customer: by order id or mobile)
   ========================= */
function track_(q) {
    var query = String(q || "").trim();
    if (query.length < 4) return { ok: true, orders: [] };
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(SHEET_ORDERS);
    if (!sh || sh.getLastRow() < 2) return { ok: true, orders: [] };

    var data = sh.getRange(2, 1, sh.getLastRow() - 1, ORDER_HEADERS.length).getValues();
    var digits = query.replace(/[^0-9]/g, "");
    var isPhone = digits.length >= 10;
    var idQuery = query.toUpperCase();
    var out = [];
    for (var i = 0; i < data.length && out.length < 10; i++) {
        var row = data[i];
        var id = String(row[0] || "").trim();
        if (!id) continue;
        var mobile = String(row[3] || "").replace(/[^0-9]/g, "");
        var match = isPhone ? (mobile.slice(-10) === digits.slice(-10)) : (id.toUpperCase() === idQuery);
        if (!match) continue;
        out.push({
            id: id,
            createdAt: cellText_(row[1]),
            name: String(row[2] || ""),
            items: String(row[8] || ""),
            total: Number(row[16]) || 0,
            paymentMode: String(row[17] || ""),
            paymentStatus: String(row[19] || ""),
            slot: String(row[20] || ""),
            status: normalizeStatus_(String(row[22] || "New")),
            updatedAt: cellText_(row[25])
        });
    }
    return { ok: true, orders: out };
}

/* =========================
   HELPERS
   ========================= */
function json_(obj) {
    return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateSheet_(name, headers) {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(name);
    if (!sh) {
        sh = ss.insertSheet(name);
        sh.getRange(1, 1, 1, headers.length).setValues([headers]);
        styleHeader_(sh, headers.length);
    } else if (sh.getLastRow() === 0) {
        sh.getRange(1, 1, 1, headers.length).setValues([headers]);
        styleHeader_(sh, headers.length);
    }
    return sh;
}

function styleHeader_(sh, cols) {
    var head = sh.getRange(1, 1, 1, cols);
    head.setFontWeight("bold");
    head.setBackground("#2b1a10");
    head.setFontColor("#ffe2a8");
    head.setVerticalAlignment("middle");
    sh.setFrozenRows(1);
    sh.setRowHeight(1, 34);
}

function applyDropdown_(sh, col, list) {
    var rows = sh.getMaxRows() - 1;
    if (rows < 1) return;
    sh.getRange(2, col, rows, 1).setDataValidation(
        SpreadsheetApp.newDataValidation().requireValueInList(list, true).setAllowInvalid(true).build()
    );
}

function applyDropdownRow_(sh, row, col, list) {
    sh.getRange(row, col).setDataValidation(
        SpreadsheetApp.newDataValidation().requireValueInList(list, true).setAllowInvalid(true).build()
    );
}

function normalizeStatus_(status) {
    var s = String(status || "").trim();
    if (ORDER_STATUSES.indexOf(s) >= 0) return s;
    var map = {
        placed: "New", sent: "New", new: "New",
        confirmed: "Confirmed",
        grinding: "Grinding",
        out: "Out for delivery", "out for delivery": "Out for delivery",
        delivered: "Delivered",
        cancelled: "Cancelled", canceled: "Cancelled"
    };
    return map[s.toLowerCase()] || s || "New";
}

function waFormula_(row) {
    return '=HYPERLINK("https://wa.me/91"&D' + row + '&"?text="&ENCODEURL("Hello "&C' + row +
        ', your Baba Atta Chakki order "&A' + row + '&" is now: "&W' + row +
        '&". Total: Rs "&Q' + row + '&". Thank you!"), "Send WhatsApp update")';
}

function formatNow_() {
    return Utilities.formatDate(new Date(), TZ, "dd-MM-yyyy hh:mm a");
}

function formatDateTime_(iso) {
    var d = iso ? new Date(iso) : new Date();
    if (isNaN(d.getTime())) d = new Date();
    return Utilities.formatDate(d, TZ, "dd-MM-yyyy hh:mm a");
}

function cellText_(value) {
    if (value instanceof Date) return Utilities.formatDate(value, TZ, "dd-MM-yyyy hh:mm a");
    return String(value == null ? "" : value).trim();
}
