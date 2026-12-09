/* ZaikaGo high-fidelity prototype (OFDMS portfolio project).
   Front-end only: no real payments, SMS or back end. Data is sample data. */
(function () {
  "use strict";

  // ------------------------------------------------------------------ helpers
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const rs = (n) => "Rs. " + Math.round(n).toLocaleString("en-PK");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem("zg_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("zg_" + k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } },
  };
  function toast(msg) {
    const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t);
    setTimeout(() => t.remove(), 2600);
  }
  function rng(seed) { let s = seed % 2147483647; if (s <= 0) s += 2147483646; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
  function hash(str) { let h = 7; for (const c of str) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h) + 1; }

  // ------------------------------------------------------------------ food illustrations (original SVG artwork)
  const BG = { biryani: ["#FDE7C4", "#F8C98A"], kebab: ["#FBD9C5", "#F2A77F"], karahi: ["#F9D3C0", "#E8936A"], pizza: ["#FDE2C2", "#F6B47A"],
    noodles: ["#FCE8C8", "#F3C27A"], salad: ["#DDF3DA", "#A7D9A0"], chai: ["#EEDFD0", "#CFAE8C"], dessert: ["#F6D9D0", "#E3A994"],
    naan: ["#FBEBD0", "#EDC88F"], raita: ["#E5F3EC", "#B9DFCB"], drink: ["#FBE0E6", "#F3A9B9"], pulao: ["#FCEBCB", "#EFC987"],
    sandwich: ["#FDEBD2", "#F0C38E"], soup: ["#FDE1C8", "#F2A66E"], bowl: ["#E3F2DE", "#B4DCA8"], tikka: ["#FBD6C0", "#EE9A6C"] };
  function dish(kind, seedStr, opts = {}) {
    const R = rng(hash(seedStr || kind)); const [c1, c2] = BG[kind] || BG.biryani; const id = "g" + hash(seedStr + kind);
    const W = opts.w || 400, H = opts.h || 260, cx = W / 2, cy = H / 2 + 6, pr = Math.min(W, H) * 0.38;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(kind)} illustration">
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
      <radialGradient id="${id}p" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#ECE7E1"/></radialGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#${id})"/>`;
    for (let i = 0; i < 7; i++) s += `<circle cx="${R() * W}" cy="${R() * H}" r="${8 + R() * 26}" fill="#fff" opacity="${0.08 + R() * 0.1}"/>`;
    // side props
    s += `<ellipse cx="${cx + pr * 0.12}" cy="${cy + pr * 0.14}" rx="${pr * 1.05}" ry="${pr * 1.02}" fill="#000" opacity=".12"/>`;
    const plate = (r = pr, fill = `url(#${id}p)`) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/><circle cx="${cx}" cy="${cy}" r="${r * 0.8}" fill="none" stroke="#DED6CC" stroke-width="2"/>`;
    const blobs = (n, rad, colors, rr, sx = 1) => { let o = ""; for (let i = 0; i < n; i++) { const a = R() * Math.PI * 2, d = Math.sqrt(R()) * rad; o += `<ellipse cx="${cx + Math.cos(a) * d * sx}" cy="${cy + Math.sin(a) * d}" rx="${rr * (0.7 + R() * 0.6)}" ry="${rr * (0.5 + R() * 0.5)}" transform="rotate(${R() * 180} ${cx + Math.cos(a) * d * sx} ${cy + Math.sin(a) * d})" fill="${colors[Math.floor(R() * colors.length)]}"/>`; } return o; };
    const leaves = (n, rad) => blobs(n, rad, ["#2F855A", "#38A169", "#276749"], 5);
    switch (kind) {
      case "biryani": case "pulao":
        s += plate() + blobs(260, pr * 0.72, kind === "biryani" ? ["#F6C453", "#FFF1CC", "#F2A93B", "#FFFFFF", "#E8891D"] : ["#F3DDB0", "#FFF6E0", "#E9C88A"], 3.2);
        s += blobs(6, pr * 0.45, ["#8B3A13", "#A0461A", "#7A2E0E"], 15) + leaves(14, pr * 0.6);
        s += `<path d="M ${cx + pr * 0.5} ${cy - pr * 0.55} a ${pr * 0.2} ${pr * 0.2} 0 0 1 ${pr * 0.3} ${pr * 0.25} z" fill="#FDE047" stroke="#CA8A04"/>`; break;
      case "kebab": case "tikka":
        s += plate();
        for (let i = 0; i < 4; i++) { const y = cy - pr * 0.42 + i * pr * 0.28; const col = kind === "tikka" ? "#C2410C" : "#7C2D12";
          s += `<rect x="${cx - pr * 0.55}" y="${y}" width="${pr * 1.1}" height="${pr * 0.2}" rx="${pr * 0.1}" fill="${col}"/>`;
          for (let j = 0; j < 4; j++) s += `<rect x="${cx - pr * 0.4 + j * pr * 0.25}" y="${y + 3}" width="5" height="${pr * 0.2 - 6}" rx="2" fill="#3F1D0B" opacity=".55"/>`; }
        for (let i = 0; i < 5; i++) s += `<circle cx="${cx + pr * (R() - 0.5) * 1.2}" cy="${cy + pr * 0.62}" r="${pr * 0.09}" fill="none" stroke="#F9A8D4" stroke-width="4"/>`;
        s += leaves(10, pr * 0.7); break;
      case "karahi": case "soup":
        s += `<circle cx="${cx}" cy="${cy}" r="${pr}" fill="#2D3748"/><circle cx="${cx}" cy="${cy}" r="${pr * 0.86}" fill="${kind === "soup" ? "#B45309" : "#C2410C"}"/>`;
        s += blobs(30, pr * 0.7, ["#E2722D", "#9A3412", "#F59E0B"], 6) + blobs(7, pr * 0.5, ["#FDE7C4", "#F5D0A9"], 13) + leaves(22, pr * 0.72);
        s += `<rect x="${cx + pr * 0.9}" y="${cy - 8}" width="${pr * 0.5}" height="16" rx="8" fill="#1A202C"/><rect x="${cx - pr * 1.4}" y="${cy - 8}" width="${pr * 0.5}" height="16" rx="8" fill="#1A202C"/>`; break;
      case "pizza":
        s += `<circle cx="${cx}" cy="${cy}" r="${pr}" fill="#E7A35A"/><circle cx="${cx}" cy="${cy}" r="${pr * 0.86}" fill="#DC2626"/>`;
        s += blobs(40, pr * 0.75, ["#FDE68A", "#FCD34D", "#FEF3C7"], 12);
        for (let i = 0; i < 9; i++) { const a = R() * 6.28, d = Math.sqrt(R()) * pr * 0.66; s += `<circle cx="${cx + Math.cos(a) * d}" cy="${cy + Math.sin(a) * d}" r="${pr * 0.1}" fill="#991B1B"/>`; }
        s += leaves(12, pr * 0.7);
        for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4; s += `<line x1="${cx - Math.cos(a) * pr}" y1="${cy - Math.sin(a) * pr}" x2="${cx + Math.cos(a) * pr}" y2="${cy + Math.sin(a) * pr}" stroke="#B45309" stroke-width="2" opacity=".6"/>`; } break;
      case "noodles":
        s += `<circle cx="${cx}" cy="${cy}" r="${pr}" fill="#1F2937"/><circle cx="${cx}" cy="${cy}" r="${pr * 0.85}" fill="#F7D488"/>`;
        for (let i = 0; i < 22; i++) { const y = cy - pr * 0.7 + R() * pr * 1.4, x = cx - pr * 0.7; let d = `M ${x} ${y}`; for (let k = 0; k < 6; k++) d += ` q ${pr * 0.12} ${(R() - 0.5) * 30} ${pr * 0.24} 0`; s += `<path d="${d}" stroke="#E0A93B" stroke-width="3" fill="none" opacity=".8"/>`; }
        s += blobs(10, pr * 0.6, ["#DC2626", "#16A34A", "#F97316"], 6) + `<line x1="${cx + pr * 0.3}" y1="${cy - pr * 1.2}" x2="${cx + pr * 0.05}" y2="${cy + pr * 0.2}" stroke="#7C4A1E" stroke-width="6"/><line x1="${cx + pr * 0.5}" y1="${cy - pr * 1.2}" x2="${cx + pr * 0.15}" y2="${cy + pr * 0.25}" stroke="#7C4A1E" stroke-width="6"/>`; break;
      case "salad": case "bowl":
        s += plate() + blobs(55, pr * 0.72, ["#22C55E", "#16A34A", "#4ADE80", "#15803D", "#86EFAC"], 13);
        s += blobs(9, pr * 0.6, ["#EF4444", "#DC2626"], 9) + blobs(8, pr * 0.6, ["#FEF9C3", "#D9F99D"], 9);
        if (kind === "bowl") s += blobs(70, pr * 0.35, ["#FDE68A", "#FEF3C7"], 3); break;
      case "chai":
        s += `<circle cx="${cx}" cy="${cy}" r="${pr}" fill="#F5F0EA"/><circle cx="${cx}" cy="${cy}" r="${pr * 0.62}" fill="#fff" stroke="#E5DED5" stroke-width="5"/>
          <circle cx="${cx}" cy="${cy}" r="${pr * 0.5}" fill="#B9825A"/><circle cx="${cx - pr * 0.1}" cy="${cy - pr * 0.1}" r="${pr * 0.18}" fill="#D2A47B" opacity=".7"/>
          <path d="M ${cx + pr * 0.6} ${cy - pr * 0.15} q ${pr * 0.35} ${pr * 0.15} 0 ${pr * 0.35}" stroke="#E5DED5" stroke-width="10" fill="none"/>`;
        s += blobs(3, pr * 0.3, ["#7C4A1E"], 3); break;
      case "dessert":
        s += plate() + `<circle cx="${cx}" cy="${cy}" r="${pr * 0.68}" fill="#F59E0B" opacity=".35"/>`;
        for (let i = 0; i < 3; i++) { const a = i * 2.1 + 0.3; s += `<circle cx="${cx + Math.cos(a) * pr * 0.3}" cy="${cy + Math.sin(a) * pr * 0.3}" r="${pr * 0.26}" fill="#7C2D12"/><circle cx="${cx + Math.cos(a) * pr * 0.3 - 6}" cy="${cy + Math.sin(a) * pr * 0.3 - 6}" r="${pr * 0.08}" fill="#fff" opacity=".35"/>`; }
        s += blobs(10, pr * 0.6, ["#16A34A", "#A3E635"], 3); break;
      case "naan":
        s += `<ellipse cx="${cx}" cy="${cy}" rx="${pr * 1.1}" ry="${pr * 0.75}" fill="#EBB868"/><ellipse cx="${cx}" cy="${cy}" rx="${pr}" ry="${pr * 0.66}" fill="#F3CF8D"/>` + blobs(30, pr * 0.6, ["#9A5B1D", "#7C4A1E", "#B7791F"], 5, 1.5) + leaves(10, pr * 0.5); break;
      case "raita":
        s += `<circle cx="${cx}" cy="${cy}" r="${pr}" fill="#fff" stroke="#E5E7EB" stroke-width="6"/><circle cx="${cx}" cy="${cy}" r="${pr * 0.82}" fill="#F8FAF5"/>` + leaves(40, pr * 0.65) + blobs(10, pr * 0.6, ["#BBF7D0"], 6); break;
      case "drink":
        s += `<circle cx="${cx}" cy="${cy}" r="${pr * 0.8}" fill="#fff" opacity=".7"/><circle cx="${cx}" cy="${cy}" r="${pr * 0.68}" fill="#FB7185"/>` + blobs(8, pr * 0.5, ["#FFE4E6", "#FECDD3"], 10) + leaves(6, pr * 0.4) + `<line x1="${cx + 10}" y1="${cy}" x2="${cx + pr}" y2="${cy - pr}" stroke="#16A34A" stroke-width="8" stroke-linecap="round"/>`; break;
      case "sandwich":
        s += plate();
        for (let i = 0; i < 3; i++) { const x = cx - pr * 0.6 + i * pr * 0.42; s += `<polygon points="${x},${cy + pr * 0.4} ${x + pr * 0.38},${cy + pr * 0.4} ${x + pr * 0.19},${cy - pr * 0.45}" fill="#F3D19C" stroke="#C08A3E" stroke-width="4"/><polygon points="${x + 8},${cy + pr * 0.32} ${x + pr * 0.3},${cy + pr * 0.32} ${x + pr * 0.19},${cy - pr * 0.25}" fill="#F87171"/>`; }
        s += leaves(8, pr * 0.7); break;
      default: s += plate();
    }
    return s + "</svg>";
  }

  // ------------------------------------------------------------------ sample data (matches the BA documents)
  const RESTAURANTS = [
    { id: "tt", name: "Tandoor Tales", cuisine: ["Pakistani", "BBQ"], rating: 4.5, reviews: 1240, time: "30-40 min", mins: 35, fee: 99, min: 500, open: true, area: "Gulberg III", art: "kebab", price: 2 },
    { id: "sr", name: "Spice Route Biryani", cuisine: ["Pakistani", "Biryani"], rating: 4.3, reviews: 860, time: "25-35 min", mins: 30, fee: 99, min: 600, open: true, area: "Model Town", art: "biryani", price: 1 },
    { id: "cc", name: "Crust & Co. Pizza", cuisine: ["Pizza", "Fast Food"], rating: 4.1, reviews: 530, time: "35-45 min", mins: 40, fee: 119, min: 800, open: true, area: "DHA Phase 3", art: "pizza", price: 2 },
    { id: "db", name: "Dragon Bowl", cuisine: ["Chinese"], rating: 4.2, reviews: 410, time: "30-40 min", mins: 35, fee: 99, min: 700, open: true, area: "Johar Town", art: "noodles", price: 2 },
    { id: "gl", name: "Green Leaf Salads", cuisine: ["Healthy", "Salads"], rating: 4.6, reviews: 320, time: "20-30 min", mins: 25, fee: 139, min: 500, open: true, area: "DHA Phase 5", art: "salad", price: 3 },
    { id: "ck", name: "Chai Khana Café", cuisine: ["Café", "Desserts"], rating: 4.4, reviews: 690, time: "20-30 min", mins: 25, fee: 99, min: 400, open: false, area: "Cantt", art: "chai", price: 1 },
  ];
  const MENUS = {
    tt: [
      { cat: "Biryani", items: [
        { id: "tt1", name: "Chicken Biryani", desc: "Aromatic basmati rice layered with spiced chicken, served with raita and salad.", price: 650, art: "biryani", popular: true,
          sizes: [{ n: "Single", p: 650 }, { n: "Full", p: 1150 }], addons: [{ n: "Extra raita", p: 80 }, { n: "Extra chicken piece", p: 200 }] },
        { id: "tt2", name: "Beef Pulao", desc: "Slow-cooked beef yakhni pulao with caramelised onions.", price: 720, art: "pulao" } ] },
      { cat: "BBQ & Kebabs", items: [
        { id: "tt3", name: "Seekh Kebab (4 pcs)", desc: "Minced beef kebabs grilled over charcoal, with mint chutney.", price: 420, art: "kebab", popular: true },
        { id: "tt4", name: "Chicken Tikka (2 pcs)", desc: "Leg and breast pieces marinated overnight in tikka masala.", price: 480, art: "tikka" },
        { id: "tt5", name: "Malai Boti", desc: "Creamy boneless chicken cubes, mildly spiced.", price: 690, art: "tikka" } ] },
      { cat: "Karahi", items: [
        { id: "tt6", name: "Chicken Karahi (Half)", desc: "Tomato-based karahi with green chillies, ginger and fresh coriander.", price: 1450, art: "karahi", popular: true },
        { id: "tt7", name: "Mutton Karahi (Half)", desc: "Tender mutton cooked in a traditional wok, Peshawari style.", price: 2450, art: "karahi" } ] },
      { cat: "Breads", items: [
        { id: "tt8", name: "Garlic Naan", desc: "Tandoor-baked naan brushed with garlic butter.", price: 120, art: "naan" },
        { id: "tt9", name: "Roghni Naan", desc: "Soft naan topped with sesame seeds.", price: 90, art: "naan" } ] },
      { cat: "Sides & Drinks", items: [
        { id: "tt10", name: "Mint Raita", desc: "Yoghurt with mint, cucumber and cumin.", price: 120, art: "raita" },
        { id: "tt11", name: "Mint Margarita", desc: "Chilled lemon and mint drink.", price: 250, art: "drink" } ] },
    ],
    sr: [{ cat: "Biryani", items: [
      { id: "sr1", name: "Chicken Biryani", desc: "House special, medium spicy.", price: 600, art: "biryani" },
      { id: "sr2", name: "Sindhi Biryani", desc: "With potatoes, plums and extra masala.", price: 650, art: "biryani" },
      { id: "sr3", name: "Beef Biryani", desc: "Tender beef, slow-cooked dum style.", price: 700, art: "pulao" },
      { id: "sr4", name: "Raita", desc: "Fresh yoghurt raita.", price: 100, art: "raita" } ] }],
    cc: [{ cat: "Pizza", items: [
      { id: "cc1", name: "Margherita Pizza (Medium)", desc: "Tomato sauce, mozzarella and basil.", price: 1099, art: "pizza" },
      { id: "cc2", name: "Chicken Tikka Pizza (Medium)", desc: "Tikka chunks, onions, green peppers.", price: 1399, art: "pizza" },
      { id: "cc3", name: "Garlic Bread", desc: "Four slices with herb butter.", price: 450, art: "naan" } ] }],
    db: [{ cat: "Mains", items: [
      { id: "db1", name: "Chicken Chow Mein", desc: "Wok-tossed noodles with vegetables.", price: 850, art: "noodles" },
      { id: "db2", name: "Chicken Manchurian with Rice", desc: "Tangy Manchurian gravy and egg fried rice.", price: 950, art: "karahi" },
      { id: "db3", name: "Hot & Sour Soup", desc: "Classic spicy and tangy soup.", price: 450, art: "soup" } ] }],
    gl: [{ cat: "Salads & Bowls", items: [
      { id: "gl1", name: "Grilled Chicken Salad", desc: "Greens, grilled chicken, cherry tomatoes, lemon dressing.", price: 990, art: "salad" },
      { id: "gl2", name: "Quinoa Power Bowl", desc: "Quinoa, chickpeas, avocado, seasonal vegetables.", price: 1150, art: "bowl" },
      { id: "gl3", name: "Fresh Orange Juice", desc: "Freshly squeezed, no added sugar.", price: 380, art: "drink" } ] }],
    ck: [{ cat: "Café", items: [
      { id: "ck1", name: "Doodh Patti Chai", desc: "Strong milk tea, Lahori style.", price: 180, art: "chai" },
      { id: "ck2", name: "Gulab Jamun (3 pcs)", desc: "Warm, soaked in cardamom syrup.", price: 250, art: "dessert" },
      { id: "ck3", name: "Club Sandwich", desc: "Chicken, egg and vegetables with fries.", price: 550, art: "sandwich" } ] }],
  };
  const PROMOS = { ZAIKA100: { off: 100, min: 1000, active: true, expires: "31 Dec 2026" }, WELCOME50: { off: 50, min: 500, active: false, expires: "30 Jun 2026" } };
  const COD_LIMIT = 10000;
  const STATUS = ["Placed", "Accepted", "Preparing", "Ready for Pickup", "Out for Delivery", "Delivered"];

  // ------------------------------------------------------------------ state
  const S = {
    user: store.get("user", { name: "Ayesha Khan", mobile: "+92 321 4567890", email: "ayesha.khan@example.com", loggedIn: true }),
    cart: store.get("cart", { rid: null, items: [] }),
    promo: null, pay: "cod",
    order: store.get("order", null),
    soldOut: store.get("soldOut", ["tt3"]),
    storeOpen: store.get("storeOpen", true),
    filters: { cuisine: [], rating: 0, open: false, sort: "relevance" },
    addr: "home",
    approvals: [{ id: 1, name: "Karachi Kitchen", area: "Johar Town" }, { id: 2, name: "Lassi Lane", area: "Model Town" }, { id: 3, name: "Saag & Co.", area: "Cantt" }],
    complaints: [
      { id: "CMP-1043", type: "Missing item", rest: "Tandoor Tales", when: "2 h ago", status: "Open" },
      { id: "CMP-1042", type: "Late delivery", rest: "Dragon Bowl", when: "5 h ago", status: "In Progress" },
      { id: "CMP-1039", type: "Wrong item", rest: "Crust & Co. Pizza", when: "1 d ago", status: "Resolved" },
      { id: "CMP-1037", type: "Quality", rest: "Spice Route Biryani", when: "2 d ago", status: "Closed" } ],
    timer: null,
  };
  const save = () => { store.set("cart", S.cart); store.set("order", S.order); store.set("soldOut", S.soldOut); store.set("storeOpen", S.storeOpen); store.set("user", S.user); };
  const R = (id) => RESTAURANTS.find((r) => r.id === id);
  const isOpen = (r) => (r.id === "tt" ? S.storeOpen : r.open);
  const allItems = (rid) => (MENUS[rid] || []).flatMap((c) => c.items);
  function totals() {
    const r = R(S.cart.rid); const sub = S.cart.items.reduce((a, i) => a + i.price * i.qty, 0);
    const fee = S.cart.items.length ? (r ? r.fee : 99) : 0;
    let disc = 0; if (S.promo && PROMOS[S.promo] && sub >= PROMOS[S.promo].min) disc = PROMOS[S.promo].off;
    return { sub, fee, disc, total: Math.max(0, sub + fee - disc), count: S.cart.items.reduce((a, i) => a + i.qty, 0), min: r ? r.min : 0 };
  }

  // ------------------------------------------------------------------ chrome
  const logo = `<a class="logo" href="#/home" aria-label="ZaikaGo home"><span class="logo-mark"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 13a8 8 0 0 0 16 0H4Z" fill="#fff"/><path d="M9 4c0 2 2 2 2 4M13 3c0 2 2 2 2 4" stroke="#FED7AA" stroke-width="2" stroke-linecap="round"/></svg></span><span>Zaika<span class="go">Go</span></span></a>`;
  function custNav() {
    const t = totals();
    return `<header class="topnav"><div class="container">${logo}
      <span class="loc" title="Delivery address">📍 Deliver to: <b>DHA Phase 5, Lahore</b></span>
      <form class="search" onsubmit="event.preventDefault(); location.hash='#/restaurants?q='+encodeURIComponent(this.q.value)">
        <span aria-hidden="true">🔍</span><input name="q" aria-label="Search restaurants or dishes" placeholder="Search restaurants or dishes, e.g. biryani"></form>
      <nav class="navlinks"><a class="hide-sm" href="#/restaurants">Restaurants</a><a class="hide-sm" href="#/profile">My Orders</a>
        <a class="cart-pill" href="#/cart" aria-label="Cart">🛒 <span>${t.count ? rs(t.total) : "Cart"}</span>${t.count ? ` · ${t.count}` : ""}</a>
        <a href="#/profile" class="avatar" title="${esc(S.user.name)}">${S.user.name.split(" ").map((p) => p[0]).join("")}</a></nav></div></header>`;
  }
  const footer = `<footer class="footer"><div class="container" style="display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap"><span>© 2026 ZaikaGo (fictional brand) · Lahore pilot</span><span>About · Partner with us · Ride with us · Help · Privacy</span></div></footer>`;
  function portalNav(kind) {
    const who = kind === "admin" ? ["ZaikaGo Admin", "SM", "Sana Malik"] : ["Tandoor Tales · Restaurant Portal", "BA", "Bilal Ahmed"];
    return `<header class="topnav"><div class="container" style="max-width:none">${logo}<span class="muted small" style="margin-left:8px">${who[0]}</span>
      <span style="flex:1"></span><span class="small muted">${who[2]}</span><span class="avatar">${who[1]}</span></div></header>`;
  }
  function side(kind, active) {
    const links = kind === "admin"
      ? [["#/admin", "📊", "Overview"], ["#/admin", "🧾", "Orders"], ["#/admin", "🏪", "Restaurants"], ["#/admin", "👥", "Users & riders"], ["#/admin", "💬", "Complaints"], ["#/admin", "🏷️", "Promo codes"], ["#/admin", "📜", "Audit log"]]
      : [["#/r/dashboard", "📊", "Dashboard"], ["#/r/orders", "🧾", "Orders"], ["#/r/dashboard#menu", "📋", "Menu"], ["#/r/dashboard", "📈", "Reports"], ["#/r/dashboard", "⚙️", "Settings"]];
    return `<aside class="side"><div class="label">${kind === "admin" ? "Administration" : "Restaurant"}</div>${links.map(([h, i, l]) => `<a href="${h}" class="${l === active ? "on" : ""}"><span>${i}</span>${l}</a>`).join("")}</aside>`;
  }

  // ------------------------------------------------------------------ screens
  const V = {};

  V.login = () => `<div class="auth"><div class="auth-art">${dish("biryani", "auth1", { w: 800, h: 900 })}
      <div class="quote"><h2>Your favourite Lahore food, delivered on time.</h2><p>Track every order from kitchen to doorstep.</p></div></div>
    <div class="auth-form"><div class="inner">${logo}<h1 style="margin:28px 0 6px">Welcome back</h1><p class="muted" style="margin:0 0 24px">Log in to order from restaurants near you.</p>
      <form id="loginForm" novalidate>
        <div class="field"><label for="lid">Mobile number or email</label><input class="input" id="lid" placeholder="+92 3XX XXXXXXX" value="+92 321 4567890"></div>
        <div class="field"><label for="lpw">Password</label><input class="input" id="lpw" type="password" placeholder="Your password"><span class="hint">Demo: any password with 8+ characters and a number logs in. "Wrong1234" shows the error.</span></div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px"><label class="check"><input type="checkbox"> Keep me logged in</label><a href="#/login" onclick="ZG.toast('An OTP would be sent to your registered mobile number (FR-005).');return false;">Forgot password?</a></div>
        <div id="loginErr"></div>
        <button class="btn btn-primary btn-block" type="submit">Log in</button></form>
      <p class="muted" style="text-align:center;margin-top:24px">New to ZaikaGo? <a href="#/register"><b>Create an account</b></a></p></div></div></div>`;
  V.login.after = () => {
    let fails = 0;
    $("#loginForm").onsubmit = (e) => {
      e.preventDefault(); const pw = $("#lpw").value; const box = $("#loginErr");
      if (pw === "Wrong1234" || pw.length < 8 || !/\d/.test(pw)) {
        fails++;
        box.innerHTML = fails >= 5 ? `<div class="alert alert-danger" style="margin-bottom:14px">🔒 Too many failed attempts. Try again in 15 minutes or reset your password.</div>`
          : `<div class="alert alert-danger" style="margin-bottom:14px">Incorrect mobile number/email or password. (${5 - fails} attempt${5 - fails === 1 ? "" : "s"} left before a 15-minute lock)</div>`;
        return;
      }
      S.user.loggedIn = true; save(); toast("Logged in. Welcome back, Ayesha!"); location.hash = "#/home";
    };
  };

  V.register = () => `<div class="auth"><div class="auth-art">${dish("karahi", "auth2", { w: 800, h: 900 })}
      <div class="quote"><h2>Join ZaikaGo</h2><p>See the full price before you order, pay your way, and track every step.</p></div></div>
    <div class="auth-form"><div class="inner">${logo}<h1 style="margin:28px 0 6px">Create your account</h1><p class="muted" id="regStep" style="margin:0 0 24px">Step 1 of 2 · Your details</p>
      <form id="regForm" novalidate>
        <div class="field"><label for="rn">Full name</label><input class="input" id="rn" placeholder="e.g. Ayesha Khan"><span class="err" id="rnE"></span></div>
        <div class="field"><label for="rm">Mobile number</label><input class="input" id="rm" placeholder="+92 3XX XXXXXXX"><span class="err" id="rmE"></span><span class="hint">Try +92 300 1234567 to see the "already registered" message.</span></div>
        <div class="field"><label for="re">Email</label><input class="input" id="re" type="email" placeholder="name@example.com"><span class="err" id="reE"></span></div>
        <div class="field"><label for="rp">Password</label><input class="input" id="rp" type="password" placeholder="At least 8 characters">
          <div class="pw-rules" id="pwr"><span class="no">○ 8+ characters</span><span class="no">○ a letter</span><span class="no">○ a number</span></div></div>
        <label class="check" style="margin-bottom:18px"><input type="checkbox" id="rt"> I agree to the Terms and Privacy Policy</label>
        <button class="btn btn-primary btn-block" id="regBtn" type="submit" disabled>Create account</button></form>
      <form id="otpForm" style="display:none">
        <p>Enter the 6-digit code sent to <b id="otpNum"></b>. It is valid for 5 minutes.</p>
        <div class="otp" style="margin:16px 0">${"<input maxlength='1' inputmode='numeric' aria-label='OTP digit'>".repeat(6)}</div>
        <p class="hint">Demo OTP: <b>123456</b> · Resends left: <span id="resends">3</span> · <a href="#/register" id="resend">Resend code</a></p><div id="otpErr"></div>
        <button class="btn btn-primary btn-block" type="submit">Verify and continue</button></form>
      <p class="muted" style="text-align:center;margin-top:24px">Already have an account? <a href="#/login"><b>Log in</b></a></p></div></div></div>`;
  V.register.after = () => {
    const rules = () => {
      const p = $("#rp").value, ok = [p.length >= 8, /[A-Za-z]/.test(p), /\d/.test(p)], lbl = ["8+ characters", "a letter", "a number"];
      $("#pwr").innerHTML = ok.map((o, i) => `<span class="${o ? "ok" : "no"}">${o ? "✓" : "○"} ${lbl[i]}</span>`).join("");
      const valid = /^[A-Za-z ]{2,50}$/.test($("#rn").value.trim()) && /^\+92\s?3\d{2}\s?\d{7}$/.test($("#rm").value.trim()) && /^\S+@\S+\.\S+$/.test($("#re").value.trim()) && ok.every(Boolean) && $("#rt").checked;
      $("#regBtn").disabled = !valid;
    };
    $$("#regForm input").forEach((i) => i.addEventListener("input", rules));
    $("#rn").onblur = () => ($("#rnE").textContent = /^[A-Za-z ]{2,50}$/.test($("#rn").value.trim()) ? "" : "Please enter your full name using letters only.");
    $("#rm").onblur = () => {
      const v = $("#rm").value.trim();
      $("#rmE").textContent = !/^\+92\s?3\d{2}\s?\d{7}$/.test(v) ? "Enter a valid mobile number, e.g. +92 300 1234567." : v.replace(/\s/g, "") === "+923001234567" ? "This number is already registered. Log in instead?" : "";
      $("#rm").classList.toggle("invalid", !!$("#rmE").textContent);
    };
    $("#re").onblur = () => ($("#reE").textContent = /^\S+@\S+\.\S+$/.test($("#re").value.trim()) ? "" : "Enter a valid email address.");
    $("#regForm").onsubmit = (e) => {
      e.preventDefault(); $("#rm").onblur(); if ($("#rmE").textContent) return;
      $("#regForm").style.display = "none"; $("#otpForm").style.display = "block"; $("#regStep").textContent = "Step 2 of 2 · Verify your number"; $("#otpNum").textContent = $("#rm").value;
      const boxes = $$(".otp input"); boxes[0].focus();
      boxes.forEach((b, i) => b.addEventListener("input", () => { if (b.value && boxes[i + 1]) boxes[i + 1].focus(); }));
    };
    let left = 3;
    $("#resend").onclick = (e) => { e.preventDefault(); if (left === 0) { $("#otpErr").innerHTML = `<div class="alert alert-warning">Too many attempts. Try again in 30 minutes.</div>`; return; } left--; $("#resends").textContent = left; toast("A new code has been sent."); };
    $("#otpForm").onsubmit = (e) => {
      e.preventDefault(); const code = $$(".otp input").map((b) => b.value).join("");
      if (code !== "123456") { $("#otpErr").innerHTML = `<div class="alert alert-danger" style="margin-bottom:12px">The code is incorrect or has expired. Request a new code.</div>`; return; }
      S.user = { name: $("#rn").value.trim(), mobile: $("#rm").value.trim(), email: $("#re").value.trim(), loggedIn: true }; save();
      toast("Welcome to ZaikaGo"); location.hash = "#/home";
    };
  };

  function rcard(r) {
    const open = isOpen(r);
    return `<a class="card rcard ${open ? "" : "unavailable"}" href="#/restaurant/${r.id}"><div class="media">${dish(r.art, r.id)}
      ${open ? "" : `<span class="badge b-neutral ribbon">Currently unavailable</span>`}</div>
      <div class="body"><h3>${esc(r.name)}</h3><div class="muted small">${r.cuisine.join(", ")} · ${r.area}</div>
      <div class="meta"><span class="rating">${r.rating}</span><span>${r.time}</span><span>${rs(r.fee)} delivery</span><span>Min ${rs(r.min)}</span></div></div></a>`;
  }

  V.home = () => `${custNav()}<main class="container page">
    <section class="hero"><div><span class="badge" style="background:rgba(255,255,255,.2);color:#fff">Lahore pilot</span>
      <h1 style="margin:12px 0 10px">Hungry, ${esc(S.user.name.split(" ")[0])}? Dinner is a few taps away.</h1>
      <p style="margin:0 0 18px;opacity:.95">Use <span class="code">ZAIKA100</span> for Rs. 100 off orders of Rs. 1,000 or more. Valid until 31 Dec 2026.</p>
      <a class="btn" style="background:#fff;color:var(--brand-700)" href="#/restaurants">Browse restaurants</a></div>
      <div class="hero-art" style="height:220px;border-radius:16px;overflow:hidden">${dish("biryani", "hero", { w: 420, h: 220 })}</div></section>
    <div class="section-head"><h2>What are you craving?</h2></div>
    <div class="cuisines">${[["Biryani", "biryani"], ["BBQ", "kebab"], ["Pizza", "pizza"], ["Chinese", "noodles"], ["Healthy", "salad"], ["Desserts", "dessert"], ["Café", "chai"]]
      .map(([c, a]) => `<a class="cuisine" href="#/restaurants?cuisine=${encodeURIComponent(c)}"><div class="ic">${dish(a, "c" + c, { w: 104, h: 104 })}</div>${c}</a>`).join("")}</div>
    <div class="section-head"><h2>Popular near you</h2><a href="#/restaurants"><b>See all restaurants →</b></a></div>
    <div class="grid g4">${RESTAURANTS.slice(0, 4).map(rcard).join("")}</div>
    <div class="section-head"><h2>Healthy & quick</h2></div>
    <div class="grid g4">${RESTAURANTS.slice(4).map(rcard).join("")}</div></main>${footer}`;

  V.restaurants = (q) => {
    const params = new URLSearchParams(q || ""); const term = (params.get("q") || "").toLowerCase();
    if (params.get("cuisine") && !S.filters.cuisine.length) S.filters.cuisine = [params.get("cuisine")];
    const F = S.filters;
    let list = RESTAURANTS.filter((r) => {
      const hay = (r.name + " " + r.cuisine.join(" ") + " " + allItems(r.id).map((i) => i.name).join(" ")).toLowerCase();
      if (term && !hay.includes(term)) return false;
      if (F.cuisine.length && !F.cuisine.some((c) => r.cuisine.includes(c) || (c === "BBQ" && r.cuisine.includes("BBQ")))) return false;
      if (F.rating && r.rating < F.rating) return false;
      if (F.open && !isOpen(r)) return false; return true;
    });
    const sorters = { relevance: () => 0, rating: (a, b) => b.rating - a.rating, time: (a, b) => a.mins - b.mins, fee: (a, b) => a.fee - b.fee };
    list.sort(sorters[F.sort]); list.sort((a, b) => isOpen(b) - isOpen(a));
    const cuisines = ["Pakistani", "BBQ", "Biryani", "Pizza", "Chinese", "Healthy", "Café"];
    return `${custNav()}<main class="container page"><h1>${term ? `Results for “${esc(term)}”` : "Restaurants delivering to DHA Phase 5"}</h1>
      <p class="muted">${list.length} restaurant${list.length === 1 ? "" : "s"} found · only restaurants that deliver to your address are shown</p>
      <div class="layout-filter" style="margin-top:20px"><aside class="card pad filter"><h3>Filters</h3>
        <h4>Cuisine</h4>${cuisines.map((c) => `<label class="check" style="margin-bottom:8px"><input type="checkbox" data-cuisine="${c}" ${F.cuisine.includes(c) ? "checked" : ""}> ${c}</label>`).join("")}
        <h4>Minimum rating</h4><div class="chips">${[0, 4, 4.5].map((v) => `<button class="chip ${F.rating === v ? "on" : ""}" data-rating="${v}">${v ? v + "+" : "Any"}</button>`).join("")}</div>
        <h4>Availability</h4><label class="check"><input type="checkbox" id="fopen" ${F.open ? "checked" : ""}> Open now</label>
        <button class="btn btn-ghost btn-sm" style="margin-top:16px;padding-left:0" id="fclear">Clear all filters</button></aside>
      <section><div class="chips" style="margin-bottom:16px;align-items:center"><span class="muted small" style="margin-right:4px">Sort by</span>
        ${[["relevance", "Relevance"], ["rating", "Rating"], ["time", "Delivery time"], ["fee", "Delivery fee"]].map(([k, l]) => `<button class="chip ${F.sort === k ? "on" : ""}" data-sort="${k}">${l}</button>`).join("")}</div>
        ${list.length ? list.map((r) => { const open = isOpen(r); return `<a class="card rrow ${open ? "" : "rcard unavailable"}" href="#/restaurant/${r.id}" style="margin-bottom:14px;color:inherit;text-decoration:none">
          <div class="media">${dish(r.art, r.id)}</div><div><h3>${esc(r.name)}</h3><div class="muted small">${r.cuisine.join(", ")} · ${r.area}</div>
          <div class="meta" style="display:flex;gap:14px;flex-wrap:wrap;font-size:13px;margin-top:8px"><span class="rating">${r.rating}</span><span>⏱ ${r.time}</span><span>🛵 ${rs(r.fee)}</span><span>Min order ${rs(r.min)}</span></div></div>
          <div>${open ? `<span class="badge b-success">Open</span>` : `<span class="badge b-neutral">Currently unavailable</span>`}</div></a>`; }).join("")
        : `<div class="card pad" style="text-align:center"><h3>No restaurants found${term ? ` for “${esc(term)}”` : ""}</h3><p class="muted">Try another dish, or clear your filters.</p><button class="btn btn-secondary" id="fclear2">Clear filters</button></div>`}
      </section></div></main>${footer}`;
  };
  V.restaurants.after = (q) => {
    const re = () => render();
    $$("[data-cuisine]").forEach((c) => (c.onchange = () => { const v = c.dataset.cuisine; S.filters.cuisine = c.checked ? [...S.filters.cuisine, v] : S.filters.cuisine.filter((x) => x !== v); re(); }));
    $$("[data-rating]").forEach((c) => (c.onclick = () => { S.filters.rating = +c.dataset.rating; re(); }));
    $$("[data-sort]").forEach((c) => (c.onclick = () => { S.filters.sort = c.dataset.sort; re(); }));
    $("#fopen").onchange = (e) => { S.filters.open = e.target.checked; re(); };
    const clr = () => { S.filters = { cuisine: [], rating: 0, open: false, sort: "relevance" }; location.hash = "#/restaurants"; };
    $("#fclear").onclick = clr; if ($("#fclear2")) $("#fclear2").onclick = clr;
  };

  function miniCart() {
    const t = totals(); const r = R(S.cart.rid);
    if (!t.count) return `<div class="card pad mini-cart"><h3>Your cart</h3><p class="muted small">Your cart is empty. Add items to get started.</p></div>`;
    return `<div class="card pad mini-cart"><h3>Your cart</h3><p class="muted small" style="margin-top:2px">${esc(r.name)}</p>
      ${S.cart.items.map((i) => `<div class="line"><span>${i.qty} × ${esc(i.name)}</span><span>${rs(i.price * i.qty)}</span></div>`).join("")}
      <div class="line"><span>Delivery fee</span><span>${rs(t.fee)}</span></div><div class="line total"><span>Total</span><span>${rs(t.total)}</span></div>
      ${t.sub < t.min ? `<div class="alert alert-warning" style="margin:10px 0">Add ${rs(t.min - t.sub)} more to place this order</div>` : ""}
      <a class="btn btn-primary btn-block" href="#/cart" style="margin-top:10px">View cart</a></div>`;
  }

  V.restaurant = (id) => {
    const r = R(id) || RESTAURANTS[0]; const open = isOpen(r); const menu = MENUS[r.id];
    return `${custNav()}<main class="container page"><div class="restaurant-head">${dish(r.art, r.id + "head", { w: 1200, h: 210 })}</div>
      <div class="card pad restaurant-info" style="max-width:720px"><div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap"><div><h1>${esc(r.name)}</h1>
        <p class="muted" style="margin:4px 0">${r.cuisine.join(", ")} · ${r.area} · <span class="rating">${r.rating}</span> (${r.reviews.toLocaleString()} ratings)</p>
        <p style="margin:0" class="small">⏱ ${r.time} · 🛵 ${rs(r.fee)} delivery · Min order ${rs(r.min)} · ${open ? "Open until 11:30 pm" : "Not taking orders right now"}</p></div>
        <div>${open ? `<span class="badge b-success">Open</span>` : `<span class="badge b-neutral">Currently unavailable</span>`}</div></div></div>
      ${open ? "" : `<div class="alert alert-warning" style="margin-top:16px">This restaurant is currently unavailable. You can view the menu but cannot add items to your cart.</div>`}
      <div class="menu-layout" style="margin-top:24px"><nav class="cat-nav card pad" style="padding:10px">${menu.map((c, i) => `<a href="#/restaurant/${r.id}" data-cat="${i}" class="${i === 0 ? "on" : ""}">${c.cat}</a>`).join("")}</nav>
        <section>${menu.map((c, i) => `<div class="card" id="cat${i}" style="margin-bottom:18px"><h2 style="padding:18px 18px 6px">${c.cat}</h2>
          ${c.items.map((it) => { const so = S.soldOut.includes(it.id);
            return `<div class="item ${so ? "soldout" : ""}"><div><h3>${esc(it.name)} ${it.popular ? `<span class="badge b-brand">Popular</span>` : ""}</h3>
              <p class="muted small" style="margin:4px 0 8px">${esc(it.desc)}</p><span class="price">${it.sizes ? `From ${rs(it.price)}` : rs(it.price)}</span>
              ${so ? ` <span class="badge b-neutral">Sold out</span>` : ""}</div>
              <div class="thumb">${dish(it.art, it.id, { w: 208, h: 208 })}${so || !open ? "" : `<button class="icon-btn add" data-add="${it.id}" aria-label="Add ${esc(it.name)}">+</button>`}</div></div>`; }).join("")}</div>`).join("")}</section>
        <div>${miniCart()}</div></div></main>${footer}`;
  };
  V.restaurant.after = (id) => {
    const r = R(id) || RESTAURANTS[0];
    $$("[data-cat]").forEach((a) => (a.onclick = (e) => { e.preventDefault(); $("#cat" + a.dataset.cat).scrollIntoView({ behavior: "smooth", block: "start" }); $$("[data-cat]").forEach((x) => x.classList.remove("on")); a.classList.add("on"); }));
    $$("[data-add]").forEach((b) => (b.onclick = () => itemModal(r, allItems(r.id).find((i) => i.id === b.dataset.add))));
  };

  function modal(html, onMount) {
    const m = document.createElement("div"); m.className = "modal-back"; m.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}</div>`;
    m.addEventListener("click", (e) => { if (e.target === m) m.remove(); }); document.body.appendChild(m); if (onMount) onMount(m); return m;
  }
  function addToCart(r, line) {
    const doAdd = () => {
      if (S.cart.rid !== r.id) S.cart = { rid: r.id, items: [] };
      const ex = S.cart.items.find((i) => i.key === line.key);
      if (ex) ex.qty = Math.min(20, ex.qty + line.qty); else S.cart.items.push(line);
      save(); toast(`Added ${line.qty} × ${line.name}`); render();
    };
    if (S.cart.rid && S.cart.rid !== r.id && S.cart.items.length) {
      const m = modal(`<div class="pad"><h3>Start a new cart?</h3><p class="muted">Your ${esc(R(S.cart.rid).name)} items will be removed. A cart can only contain items from one restaurant.</p>
        <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:18px"><button class="btn btn-secondary" id="mc">Cancel</button><button class="btn btn-primary" id="mo">Start new cart</button></div></div>`);
      $("#mc", m).onclick = () => m.remove(); $("#mo", m).onclick = () => { m.remove(); S.cart = { rid: null, items: [] }; doAdd(); };
    } else doAdd();
  }
  function itemModal(r, it) {
    let size = null, adds = [], qty = 1;
    const price = () => ((size !== null ? it.sizes[size].p : it.price) + adds.reduce((a, k) => a + it.addons[k].p, 0)) * qty;
    const m = modal(`<div class="media">${dish(it.art, it.id + "m", { w: 440, h: 170 })}</div><div class="pad"><h2>${esc(it.name)}</h2><p class="muted small">${esc(it.desc)}</p>
      ${it.sizes ? `<h4 style="margin:16px 0 8px">Size <span class="badge b-warning">Required</span></h4>${it.sizes.map((s, i) => `<label class="opt" data-size="${i}"><input type="radio" name="sz"><span style="flex:1">${s.n}</span><b>${rs(s.p)}</b></label>`).join("")}` : ""}
      ${it.addons ? `<h4 style="margin:16px 0 8px">Add-ons <span class="muted small">(optional)</span></h4>${it.addons.map((a, i) => `<label class="opt" data-addon="${i}"><input type="checkbox"><span style="flex:1">${a.n}</span><b>+${rs(a.p)}</b></label>`).join("")}` : ""}
      <div style="display:flex;align-items:center;justify-content:space-between;margin:18px 0"><b>Quantity</b><span class="qty"><button class="icon-btn" id="qm">−</button><b id="qv">1</b><button class="icon-btn" id="qp">+</button></span></div>
      <div id="mErr"></div><button class="btn btn-primary btn-block" id="madd">Add to cart · <span id="mp">${rs(it.price)}</span></button></div>`, (m) => {
      const upd = () => { $("#qv", m).textContent = qty; $("#mp", m).textContent = rs(price()); };
      $$("[data-size]", m).forEach((o) => (o.onclick = () => { size = +o.dataset.size; $$("[data-size]", m).forEach((x) => x.classList.toggle("on", x === o)); o.querySelector("input").checked = true; upd(); }));
      $$("[data-addon]", m).forEach((o) => (o.querySelector("input").onchange = (e) => { const k = +o.dataset.addon; adds = e.target.checked ? [...adds, k] : adds.filter((x) => x !== k); o.classList.toggle("on", e.target.checked); upd(); }));
      $("#qm", m).onclick = () => { qty = Math.max(1, qty - 1); upd(); };
      $("#qp", m).onclick = () => { if (qty >= 20) { $("#mErr", m).innerHTML = `<div class="alert alert-warning" style="margin-bottom:10px">You can add between 1 and 20 of this item.</div>`; return; } qty++; upd(); };
      $("#madd", m).onclick = () => {
        if (it.sizes && size === null) { $("#mErr", m).innerHTML = `<div class="alert alert-danger" style="margin-bottom:10px">Please choose a size.</div>`; return; }
        const label = it.name + (size !== null ? ` (${it.sizes[size].n})` : "") + (adds.length ? " + " + adds.map((k) => it.addons[k].n).join(", ") : "");
        const unit = price() / qty; m.remove();
        addToCart(r, { key: it.id + "|" + size + "|" + adds.join(","), id: it.id, name: label, price: unit, qty, art: it.art });
      };
    });
  }

  V.cart = () => {
    const t = totals(); const r = R(S.cart.rid);
    if (!t.count) return `${custNav()}<main class="container page" style="text-align:center;max-width:560px"><div style="height:200px;border-radius:16px;overflow:hidden;margin:20px 0">${dish("salad", "empty", { w: 560, h: 200 })}</div>
      <h1>Your cart is empty</h1><p class="muted">Add dishes from a restaurant to start an order.</p><a class="btn btn-primary" href="#/restaurants">Browse restaurants</a></main>${footer}`;
    return `${custNav()}<main class="container page"><h1>Your cart</h1><p class="muted">From <a href="#/restaurant/${r.id}"><b>${esc(r.name)}</b></a></p>
      <div class="grid" style="grid-template-columns:1fr 360px;margin-top:18px" id="cartGrid"><section class="card">
        ${S.cart.items.map((i, k) => `<div class="item" style="grid-template-columns:72px 1fr auto auto;align-items:center"><div class="thumb" style="width:72px;height:72px">${dish(i.art, i.id, { w: 144, h: 144 })}</div>
          <div><h3 style="font-size:15px">${esc(i.name)}</h3><span class="muted small">${rs(i.price)} each</span><br><a href="#/cart" data-rm="${k}" class="small">Remove</a></div>
          <span class="qty"><button class="icon-btn" data-dec="${k}" aria-label="Decrease">−</button><b>${i.qty}</b><button class="icon-btn" data-inc="${k}" aria-label="Increase">+</button></span>
          <b style="min-width:90px;text-align:right">${rs(i.price * i.qty)}</b></div>`).join("")}
        <div class="pad" style="padding-top:12px"><a href="#/restaurant/${r.id}"><b>+ Add more items</b></a></div></section>
      <aside class="card pad"><h3>Order summary</h3>
        <div class="line"><span>Subtotal (${t.count} item${t.count === 1 ? "" : "s"})</span><span>${rs(t.sub)}</span></div>
        <div class="line"><span>Delivery fee <span class="muted small">(3.2 km)</span></span><span>${rs(t.fee)}</span></div>
        <div class="line total"><span>Total</span><span>${rs(t.sub + t.fee)}</span></div><p class="muted small">Prices include applicable taxes. Promo codes can be applied at checkout.</p>
        <div id="qtyMsg"></div>
        ${t.sub < t.min ? `<div class="alert alert-warning" style="margin:10px 0">Add ${rs(t.min - t.sub)} more to place this order (minimum ${rs(t.min)}).</div>` : ""}
        <button class="btn btn-primary btn-block" style="margin-top:8px" ${t.sub < t.min ? "disabled" : ""} onclick="location.hash='#/checkout'">Proceed to checkout</button></aside></div></main>${footer}`;
  };
  V.cart.after = () => {
    $$("[data-inc]").forEach((b) => (b.onclick = () => { const i = S.cart.items[b.dataset.inc]; if (i.qty >= 20) { $("#qtyMsg").innerHTML = `<div class="alert alert-warning">You can add between 1 and 20 of this item.</div>`; return; } i.qty++; save(); render(); }));
    $$("[data-dec]").forEach((b) => (b.onclick = () => { const i = S.cart.items[b.dataset.dec]; i.qty--; if (!i.qty) S.cart.items.splice(b.dataset.dec, 1); if (!S.cart.items.length) S.cart.rid = null; save(); render(); }));
    $$("[data-rm]").forEach((b) => (b.onclick = (e) => { e.preventDefault(); S.cart.items.splice(b.dataset.rm, 1); if (!S.cart.items.length) S.cart.rid = null; save(); render(); }));
    if (matchMedia("(max-width: 900px)").matches) $("#cartGrid").style.gridTemplateColumns = "1fr";
  };

  V.checkout = () => {
    const t = totals(); const r = R(S.cart.rid);
    if (!t.count) { setTimeout(() => (location.hash = "#/cart")); return ""; }
    const codOk = t.total <= COD_LIMIT; if (!codOk && S.pay === "cod") S.pay = "card";
    const addrs = [["home", "Home", "House 24, Street 7, DHA Phase 5, Lahore", true], ["work", "Work", "Office 3, Main Boulevard, Gulberg III, Lahore", true], ["bahria", "Parents", "Sector C, Bahria Town, Lahore (12 km)", false]];
    const pm = [["cod", "Cash on Delivery", codOk ? "Pay the rider in cash when your order arrives." : "COD is available for orders up to Rs. 10,000", !codOk], ["card", "Debit / Credit card", "You will complete payment on our payment partner's secure page. ZaikaGo never stores your card number.", false], ["wallet", "Mobile wallet", "Pay from your mobile wallet account through the payment partner.", false]];
    const promoMsg = S.promo ? (t.disc ? `<div class="alert alert-success" style="margin-top:10px">✓ ZAIKA100 applied. You save ${rs(t.disc)}.</div>` : `<div class="alert alert-warning" style="margin-top:10px">Add ${rs(PROMOS[S.promo].min - t.sub)} more to use this code.</div>`) : "";
    return `${custNav()}<main class="container page"><h1>Checkout</h1>
      <div class="grid" style="grid-template-columns:1fr 380px;margin-top:18px" id="coGrid"><section>
        <div class="card pad" style="margin-bottom:18px"><h3><span class="stepnum">1</span>Delivery address</h3><div class="grid g3" style="margin-top:14px;gap:12px">
          ${addrs.map(([k, l, a, ok]) => `<label class="opt ${S.addr === k ? "on" : ""}" data-addr="${k}" style="margin:0"><input type="radio" name="ad" ${S.addr === k ? "checked" : ""}><span><b>${l}</b><br><span class="small muted">${a}</span></span></label>`).join("")}</div>
          <div id="addrErr">${S.addr === "bahria" ? `<div class="alert alert-danger" style="margin-top:12px">This restaurant does not deliver to the selected address. Choose another address.</div>` : ""}</div>
          <div class="grid g2" style="margin-top:14px;gap:12px"><div class="field" style="margin:0"><label>Contact number</label><input class="input" value="${esc(S.user.mobile)}"></div>
          <div class="field" style="margin:0"><label>Delivery instructions <span class="muted" id="icount">(0/200)</span></label><input class="input" id="instr" maxlength="200" placeholder="e.g. Ring the bell twice"></div></div></div>
        <div class="card pad" style="margin-bottom:18px"><h3><span class="stepnum">2</span>Promo code</h3>
          <form id="promoF" style="display:flex;gap:10px;margin-top:12px"><input class="input" id="promo" placeholder="Enter code (try ZAIKA100 or WELCOME50)" value="${S.promo || ""}"><button class="btn btn-secondary" type="submit">Apply</button></form>
          <div id="promoMsg">${promoMsg}</div></div>
        <div class="card pad"><h3><span class="stepnum">3</span>Payment method</h3><div style="margin-top:14px">
          ${pm.map(([k, l, d, dis]) => `<label class="opt ${S.pay === k ? "on" : ""} ${dis ? "disabled" : ""}" data-pay="${k}" data-dis="${dis ? 1 : 0}"><input type="radio" name="pm" ${S.pay === k ? "checked" : ""} ${dis ? "disabled" : ""}><span><b>${l}</b><br><span class="small muted">${d}</span></span></label>`).join("")}</div></div></section>
      <aside><div class="card pad" style="position:sticky;top:86px"><h3>${esc(r.name)}</h3><p class="muted small">Estimated delivery: 35-45 min</p>
        ${S.cart.items.map((i) => `<div class="line"><span>${i.qty} × ${esc(i.name)}</span><span>${rs(i.price * i.qty)}</span></div>`).join("")}
        <div class="line" style="border-top:1px solid var(--ink-200);margin-top:6px;padding-top:10px"><span>Subtotal</span><span>${rs(t.sub)}</span></div>
        <div class="line"><span>Delivery fee</span><span>${rs(t.fee)}</span></div>${t.disc ? `<div class="line" style="color:var(--success)"><span>Promo ZAIKA100</span><span>− ${rs(t.disc)}</span></div>` : ""}
        <div class="line total"><span>Total</span><span>${rs(t.total)}</span></div>
        <div id="placeErr"></div><button class="btn btn-primary btn-block" id="place" style="margin-top:12px" ${S.addr === "bahria" ? "disabled" : ""}>${S.pay === "cod" ? "Place order" : "Pay"} · ${rs(t.total)}</button>
        <p class="muted small" style="text-align:center;margin-bottom:0">By placing the order you accept the terms.</p></div></aside></div></main>${footer}`;
  };
  V.checkout.after = () => {
    if (!$("#place")) return;
    if (matchMedia("(max-width: 900px)").matches) $("#coGrid").style.gridTemplateColumns = "1fr";
    $$("[data-addr]").forEach((o) => (o.onclick = () => { S.addr = o.dataset.addr; render(); }));
    $$("[data-pay]").forEach((o) => (o.onclick = () => { if (o.dataset.dis === "1") return; S.pay = o.dataset.pay; render(); }));
    $("#instr").oninput = (e) => ($("#icount").textContent = `(${e.target.value.length}/200)`);
    $("#promoF").onsubmit = (e) => {
      e.preventDefault(); const c = $("#promo").value.trim().toUpperCase();
      if (!c) { S.promo = null; render(); return; }
      if (!PROMOS[c]) { $("#promoMsg").innerHTML = `<div class="alert alert-danger" style="margin-top:10px">This code is not valid.</div>`; return; }
      if (!PROMOS[c].active) { $("#promoMsg").innerHTML = `<div class="alert alert-danger" style="margin-top:10px">This code has expired.</div>`; return; }
      S.promo = c; render();
    };
    let busy = false;
    $("#place").onclick = () => {
      if (busy) return; busy = true; // prevents double submission (AC-008-03)
      const r = R(S.cart.rid);
      const gone = S.cart.items.filter((i) => S.soldOut.includes(i.id));
      if (!isOpen(r)) { $("#placeErr").innerHTML = `<div class="alert alert-danger" style="margin-top:10px">This restaurant has just stopped taking orders.</div>`; busy = false; return; }
      if (gone.length) { $("#placeErr").innerHTML = `<div class="alert alert-danger" style="margin-top:10px">${gone.map((g) => esc(g.name)).join(", ")} is no longer available. Please update your cart.</div>`; busy = false; return; }
      if (S.pay === "cod") return createOrder("COD");
      gateway((ok) => { busy = false; if (ok) createOrder(S.pay === "card" ? "Card" : "Mobile wallet"); else $("#placeErr").innerHTML = `<div class="alert alert-danger" style="margin-top:10px"><span>Payment was not completed. You have not been charged.<br><b>Retry</b> or choose another payment method.</span></div>`; });
    };
  };
  function gateway(cb) {
    const t = totals();
    const m = modal(`<div class="pad"><span class="badge b-info">Simulated payment partner page</span><h2 style="margin:12px 0 4px">Secure payment</h2>
      <p class="muted small">In the real system this is the gateway's hosted page (FR-025). Card details are entered there, never on ZaikaGo.</p>
      <div class="line total"><span>Amount</span><span>${rs(t.total)}</span></div>
      <div style="display:flex;gap:10px;margin-top:18px"><button class="btn btn-danger" style="flex:1" id="gfail">Simulate decline</button><button class="btn btn-success" style="flex:1" id="gok">Simulate success</button></div></div>`);
    $("#gok", m).onclick = () => { m.remove(); cb(true); }; $("#gfail", m).onclick = () => { m.remove(); cb(false); };
  }
  function createOrder(method) {
    const t = totals(); const d = new Date(); const ymd = String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
    S.order = { id: `ZG-${ymd}-${String(40 + Math.floor(Math.random() * 50)).padStart(4, "0")}`, rid: S.cart.rid, items: S.cart.items, total: t.total, sub: t.sub, fee: t.fee, disc: t.disc,
      method, prepaid: method !== "COD", code: String(1000 + Math.floor(Math.random() * 9000)), status: "Placed", times: { Placed: d.toLocaleTimeString("en-PK", { hour: "numeric", minute: "2-digit" }) },
      addr: S.addr === "work" ? "Work · Office 3, Main Boulevard, Gulberg III" : "Home · House 24, Street 7, DHA Phase 5", placedAt: Date.now(), rated: false };
    S.cart = { rid: null, items: [] }; S.promo = null; save(); location.hash = "#/confirmation";
  }

  V.confirmation = () => {
    const o = S.order; if (!o) { setTimeout(() => (location.hash = "#/home")); return ""; }
    return `${custNav()}<main class="container page" style="max-width:640px;text-align:center">
      <div style="width:84px;height:84px;border-radius:50%;background:var(--success-bg);color:var(--success);display:grid;place-items:center;font-size:42px;margin:12px auto">✓</div>
      <h1>Order placed!</h1><p class="muted">${esc(R(o.rid).name)} has received your order and will confirm it shortly.</p>
      <div class="card pad" style="text-align:left;margin:22px 0">
        <div class="line"><span class="muted">Order ID</span><b>${o.id}</b></div><div class="line"><span class="muted">Estimated delivery</span><b>35-45 min</b></div>
        <div class="line"><span class="muted">Payment</span><b>${o.method} · ${rs(o.total)}${o.prepaid ? " (paid)" : ""}</b></div><div class="line"><span class="muted">Deliver to</span><b>${o.addr}</b></div>
        <div style="background:var(--brand-50);border:1px dashed var(--brand-200);border-radius:12px;padding:16px;margin-top:14px;text-align:center">
          <div class="muted small">Your delivery code</div><div class="code-box">${o.code}</div><div class="muted small">Share it with the rider only when you receive your order.</div></div></div>
      <div style="display:flex;gap:12px;justify-content:center"><a class="btn btn-primary" href="#/track">Track order</a><a class="btn btn-secondary" href="#/home">Back to home</a></div>
      <p class="muted small" style="margin-top:18px">A confirmation SMS and email have been sent to ${esc(S.user.mobile)}.</p></main>${footer}`;
  };

  function mapSvg(progress) {
    const px = 90 + progress * 520, py = 250 - progress * 150;
    return `<svg viewBox="0 0 700 330" preserveAspectRatio="xMidYMid slice"><rect width="700" height="330" fill="#EEF2E6"/>
      ${[60, 140, 220, 300].map((y) => `<rect x="0" y="${y}" width="700" height="14" fill="#fff"/>`).join("")}${[120, 260, 400, 540].map((x) => `<rect x="${x}" y="0" width="14" height="330" fill="#fff"/>`).join("")}
      <rect x="150" y="80" width="90" height="50" rx="6" fill="#D9E8CF"/><rect x="430" y="160" width="100" height="50" rx="6" fill="#D9E8CF"/><circle cx="340" cy="250" r="30" fill="#CDE3BF"/>
      <path d="M90 250 L127 250 L127 147 L407 147 L407 100 L610 100" fill="none" stroke="#C2410C" stroke-width="5" stroke-dasharray="10 8"/>
      <circle cx="90" cy="250" r="14" fill="#1F2937"/><text x="90" y="285" text-anchor="middle" font-size="13" font-family="Inter" font-weight="700">Tandoor Tales</text>
      <circle cx="610" cy="100" r="14" fill="#047857"/><text x="610" y="78" text-anchor="middle" font-size="13" font-family="Inter" font-weight="700">You</text>
      <g transform="translate(${px - 18} ${py - 18})"><circle cx="18" cy="18" r="20" fill="#C2410C" stroke="#fff" stroke-width="4"/><text x="18" y="24" text-anchor="middle" font-size="16">🛵</text></g></svg>`;
  }
  V.track = () => {
    const o = S.order;
    if (!o) return `${custNav()}<main class="container page"><h1>No active order</h1><p class="muted">Place an order to see live tracking.</p><a class="btn btn-primary" href="#/restaurants">Order now</a></main>${footer}`;
    const final = ["Cancelled", "Rejected", "Delivery Failed"].includes(o.status); const idx = STATUS.indexOf(o.status);
    const eta = { Placed: "Waiting for the restaurant to confirm (up to 5 min)", Accepted: "Arriving in about 35 min", Preparing: "Arriving in about 28 min", "Ready for Pickup": "Arriving in about 18 min", "Out for Delivery": "Arriving in about 12 min", Delivered: "Delivered. Enjoy your meal!" }[o.status] || "";
    return `${custNav()}<main class="container page"><div style="display:flex;justify-content:space-between;align-items:start;gap:12px;flex-wrap:wrap">
      <div><h1>Order ${o.id}</h1><p class="muted" style="margin:4px 0 0">${esc(R(o.rid).name)} · ${o.method} · ${rs(o.total)}</p></div>
      <button class="btn btn-secondary btn-sm" id="sim" ${final || o.status === "Delivered" ? "disabled" : ""}>▶ Simulate next status (demo)</button></div>
      ${final ? `<div class="alert alert-danger" style="margin-top:18px"><span><b>Order ${o.status.toLowerCase()}.</b> ${o.reason ? esc(o.reason) + ". " : ""}${o.prepaid ? `Refund of ${rs(o.total)} initiated to your ${o.method.toLowerCase()}. It usually reaches you in 5-7 working days.` : "You have not been charged."}</span></div>` : `<h2 style="margin-top:18px;color:var(--brand-700)">${eta}</h2>`}
      <div class="grid" style="grid-template-columns:380px 1fr;margin-top:18px" id="trGrid"><section class="card pad"><ul class="timeline">
        ${STATUS.map((s, i) => { const cls = final ? (i === 0 ? "done" : "") : i < idx ? "done" : i === idx ? (s === "Delivered" ? "done" : "current") : "";
          return `<li class="${cls}"><span class="dot">${cls === "done" ? "✓" : ""}</span><b>${s}${s === "Accepted" && o.times.Accepted ? " · prep 25 min" : ""}</b><div class="muted small">${o.times[s] || "—"}</div></li>`; }).join("")}
        ${final ? `<li class="failed"><span class="dot">✕</span><b>${o.status}</b><div class="muted small">${o.times[o.status] || ""}</div></li>` : ""}</ul>
        ${o.status === "Placed" ? `<button class="btn btn-danger btn-block" id="cancel">Cancel order</button><p class="muted small">You can cancel until the restaurant accepts your order.</p>`
          : !final && o.status !== "Delivered" ? `<p class="small muted">Need help with this order? <a href="#/track" onclick="ZG.toast('Support would open here.');return false;"><b>Contact support</b></a></p>` : ""}
        ${o.status === "Delivered" && !o.rated ? `<button class="btn btn-primary btn-block" id="rate">Rate your order</button>` : ""}${o.rated ? `<div class="alert alert-success">Thanks for rating this order.</div>` : ""}</section>
      <section><div class="card map">${mapSvg(o.status === "Out for Delivery" ? 0.55 : o.status === "Delivered" ? 1 : 0)}</div>
        ${o.status === "Out for Delivery" || o.status === "Delivered" ? `<div class="card pad" style="margin-top:16px;display:flex;align-items:center;gap:14px"><span class="avatar" style="width:48px;height:48px">IA</span>
          <div style="flex:1"><b>Imran</b> · your rider<div class="muted small">Motorbike LEA-1234 · ★ 4.8 · location updates every 15 s</div></div><button class="btn btn-secondary" onclick="ZG.toast('Calling rider through a masked number…')">📞 Call rider</button></div>`
          : `<div class="card pad muted small" style="margin-top:16px">Rider details and live location appear once your order is out for delivery.</div>`}
        <div class="card pad" style="margin-top:16px"><h3>Order details</h3>${o.items.map((i) => `<div class="line"><span>${i.qty} × ${esc(i.name)}</span><span>${rs(i.price * i.qty)}</span></div>`).join("")}
          <div class="line total"><span>Total</span><span>${rs(o.total)}</span></div><p class="small muted" style="margin:6px 0 0">Delivery code: <b style="color:var(--brand-700)">${o.code}</b> · ${o.addr}</p></div></section></div></main>${footer}`;
  };
  function setStatus(s, reason) { S.order.status = s; S.order.times[s] = new Date().toLocaleTimeString("en-PK", { hour: "numeric", minute: "2-digit" }); if (reason) S.order.reason = reason; save(); }
  V.track.after = () => {
    if (matchMedia("(max-width: 900px)").matches && $("#trGrid")) $("#trGrid").style.gridTemplateColumns = "1fr";
    if ($("#sim")) $("#sim").onclick = () => { const i = STATUS.indexOf(S.order.status); if (i < STATUS.length - 1) { setStatus(STATUS[i + 1]); toast(`Status updated: ${STATUS[i + 1]} (in-app${["Out for Delivery", "Delivered"].includes(STATUS[i + 1]) ? " + SMS" : ""})`); render(); } };
    if ($("#cancel")) $("#cancel").onclick = () => {
      const m = modal(`<div class="pad"><h3>Cancel this order?</h3><p class="muted">The restaurant has not accepted it yet, so you can cancel now.${S.order.prepaid ? ` A full refund of ${rs(S.order.total)} will be initiated.` : ""}</p>
        <div style="display:flex;gap:10px;justify-content:flex-end"><button class="btn btn-secondary" id="k">Keep order</button><button class="btn btn-danger" id="c">Cancel order</button></div></div>`);
      $("#k", m).onclick = () => m.remove(); $("#c", m).onclick = () => { m.remove(); setStatus("Cancelled", "Cancelled by you"); render(); };
    };
    if ($("#rate")) $("#rate").onclick = () => rateModal();
  };
  function rateModal() {
    const st = { r: 0, d: 0 };
    const stars = (k) => `<div data-stars="${k}" style="font-size:28px;cursor:pointer;color:#D1D5DB">${[1, 2, 3, 4, 5].map((n) => `<span data-n="${n}">★</span>`).join("")}</div>`;
    const m = modal(`<div class="pad"><h2>Rate your order</h2><p class="muted small">Ratings help other customers and help restaurants improve.</p>
      <h4 style="margin:14px 0 4px">${esc(R(S.order.rid).name)}</h4>${stars("r")}<h4 style="margin:14px 0 4px">Rider · Imran</h4>${stars("d")}
      <div class="field" style="margin-top:14px"><label>Comment <span class="muted" id="cc">(0/500)</span></label><textarea class="input" id="cm" maxlength="500" rows="3" placeholder="Hot and fresh, rider was polite."></textarea></div>
      <div id="rErr"></div><button class="btn btn-primary btn-block" id="rs">Submit rating</button></div>`);
    $$("[data-stars]", m).forEach((g) => $$("span", g).forEach((sp) => (sp.onclick = () => { st[g.dataset.stars] = +sp.dataset.n; $$("span", g).forEach((x) => (x.style.color = +x.dataset.n <= st[g.dataset.stars] ? "#D97706" : "#D1D5DB")); })));
    $("#cm", m).oninput = (e) => ($("#cc", m).textContent = `(${e.target.value.length}/500)`);
    $("#rs", m).onclick = () => { if (!st.r || !st.d) { $("#rErr", m).innerHTML = `<div class="alert alert-warning" style="margin-bottom:10px">Please rate both the restaurant and the rider.</div>`; return; } S.order.rated = true; save(); m.remove(); toast("Thanks! Your rating has been saved."); render(); };
  }

  V.profile = () => {
    const hist = [
      ...(S.order ? [[S.order.id, R(S.order.rid).name, S.order.status, rs(S.order.total), S.order.status === "Delivered" ? (S.order.rated ? "Rated ✓" : "Rate order") : "Track"]] : []),
      ["ZG-261205-0187", "Green Leaf Salads", "Delivered", "Rs. 1,129", "Raise complaint"], ["ZG-261128-0090", "Crust & Co. Pizza", "Delivered", "Rs. 2,317", "Rated ✓"], ["ZG-261120-0033", "Dragon Bowl", "Cancelled", "Rs. 899", "Refund completed"]];
    const badge = (s) => `<span class="badge ${s === "Delivered" ? "b-success" : ["Cancelled", "Rejected", "Delivery Failed"].includes(s) ? "b-danger" : "b-info"}">${s}</span>`;
    return `${custNav()}<main class="container page"><div style="display:flex;align-items:center;gap:16px"><span class="avatar" style="width:64px;height:64px;font-size:22px">${S.user.name.split(" ").map((p) => p[0]).join("")}</span>
      <div><h1>${esc(S.user.name)}</h1><p class="muted" style="margin:2px 0">${esc(S.user.mobile)} · ${esc(S.user.email)} · <a href="#/profile">Edit profile</a></p></div></div>
      <div class="section-head"><h2>Saved addresses <span class="muted small">(2 of 5)</span></h2></div>
      <div class="grid g3"><div class="card pad"><b>🏠 Home</b><p class="muted small" style="margin:4px 0 0">House 24, Street 7, DHA Phase 5, Lahore</p></div>
        <div class="card pad"><b>💼 Work</b><p class="muted small" style="margin:4px 0 0">Office 3, Main Boulevard, Gulberg III, Lahore</p></div>
        <div class="card pad" style="border-style:dashed;display:grid;place-items:center;color:var(--brand-600);font-weight:700">+ Add address</div></div>
      <div class="section-head"><h2>Order history</h2></div><div class="card tbl-wrap"><table class="tbl"><thead><tr><th>Order ID</th><th>Restaurant</th><th>Status</th><th>Total</th><th>Action</th></tr></thead><tbody>
      ${hist.map((h) => `<tr><td><b>${h[0]}</b></td><td>${esc(h[1])}</td><td>${badge(h[2])}</td><td>${h[3]}</td><td>${h[4] === "Track" ? `<a href="#/track"><b>Track</b></a>` : h[4] === "Rate order" ? `<a href="#/track"><b>Rate order</b></a>` : h[4] === "Raise complaint" ? `<a href="#/profile" data-complaint="${h[0]}"><b>Raise complaint</b></a>` : `<span class="muted">${h[4]}</span>`}</td></tr>`).join("")}
      </tbody></table></div></main>${footer}`;
  };
  V.profile.after = () => $$("[data-complaint]").forEach((a) => (a.onclick = (e) => {
    e.preventDefault();
    const m = modal(`<div class="pad"><h2>Raise a complaint</h2><p class="muted small">Order ${a.dataset.complaint} · complaints can be raised within 48 hours of delivery.</p>
      <div class="field"><label>Category</label><select class="input" id="ct"><option value="">Select a category</option><option>Missing item</option><option>Wrong item</option><option>Quality</option><option>Late delivery</option><option>Other</option></select></div>
      <div class="field"><label>Describe the issue</label><textarea class="input" id="cd" rows="3" placeholder="e.g. Garlic naan was missing from the order."></textarea></div><div id="cErr"></div>
      <button class="btn btn-primary btn-block" id="cs">Submit complaint</button></div>`);
    $("#cs", m).onclick = () => { if (!$("#ct", m).value || !$("#cd", m).value.trim()) { $("#cErr", m).innerHTML = `<div class="alert alert-warning" style="margin-bottom:10px">Please choose a category and describe the issue.</div>`; return; } m.remove(); toast("Complaint CMP-1044 created with status Open."); };
  }));

  // ---------------- restaurant portal
  function restOrders() {
    const o = S.order && S.order.rid === "tt" ? S.order : null;
    const sampleNew = { id: "ZG-261209-0042", who: "Ayesha K. · DHA Phase 5", method: "COD", items: [{ qty: 1, name: "Chicken Biryani (Single)" }, { qty: 2, name: "Seekh Kebab (4 pcs)" }], total: 1589, note: "Less spicy please", status: "Placed", sample: true };
    const live = o ? { id: o.id, who: S.user.name.split(" ")[0] + " · " + o.addr.split("·")[1], method: o.method, items: o.items, total: o.total, note: "", status: o.status, live: true } : null;
    return [live || (S.sampleStatus ? { ...sampleNew, status: S.sampleStatus } : sampleNew),
      { id: "ZG-261209-0039", who: "Hamza R. · Gulberg II", method: "Card", items: [{ qty: 2, name: "Chicken Karahi (Half)" }], total: 2999, status: "Preparing", note: "" },
      { id: "ZG-261209-0037", who: "Mehwish T. · Model Town", method: "COD", items: [{ qty: 4, name: "Seekh Kebab (4 pcs)" }], total: 1779, status: "Preparing", note: "" },
      { id: "ZG-261209-0035", who: "Usman A. · Cantt", method: "Wallet", items: [{ qty: 1, name: "Mutton Karahi (Half)" }], total: 2549, status: "Ready for Pickup", note: "" }];
  }
  V.rdash = () => {
    const menu = allItems("tt");
    return `${portalNav("rest")}<div class="portal">${side("rest", "Dashboard")}<main class="portal-main">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><div><h1>Good evening, Bilal</h1><p class="muted" style="margin:2px 0 0">Tandoor Tales · today's performance</p></div>
        <div style="display:flex;align-items:center;gap:10px"><span class="small muted">Store status</span><div class="toggle" role="group" aria-label="Store status">
          <button class="${S.storeOpen ? "on open" : ""}" data-store="1">Open</button><button class="${!S.storeOpen ? "on paused" : ""}" data-store="0">Paused</button></div></div></div>
      ${S.storeOpen ? "" : `<div class="alert alert-warning" style="margin-top:16px">Your store is paused. Customers see "Currently unavailable" and cannot place new orders.</div>`}
      <div class="grid" style="grid-template-columns:repeat(5,1fr);margin-top:20px" id="kpis">${[["Today's orders", "38", "▲ 12% vs last Wed", "up"], ["Revenue", "Rs. 54,210", "▲ 8%", "up"], ["Avg prep time", "21 min", "▼ 2 min", "up"], ["Acceptance rate", "97%", "target 95%", "up"], ["Avg rating", "★ 4.5", "1,240 ratings", ""]]
        .map(([a, b, c, d]) => `<div class="card kpi"><div class="muted small">${a}</div><div class="v">${b}</div><div class="d ${d}">${c}</div></div>`).join("")}</div>
      <div class="grid" style="grid-template-columns:1.4fr 1fr;margin-top:20px" id="rgrid"><div class="card pad"><h3>Orders by hour (today)</h3>
        <div class="bars">${[2, 3, 5, 7, 6, 3, 4, 9, 12, 10, 6, 3].map((v) => `<div class="${v >= 10 ? "peak" : ""}" style="height:${v * 8}%" title="${v} orders"></div>`).join("")}</div>
        <div class="bars-x">${["12", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11"].map((h) => `<span>${h}</span>`).join("")}</div><p class="muted small">Peak: 8-9 pm. Plan extra kitchen staff for this window.</p></div>
        <div class="card pad"><h3>Live order queue</h3>${restOrders().map((o) => `<div class="line"><span><span class="badge ${o.status === "Placed" ? "b-brand" : o.status === "Preparing" ? "b-info" : "b-success"}">${o.status === "Placed" ? "NEW" : o.status.toUpperCase()}</span> ${o.id}</span><span class="muted">${rs(o.total)}</span></div>`).join("")}
          <a class="btn btn-primary btn-block" href="#/r/orders" style="margin-top:12px">Open order board</a></div></div>
      <div class="card pad" id="menu" style="margin-top:20px"><div style="display:flex;justify-content:space-between;align-items:center"><h3>Menu availability</h3><button class="btn btn-secondary btn-sm" id="addItem">+ Add menu item</button></div>
        <p class="muted small">Mark items sold out when stock runs out. Customers see the change within 1 minute (FR-036).</p><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Item</th><th>Category</th><th>Price</th><th>Status</th><th></th></tr></thead><tbody>
        ${MENUS.tt.flatMap((c) => c.items.map((it) => ({ it, cat: c.cat }))).map(({ it, cat }) => { const so = S.soldOut.includes(it.id); return `<tr><td><b>${esc(it.name)}</b></td><td>${cat}</td><td>${rs(it.price)}</td>
          <td>${so ? `<span class="badge b-neutral">Sold out</span>` : `<span class="badge b-success">Available</span>`}</td><td style="text-align:right"><button class="btn btn-secondary btn-sm" data-so="${it.id}">${so ? "Mark available" : "Mark sold out"}</button></td></tr>`; }).join("")}
        </tbody></table></div></div></main></div>`;
  };
  V.rdash.after = () => {
    if (matchMedia("(max-width: 1100px)").matches) { $("#kpis").style.gridTemplateColumns = "repeat(2,1fr)"; $("#rgrid").style.gridTemplateColumns = "1fr"; }
    $$("[data-store]").forEach((b) => (b.onclick = () => { S.storeOpen = b.dataset.store === "1"; save(); toast(S.storeOpen ? "Store is open for orders" : "Store paused: no new orders"); render(); }));
    $$("[data-so]").forEach((b) => (b.onclick = () => { const id = b.dataset.so; S.soldOut = S.soldOut.includes(id) ? S.soldOut.filter((x) => x !== id) : [...S.soldOut, id]; save(); render(); }));
    $("#addItem").onclick = () => {
      const m = modal(`<div class="pad"><h2>Add menu item</h2>
        <div class="field"><label>Item name</label><input class="input" id="in" value="Chicken Karahi (Full)"></div>
        <div class="grid g2" style="gap:12px"><div class="field"><label>Price (Rs.)</label><input class="input" id="ip" type="number" value="2750"></div><div class="field"><label>Category</label><select class="input"><option>Karahi</option><option>Biryani</option><option>BBQ & Kebabs</option></select></div></div>
        <div class="field"><label>Image (JPG/PNG, max 2 MB)</label><input class="input" type="file" accept="image/png,image/jpeg" id="ii"></div><div id="iErr"></div>
        <button class="btn btn-primary btn-block" id="isave">Save item</button></div>`);
      $("#isave", m).onclick = () => {
        const p = +$("#ip", m).value, f = $("#ii", m).files[0];
        if (!$("#in", m).value.trim()) return ($("#iErr", m).innerHTML = `<div class="alert alert-danger" style="margin-bottom:10px">Enter an item name.</div>`);
        if (!(p >= 1 && p <= 50000)) return ($("#iErr", m).innerHTML = `<div class="alert alert-danger" style="margin-bottom:10px">Enter a price between Rs. 1 and Rs. 50,000.</div>`);
        if (f && f.size > 2 * 1024 * 1024) return ($("#iErr", m).innerHTML = `<div class="alert alert-danger" style="margin-bottom:10px">Upload a JPG or PNG image up to 2 MB.</div>`);
        m.remove(); toast("Item saved (prototype: not added to the sample menu).");
      };
    };
  };

  V.rorders = () => {
    const os = restOrders(); const col = (s) => os.filter((o) => o.status === s);
    const card = (o) => `<div class="ocard ${o.status === "Placed" ? "new" : ""}"><div style="display:flex;justify-content:space-between"><b>${o.id}</b>${o.status === "Placed" ? `<span class="countdown" id="cd">5:00</span>` : ""}</div>
      <div class="muted small">${esc(o.who)} · ${o.method}</div><div style="margin:10px 0">${o.items.map((i) => `<div class="small">${i.qty} × ${esc(i.name)}</div>`).join("")}${o.note ? `<div class="small" style="color:var(--warning)">Note: ${esc(o.note)}</div>` : ""}</div>
      <div class="line" style="padding:0 0 10px"><b>Total</b><b>${rs(o.total)}</b></div>
      ${o.status === "Placed" ? `<div class="field" style="margin-bottom:10px"><label>Preparation time</label><select class="input" id="prep">${[10, 15, 20, 25, 30, 45, 60, 90].map((m) => `<option ${m === 25 ? "selected" : ""}>${m} min</option>`).join("")}</select></div>
        <div style="display:flex;gap:8px"><button class="btn btn-primary" style="flex:1" data-act="accept">Accept</button><button class="btn btn-danger" style="flex:1" data-act="reject">Reject</button></div>`
      : o.status === "Accepted" ? `<button class="btn btn-secondary btn-block" data-act="prep" data-id="${o.id}">Start preparing</button>`
      : o.status === "Preparing" ? `<p class="small muted" style="margin:0 0 8px">${o.live || o.sample ? "Rider: searching…" : "Rider: assigned (Ali)"}</p><button class="btn btn-secondary btn-block" data-act="ready" data-id="${o.id}">Mark Ready for Pickup</button>`
      : `<p class="small muted" style="margin:0">Waiting for rider · Imran, 2 min away</p>`}</div>`;
    const done = os.filter((o) => ["Out for Delivery", "Delivered", "Cancelled", "Rejected"].includes(o.status));
    return `${portalNav("rest")}<div class="portal">${side("rest", "Orders")}<main class="portal-main"><h1>Order board</h1>
      <p class="muted">New orders must be accepted or rejected within 5 minutes. Unanswered orders are cancelled automatically.</p>
      <div class="kanban" style="margin-top:18px"><div class="col"><h3>New <span class="badge b-brand">${col("Placed").length}</span></h3>${col("Placed").map(card).join("") || `<p class="muted small" style="padding:6px">No new orders.</p>`}</div>
        <div class="col"><h3>Preparing <span class="badge b-info">${col("Accepted").length + col("Preparing").length}</span></h3>${[...col("Accepted"), ...col("Preparing")].map(card).join("")}</div>
        <div class="col"><h3>Ready for Pickup <span class="badge b-success">${col("Ready for Pickup").length}</span></h3>${col("Ready for Pickup").map(card).join("")}
          ${done.length ? `<h3 style="margin-top:16px">Completed / closed</h3>${done.map((o) => `<div class="ocard"><b>${o.id}</b><div class="small muted">${o.status}</div></div>`).join("")}` : ""}</div></div></main></div>`;
  };
  V.rorders.after = () => {
    const os = restOrders(); const nw = os.find((o) => o.status === "Placed");
    const upd = (status, reason) => {
      if (nw && nw.live || (S.order && S.order.rid === "tt" && ["Accepted", "Preparing"].includes(S.order.status) && status !== "Rejected")) { setStatus(status, reason); }
      else S.sampleStatus = status;
      render();
    };
    clearInterval(S.timer);
    if (nw) {
      let left = 300;
      if (nw.live && S.order.placedAt) left = Math.max(0, 300 - Math.floor((Date.now() - S.order.placedAt) / 1000));
      const tick = () => {
        const el = $("#cd"); if (!el) return clearInterval(S.timer);
        el.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
        if (left <= 0) { clearInterval(S.timer); toast("No response in 5 minutes: order auto-cancelled and customer notified."); upd("Cancelled", "The restaurant did not respond in time"); }
        left--;
      };
      tick(); S.timer = setInterval(tick, 1000);
    }
    $$("[data-act]").forEach((b) => (b.onclick = () => {
      const a = b.dataset.act;
      if (a === "accept") { toast(`Accepted with ${$("#prep").value} preparation time. Rider search started.`); clearInterval(S.timer); upd("Accepted"); }
      if (a === "reject") {
        const m = modal(`<div class="pad"><h2>Reject order</h2><p class="muted small">The customer will be notified${nw && nw.method !== "COD" ? " and refunded automatically" : ""}.</p>
          ${["Item unavailable", "Kitchen busy", "Closing soon", "Other"].map((r) => `<label class="opt"><input type="radio" name="rr" value="${r}"> ${r}</label>`).join("")}<div id="rjErr"></div>
          <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:8px"><button class="btn btn-secondary" id="rc">Back</button><button class="btn btn-danger" id="rok">Reject order</button></div></div>`);
        $("#rc", m).onclick = () => m.remove();
        $("#rok", m).onclick = () => { const v = $("input[name=rr]:checked", m); if (!v) { $("#rjErr", m).innerHTML = `<div class="alert alert-danger" style="margin-top:8px">Please select a reason for rejecting the order.</div>`; return; }
          m.remove(); clearInterval(S.timer); toast("Order rejected. Customer notified by in-app message and SMS."); upd("Rejected", "Rejected by restaurant: " + v.value); };
      }
      if (a === "prep") { if (S.order && b.dataset.id === S.order.id) setStatus("Preparing"); else S.sampleStatus = "Preparing"; render(); }
      if (a === "ready") { if (S.order && b.dataset.id === S.order.id) setStatus("Ready for Pickup"); else if (b.dataset.id === "ZG-261209-0042") S.sampleStatus = "Ready for Pickup"; toast("Marked ready. Rider and customer notified."); render(); }
    }));
  };

  // ---------------- admin
  V.admin = () => `${portalNav("admin")}<div class="portal">${side("admin", "Overview")}<main class="portal-main">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><div><h1>Platform overview</h1><p class="muted" style="margin:2px 0 0">Lahore pilot · sample figures</p></div>
      <div style="display:flex;gap:10px"><select class="input" style="width:auto"><option>Last 7 days</option><option>Today</option><option>Last 30 days</option></select><button class="btn btn-secondary" onclick="ZG.toast('CSV export would download here (FR-051).')">⬇ Export CSV</button></div></div>
    <div class="grid g3" style="margin-top:20px">${[["Total orders", "2,184", "▲ 9% vs previous 7 days", "up"], ["Gross order value", "Rs. 3.4M", "▲ 6%", "up"], ["Active restaurants", "62", "3 pending approval", ""], ["Active riders", "118", "peak online: 74", ""], ["Open complaints", String(S.complaints.filter((c) => c.status === "Open").length + 13), "avg resolution 6 h", ""], ["Cancellation rate", "4.1%", "▲ 0.4 pts", "down"]]
      .map(([a, b, c, d]) => `<div class="card kpi"><div class="muted small">${a}</div><div class="v">${b}</div><div class="d ${d}">${c}</div></div>`).join("")}</div>
    <div class="alert alert-warning" style="margin-top:20px;align-items:center"><span style="flex:1"><b>ZG-261209-0031</b> has had no rider for 10 minutes (Dragon Bowl → Johar Town).</span><button class="btn btn-secondary btn-sm" id="reassign">Reassign rider</button></div>
    <div class="grid g2" style="margin-top:20px" id="agrid"><div class="card pad"><h3>Pending restaurant approvals</h3>
      ${S.approvals.length ? S.approvals.map((a) => `<div class="line" style="align-items:center;padding:12px 0;border-bottom:1px solid var(--ink-100)"><span><b>${esc(a.name)}</b><br><span class="small muted">${a.area} · NTN ✓ · Food licence ✓</span></span>
        <span style="display:flex;gap:6px"><button class="btn btn-success btn-sm" data-ap="${a.id}">Approve</button><button class="btn btn-danger btn-sm" data-rj="${a.id}">Reject</button></span></div>`).join("") : `<p class="muted">No pending requests.</p>`}</div>
      <div class="card pad"><h3>Complaints queue</h3>${S.complaints.map((c, i) => `<div class="line" style="align-items:center;padding:12px 0;border-bottom:1px solid var(--ink-100)"><span><b>${c.id} · ${c.type}</b><br><span class="small muted">${c.rest} · ${c.when}</span></span>
        <select class="input" style="width:140px;padding:7px" data-cs="${i}">${["Open", "In Progress", "Resolved", "Closed"].map((s) => `<option ${s === c.status ? "selected" : ""}>${s}</option>`).join("")}</select></div>`).join("")}</div></div>
    <div class="card pad" style="margin-top:20px"><h3>Recent audit log</h3><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Time</th><th>User</th><th>Action</th><th>Record</th></tr></thead><tbody>
      <tr><td>7:52 pm</td><td>Sana Malik</td><td>Suspended rider account (3 complaints)</td><td>RID-0217</td></tr><tr><td>7:30 pm</td><td>Sana Malik</td><td>Resolved complaint</td><td>CMP-1039</td></tr><tr><td>6:05 pm</td><td>Sana Malik</td><td>Created promo code</td><td>ZAIKA100</td></tr></tbody></table></div></div></main></div>`;
  V.admin.after = () => {
    if (matchMedia("(max-width: 1000px)").matches) $("#agrid").style.gridTemplateColumns = "1fr";
    $$("[data-ap]").forEach((b) => (b.onclick = () => { const a = S.approvals.find((x) => x.id == b.dataset.ap); S.approvals = S.approvals.filter((x) => x !== a); toast(`${a.name} approved. Action recorded in audit log.`); render(); }));
    $$("[data-rj]").forEach((b) => (b.onclick = () => {
      const a = S.approvals.find((x) => x.id == b.dataset.rj);
      const m = modal(`<div class="pad"><h3>Reject ${esc(a.name)}?</h3><div class="field" style="margin-top:12px"><label>Reason (required)</label><input class="input" id="rr" placeholder="e.g. Food licence expired"></div><div id="rre"></div>
        <div style="display:flex;gap:10px;justify-content:flex-end"><button class="btn btn-secondary" id="x">Cancel</button><button class="btn btn-danger" id="y">Reject</button></div></div>`);
      $("#x", m).onclick = () => m.remove();
      $("#y", m).onclick = () => { if (!$("#rr", m).value.trim()) { $("#rre", m).innerHTML = `<div class="alert alert-danger" style="margin-bottom:10px">Please enter a reason.</div>`; return; } m.remove(); S.approvals = S.approvals.filter((x) => x !== a); toast("Registration rejected. Applicant notified."); render(); };
    }));
    $$("[data-cs]").forEach((s) => (s.onchange = () => { S.complaints[s.dataset.cs].status = s.value; toast(`${S.complaints[s.dataset.cs].id} moved to ${s.value}. Customer notified.`); }));
    $("#reassign").onclick = () => toast("Offer sent to rider Ali Raza (1.2 km away). Logged in audit log.");
  };

  // ------------------------------------------------------------------ router
  const ROUTES = { login: V.login, register: V.register, home: V.home, restaurants: V.restaurants, restaurant: V.restaurant, cart: V.cart, checkout: V.checkout,
    confirmation: V.confirmation, track: V.track, profile: V.profile, "r/dashboard": V.rdash, "r/orders": V.rorders, admin: V.admin };
  function parse() {
    const h = location.hash.replace(/^#\/?/, "") || "home"; const [path, q] = h.split("?");
    if (path.startsWith("restaurant/")) return ["restaurant", path.split("/")[1]];
    if (path.startsWith("r/dashboard")) return ["r/dashboard"];
    return [ROUTES[path] ? path : "home", q];
  }
  function protoNav() {
    const g = [["Customer", [["#/login", "01 Login"], ["#/register", "02 Registration"], ["#/home", "03 Home"], ["#/restaurants", "04 Restaurant listing"], ["#/restaurant/tt", "05 Restaurant & menu"], ["#/cart", "06 Cart"], ["#/checkout", "07 Checkout"], ["#/confirmation", "08 Order confirmation"], ["#/track", "09 Order tracking"], ["#/profile", "10 Customer profile"]]],
      ["Restaurant", [["#/r/dashboard", "11 Restaurant dashboard"], ["#/r/orders", "12 Order management"]]], ["Admin", [["#/admin", "13 Admin dashboard"]]]];
    return `<div class="proto-fab"><div class="proto-menu" id="pm" hidden>${g.map(([n, ls]) => `<div class="grp">${n}</div>${ls.map(([h, l]) => `<a href="${h}">${l}</a>`).join("")}`).join("")}
      <div class="grp">Demo</div><a href="#/home" id="reset">↺ Reset demo data</a></div><button id="pmb" aria-expanded="false">☰ Prototype screens</button></div>`;
  }
  function render() {
    const [r, arg] = parse(); clearInterval(S.timer);
    $("#app").innerHTML = `<div class="disclaimer">Portfolio prototype · ZaikaGo is fictional · no real orders, payments or messages</div>` + ROUTES[r](arg) + protoNav();
    if (ROUTES[r].after) ROUTES[r].after(arg);
    $("#pmb").onclick = () => { const m = $("#pm"); m.hidden = !m.hidden; $("#pmb").setAttribute("aria-expanded", String(!m.hidden)); };
    $("#reset").onclick = () => { try { Object.keys(localStorage).filter((k) => k.startsWith("zg_")).forEach((k) => localStorage.removeItem(k)); } catch (e) { /* ignore */ } location.hash = "#/home"; location.reload(); };
    document.title = "ZaikaGo · " + ({ "r/dashboard": "Restaurant Dashboard", "r/orders": "Order Management", admin: "Admin" }[r] || r.charAt(0).toUpperCase() + r.slice(1));
  }
  window.ZG = { toast, render, state: S, demo(name) {
    // used by the screenshot script to put the prototype into a known state
    if (name === "cart") { S.cart = { rid: "tt", items: [{ key: "tt1|0|", id: "tt1", name: "Chicken Biryani (Single)", price: 650, qty: 1, art: "biryani" }, { key: "tt3", id: "tt3", name: "Seekh Kebab (4 pcs)", price: 420, qty: 2, art: "kebab" }] }; S.soldOut = []; save(); }
    if (name === "order") { S.cart = { rid: "tt", items: [{ key: "tt1|0|", id: "tt1", name: "Chicken Biryani (Single)", price: 650, qty: 1, art: "biryani" }, { key: "tt3", id: "tt3", name: "Seekh Kebab (4 pcs)", price: 420, qty: 2, art: "kebab" }] };
      S.order = { id: "ZG-261209-0042", rid: "tt", items: S.cart.items, total: 1589, sub: 1490, fee: 99, disc: 0, method: "COD", prepaid: false, code: "4821", status: "Out for Delivery",
        times: { Placed: "7:41 pm", Accepted: "7:43 pm", Preparing: "7:45 pm", "Ready for Pickup": "8:06 pm", "Out for Delivery": "8:09 pm" }, addr: "Home · House 24, Street 7, DHA Phase 5", placedAt: Date.now(), rated: false }; S.soldOut = ["tt3"]; save(); }
    if (name === "placed") { S.order = null; S.sampleStatus = null; save(); }
  } };
  window.addEventListener("hashchange", () => { render(); window.scrollTo(0, 0); });
  render();
})();
