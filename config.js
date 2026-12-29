/* HAPPY MASSAGE & SPA. Public (publishable) Supabase details. */
const SUPABASE_URL = "https://avvinvsvseqlqofmkoav.supabase.co";
const SUPABASE_KEY = "sb_publishable_iedWFgUHLtWyHGlEHJcYOQ_2Km83Irp";
const db = SUPABASE_URL && window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;

const I = name => ({ name, text: "", price: "", image: "" });
const C = (name, items, hidden) => ({ name, hidden: !!hidden, items: items.map(I) });
const G = (id, type, icon, title, text, categories) => ({ id, type, icon, title, text, image: "", categories });
const DEFAULTS = {
  name: "HAPPY MASSAGE & SPA", slogan: "Relax, refresh and feel like yourself again.",
  phones: "", whatsapp: "", email: "", address: "", hours: "", logo: "",
  theme: { bg: "#fbf8f2", text: "#1f2d27", header: "#123c33", button: "#c9a227", buttonText: "#161616" },
  momo: "0785060184",
  classes: [
    { id: "basic", name: "Basic", price: "", days: "30", text: "Massage basics" },
    { id: "vip", name: "VIP", price: "", days: "30", text: "More techniques" },
    { id: "vvip", name: "VVIP", price: "", days: "30", text: "All massage lessons" }
  ],
  groups: [
    G("massage", "service", "💆", "Massage", "Professional massage for relaxation and well-being", [
      C("Massage treatments", ["Swedish massage", "Deep tissue massage", "Aromatherapy massage", "Hot stone massage", "Back, neck and shoulders", "Foot reflexology"])]),
    G("spa", "service", "🌿", "Spa & Beauty", "Care for your skin, hands and feet", [
      C("Spa treatments", ["Sauna and steam", "Body scrub", "Facial treatment"]),
      C("Beauty care", ["Manicure", "Pedicure"])])
  ]
};

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}
const isUrl = v => /^https?:\/\//i.test(v || "");
const money = n => Number(n).toLocaleString("en-US") + " RWF";
function paint(theme) {
  Object.entries({ bg: "--bg", text: "--text", header: "--header", button: "--btn", buttonText: "--btnText" })
    .forEach(([k, v]) => { if (/^#[0-9a-f]{6}$/i.test(theme[k])) document.documentElement.style.setProperty(v, theme[k]); });
}
async function loadContent() {
  const base = JSON.parse(JSON.stringify(DEFAULTS));
  if (!db) return { data: base, error: { message: "Supabase is not set up (config.js)." } };
  const { data, error } = await db.from("content").select("data").eq("id", 1).maybeSingle();
  return { data: data && data.data.groups ? { ...base, ...data.data } : base, error };
}
