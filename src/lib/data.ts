import beforeImg from "@/assets/Desk-Setups6.jpeg";
import afterImg from "@/assets/Desk-Setups2.jpg";
// ─── WHATSAPP CONFIG ────────────────────────────────────────────────────────
export const WHATSAPP_NUMBER = "917067558299"; // ← updated number
export const whatsappLink = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

// ─── SPACE CATEGORIES ───────────────────────────────────────────────────────
export const SPACE_CARDS = [
  {
    id: "bedroom",
    label: "Bedroom",
    emoji: "🛏️",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80",
  },
  {
    id: "desk",
    label: "Desk Setup",
    emoji: "💻",
    image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&q=80",
  },
  {
    id: "study",
    label: "Study Corner",
    emoji: "📚",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
  },
  {
    id: "gaming",
    label: "Gaming Setup",
    emoji: "🎮",
    image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&q=80",
  },
  {
    id: "cozy",
    label: "Cozy Corner",
    emoji: "☕",
    image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800&q=80",
  },
  {
    id: "workspace",
    label: "Workspace",
    emoji: "🏢",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
  },
  {
    id: "small-room",
    label: "Small Room",
    emoji: "✨",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
  },
  {
    id: "full-room",
    label: "Full Room",
    emoji: "🏠",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
  },
];




// ─── CUSTOMIZATION STUDIO OPTIONS ───────────────────────────────────────────
export const SPACES = ["Bedroom", "Desk", "Gaming", "Study", "Office"];
export const STYLES = ["Minimal", "Luxury", "Cozy", "Dark Academia", "Modern", "Creative"];
export const COLOR_THEMES = ["White", "Black", "Beige", "Brown", "Green", "Custom"];
export const BUDGETS = ["₹1,000–₹3,000", "₹3,000–₹7,000", "₹7,000–₹15,000", "₹15,000+"];

// ─── BEFORE / AFTER ─────────────────────────────────────────────────────────
export const BEFORE_AFTER = [
  {
    id: "ba1",
    before: beforeImg,
    after: afterImg,
    label: "Normal Desk ➔ Aesthetic Setup",
  },
];

// ─── TESTIMONIALS ────────────────────────────────────────────────────────────
export const TESTIMONIALS = [
  {
    name: "Priya S.",
    age: 22,
    quote: "My room finally feels like a Pinterest board IRL 😭✨",
    image: "https://images.unsplash.com/photo-1499952127939-9bbf5af6c51c?w=400&q=80",
    rotate: -3,
  },
  {
    name: "Aryan K.",
    age: 20,
    quote: "The gaming setup they built is absolutely insane. Worth every rupee.",
    image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&q=80",
    rotate: 2,
  },
  {
    name: "Noor A.",
    age: 25,
    quote: "Dark academia desk, cozy lighting, floating shelves — perfection.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80",
    rotate: -2,
  },
  {
    name: "Meera J.",
    age: 19,
    quote: "Sent them my budget ₹5k. They turned my room into a dream study corner.",
    image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&q=80",
    rotate: 3,
  },
];
