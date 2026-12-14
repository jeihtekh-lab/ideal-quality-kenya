/* ===== BANNER SLIDES - EDIT THESE =====
   Each slide is one block. To add a slide, copy a whole { ... }, block.
   tag    = small label at the top
   title  = big heading
   text   = one short line under it
   btn    = button words
   cat    = category the button opens (must match "cat" in products.js)
            If that category has no products yet, the button opens WhatsApp
            so the customer can ask for it.
   link   = (instead of cat) a section on the page, e.g. "#pay"
   image  = picture for the white card, saved in the images folder.
            If it is missing, the site uses the first photo from that category,
            and if there is none, the emoji.
   from/to = the two background colors
======================================== */
const SLIDE_SECONDS = 5;   // seconds each slide stays

const SLIDES = [
  { tag: "Smartphones", title: "Where Price Meets Quality",
    text: "Tecno, Infinix, Samsung, Itel, Redmi and more at honest prices.",
    btn: "Shop smartphones", cat: "Smartphones", emoji: "📱",
    image: "images/slide-phones.png", from: "#2a3f9f", to: "#1fa5f0" },

  { tag: "Laptops", title: "Laptops for work, school and play",
    text: "Ask us for what is in stock today and the best price.",
    btn: "See laptops", cat: "Laptops", emoji: "💻",
    image: "images/slide-laptops.png", from: "#7d1230", to: "#e0343c" },

  { tag: "Accessories", title: "Chargers, earphones, cases and more",
    text: "Everything your phone or laptop needs, in one place.",
    btn: "Shop accessories", cat: "Accessories", emoji: "🎧",
    image: "images/slide-accessories.png", from: "#0b5d52", to: "#1fb08a" },

  { tag: "Tablets", title: "Tablets for study and fun",
    text: "Pick a tablet that fits your budget.",
    btn: "Shop tablets", cat: "Tablets", emoji: "📲",
    image: "images/slide-tablets.png", from: "#3a1f8f", to: "#6a4bd8" },

  { tag: "Basic phones", title: "Simple phones, small prices",
    text: "Easy to use, good for calls and M-Pesa.",
    btn: "Shop basic phones", cat: "Feature phones", emoji: "📞",
    image: "images/slide-basic.png", from: "#7a4300", to: "#e08a1a" },

  { tag: "M-Pesa", title: "Pay easily with M-Pesa",
    text: "Order on WhatsApp, then pay by Till or Paybill.",
    btn: "How to pay", link: "#pay", emoji: "💰",
    image: "images/slide-mpesa.png", from: "#0a5a26", to: "#25a244" }
];
