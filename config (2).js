/* ISANO SMART SERVICES. Public (publishable) Supabase details. */
const SUPABASE_URL = "https://kizwkadpbfhukdncnssw.supabase.co";
const SUPABASE_KEY = "sb_publishable_iONGyy3GnR782461g6QMTQ_Gg8H2gOK";
const db = SUPABASE_URL && window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;

const I = name => ({ name, text: "", price: "", image: "" });
const C = (name, items, hidden) => ({ name, hidden: !!hidden, items: items.map(I) });
const G = (id, type, icon, title, text, categories) => ({ id, type, icon, title, text, image: "", categories });
const DEFAULTS = {
  name: "ISANO SMART SERVICES", slogan: "Stationery, printing and online services in one place.",
  phones: "", whatsapp: "", email: "", address: "", hours: "", logo: "",
  theme: { bg: "#ffffff", text: "#14213d", header: "#0b2545", button: "#0f9d58", buttonText: "#ffffff" },
  groups: [
    G("iduka", "shop", "🛒", "Stationery", "Writing, office and school supplies", [
      C("Writing supplies", ["Exercise books", "Pens and pencils", "Markers and highlighters", "Erasers and sharpeners"]),
      C("Drawing and measuring", ["Ruler, compass and protractor", "Coloured pencils", "Scissors and glue", "Drawing paper"]),
      C("Office supplies", ["Stapler, staples and paper clips", "Folders and files", "A4 paper and envelopes", "Tape and sticky notes"]),
      C("Technology", ["Calculators", "USB flash drives", "Printer ink and toner", "Keyboards, mice and headphones"]),
      C("Student supplies", ["School bags", "Lunch boxes and water bottles", "Pencil cases", "Book covers"])]),
    G("printing", "service", "🖨️", "Printing", "Printing, copying and document finishing", [
      C("Printing services", ["Printing and photocopy", "Scanning", "Lamination", "Binding", "Passport photos", "Business cards", "Receipt and invoice books", "Stamps and stamp ink", "Certificates and file covers"])]),
    G("serivisi", "service", "🏛️", "Online services", "We help you apply and pay for services online", [
      C("Irembo", ["Applying for various documents", "Birth certificate", "Land documents", "Driving documents", "National ID or replacement", "Filling in applications"]),
      C("RRA (taxes)", ["Motor vehicle taxes", "Tax declaration", "TIN application", "Income tax", "Tax and penalty information"]),
      C("RURA", ["RURA service information", "RURA applications", "Application follow-up"]),
      C("Schools and education", ["School fees payment", "University applications", "Scholarship applications", "Exam registration", "Transcript requests", "Sending applications"]),
      C("Vehicles and driving", ["Driving licence", "Driving test registration", "Vehicle document follow-up", "Vehicle inspection information"]),
      C("Other services", ["RSSB services", "Water bills (WASAC)", "Electricity (REG)", "Job applications and CVs", "Visa applications", "Telecom payments"]),
      C("Mobile Money and banking", ["Deposit and withdraw", "Send and receive money", "Bill payments"], true)])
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
  return { data: data && data.data.groups ? data.data : base, error };
}
