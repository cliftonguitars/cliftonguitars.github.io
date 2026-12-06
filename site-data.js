/* =====================================================================
   CLIFTON GUITARS – EASY EDIT FILE
   ---------------------------------------------------------------------
   Update prices, contact details, setup rates and store policies here.
   You don't need to touch the rest of the website.

   HOW TO EDIT:
   • Only change the text between the quote marks "like this".
   • Leave a value as "" (empty) to hide it. The website then shows
     "Message us" instead, so nothing ever looks broken.
   • Save the file, then upload it again with the website.
   ===================================================================== */

window.CLIFTON = {

  /* ---------- CONTACT ---------- */
  phone: "0917 639 0843",            // e.g. "+63 917 123 4567"   (shows a Call button)
  email: "cliftonguitars123@gmail.com",            // e.g. "hello@cliftonguitars.com" (shows an Email button)

  /* ---------- PRICES ----------
     Write the price exactly as you want it shown, e.g. "₱4,390".
     Empty "" = "Message us for the latest price".
     For products with different prices per model/color, use { "Variant name": "₱price" }.
     Source: Prices for 2026 – "new online price" column.                 */
  prices: {
    /* Electric */
    "pioneer":        "₱5,390",
    "phoenix":        "₱6,950",
    "telecaster":     "₱5,490",
    "staccato":       "₱18,400",
    /* Bass */
    "jazz-bass":      "4-string ₱6,830 · 5-string ₱7,415",
    "precision-bass": "4-string ₱6,330",
    "mini-bass":      { "Mini Jazz – Natural": "₱6,830", "Mini Precision – Surf Green": "₱6,330" },
    "stingray-bass":  "₱8,670",
    /* Acoustic */
    "a-series":       "₱6,650 · With pickups ₱7,900",
    "s-series":       "₱16,800 · With pickups ₱19,500",
    "k-series":       "₱6,450",
    "raven":          "₱3,150",
    "bitstring":      "₱1,790 · With pickups ₱2,090",
    "harmony":        "₱4,990",
    /* Ukulele */
    "cuk-520":        "₱1,989",
    "hapylele":       "₱849",
    "uke-clearance":  "₱1,400",
    /* Piano & drums */
    "fwp-01":         "₱19,980",
    "dwp-01":         "₱15,990",
    "e-drums":        { "MX-110": "₱12,940", "MX-210": "₱15,425", "MX-310": "₱19,430", "MX-410": "₱24,980" },
    "hss-setup":      "₱5,490",
    "headless":       "₱14,900",
    /* Accessories */
    "acc-bag":        "₱850 · Bass bag ₱950",
    "acc-cable":      "₱650",
    "acc-strings":    "₱360",
    "acc-nosi":       "₱160",
    "acc-capo":       "₱99"
  },


  /* ---------- SETUP SERVICE ----------
     e.g. "Basic setup ₱500 · Full setup ₱1,200 · Same-day for walk-ins"   */
  setupRates: "Full setup: ₱1,200",

  /* ---------- STORE POLICIES ----------
     Empty = "Message us for details".                                     */
  policies: {
    shipping: "Nationwide shipping via Shopee, Lazada, TikTok Shop and their partner couriers, plus LBC. Same-day delivery available via Lalamove.",       // e.g. "Nationwide via Shopee, Lazada & TikTok Shop. Metro Manila same-day available."
    payment:  "Cash on Delivery (COD), credit card, debit card and GCash. Payment details are sent only through our official Facebook page.",       // e.g. "Cash, GCash, Maya, bank transfer, card. COD via marketplaces."
    returns:  "We follow the standard return policies of Shopee, Lazada and TikTok Shop.",       // e.g. "7-day replacement for factory defects with complete packaging."
    warranty: "Up to 3 months warranty."        // e.g. "1-year limited warranty on electronics and amplifiers."
  }
};
