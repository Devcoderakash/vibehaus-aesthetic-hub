import { motion, AnimatePresence } from "framer-motion";
import { useState, useMemo } from "react";
import {
  MessageCircle,
  X,
  Sparkles,
  Heart,
  SlidersHorizontal,
  Wrench,
} from "lucide-react";
import { whatsappLink } from "@/lib/data";

// ─── Types ───────────────────────────────────────────────────────────────────
type Category = "All" | "Desk-Setups" | "DIY-Projects" | "Smart Decor" | "Wall-Decor" | "Furniture";

interface Product {
  id: string;
  title: string;
  description: string;
  category: Category;
  image: string;
  aspect: "tall" | "medium" | "square";
}

// ─── Proper Names & Descriptions Mapping ─────────────────────────────────────
const PRODUCT_INFO: Record<string, { title: string; description: string; aspect: "tall" | "medium" | "square" }> = {
  "Desk-Setups2": {
    title: "Minimal Study Setup",
    description: "A clean, distraction-free study desk with zero clutter — crafted for deep focus sessions and aesthetic desk goals. Perfect for students and remote workers.",
    aspect: "tall",
  },
  "Desk-Setups3": {
    title: "Aesthetic Student Workspace",
    description: "Curated student workspace blending function with Pinterest-worthy aesthetics — books, plants, warm lighting, and stationery, all in harmony.",
    aspect: "medium",
  },
  "Desk-Setups4": {
    title: "Productivity Corner Setup",
    description: "An optimised productivity corner designed for focus and flow — monitor-ready with smart organisation and cable management built in.",
    aspect: "tall",
  },
  "Desk-Setups5": {
    title: "Modern Monitor Riser Setup",
    description: "Elevated workspace using a sleek monitor riser — maximises desk real-estate while creating a premium, polished look that photographs beautifully.",
    aspect: "medium",
  },
  "Desk-Setups6": {
    title: "Clean Minimal Desk Setup",
    description: "The definition of less-is-more — a spotless minimal desk with curated accessories, perfect cable management, and an editorial-quality finish.",
    aspect: "tall",
  },
  "Desk-Setups7": {
    title: "Modern Ambient Desk Setup",
    description: "A breathtaking modern desk setup featuring ambient lighting and clean aesthetics. Perfect for productivity, streaming, or creative work.",
    aspect: "medium",
  },
  "Desk-Setups8": {
    title: "New Desk Setup",
    description: "Our newest desk setup addition. Reach out on WhatsApp for details and customization options.",
    aspect: "medium",
  },
  "Desk-Setups9": {
    title: "Dark LED Gaming Desk Setup",
    description: "A moody, dark-themed gaming workspace with warm LED strip lighting running beneath floating shelves and along the desk edge — paired with a tall illuminated bookshelf for collectors. Dramatic, functional, and undeniably cool.",
    aspect: "tall",
  },
  "Desk-Setups10": {
    title: "Biophilic Dual-Monitor Workspace",
    description: "A stunning nature-meets-productivity setup — butcher block desk, vertical wood slat wall panel, trailing plants, and a dual-monitor rig bathed in warm ambient light. The perfect blend of natural warmth and modern workspace performance.",
    aspect: "tall",
  },
  "DIY-Projects1": {
    title: "Basketball Hoop Dustbin",
    description: "A playful DIY basketball hoop trash can — turns throwing rubbish into a sport. Functional, fun, and a total conversation piece for gaming rooms and dorms.",
    aspect: "medium",
  },
  "Mirror-Decor1": {
    title: "Apple Music Smart Mirror",
    description: "A futuristic smart mirror displaying your Apple Music playback — where technology meets interior design in the most aesthetic way possible. Fully customizable.",
    aspect: "tall",
  },
  "Mirror-Decor2": {
    title: "Playing Card Mirror",
    description: "A creative mirror crafted from playing cards — a bold, artistic wall statement that doubles as a decor masterpiece and conversation starter.",
    aspect: "medium",
  },
  "Mirror-Decor3": {
    title: "Aesthetic Smart Mirror",
    description: "A new custom mirror piece to elevate your space. Reach out on WhatsApp for details and customization options.",
    aspect: "tall",
  },
  "Wall-Decor1": {
    title: "Rustic Zig-Zag Floating Shelf",
    description: "Rustic zig-zag floating wooden shelf — a geometric wall statement that adds natural warmth and three-dimensional depth to any room.",
    aspect: "tall",
  },
  "Wall-Decor2": {
    title: "Coke Can Wall Gun Art",
    description: "Upcycled Coke cans arranged into a wall gun silhouette — a bold, edgy pop-art statement for the creative and daring decorator.",
    aspect: "medium",
  },
  "Wall-Decor3": {
    title: "LED Toy Car Display Wheel",
    description: "A circular LED-backlit toy car display shelf — showcase your collection with dramatic lighting and a modern collector's aesthetic.",
    aspect: "tall",
  },
  "Wall-Decor4": {
    title: "Denim Pocket Organizer Frame",
    description: "Upcycled denim pockets repurposed into a wall organiser frame — sustainable, stylish, and brilliantly functional for stationery and essentials.",
    aspect: "medium",
  },
  "Wall-Decor5": {
    title: "Coke Can Heart Wall Art",
    description: "Coke cans arranged into a heart shape — a vibrant, pop-art inspired wall installation that turns an everyday object into a stunning art piece.",
    aspect: "medium",
  },
  "Wall-Decor6": {
    title: "Toy Car Mirror Frame",
    description: "A one-of-a-kind mirror framed with toy cars — merging childhood nostalgia with contemporary interior design. A true collector's mirror.",
    aspect: "tall",
  },
  "Wall-Decor7": {
    title: "Beach Vibes Direction Board",
    description: "A hand-crafted direction signpost pointing to your favourite beach destinations — brings instant coastal vibes into any bedroom or living space.",
    aspect: "medium",
  },
  "Wall-Decor8": {
    title: "Honeycomb Hexagon Shelf",
    description: "Elegant honeycomb hexagon wooden shelves perfect for trailing plants, figurines, and collectibles — a Pinterest favourite for very good reason.",
    aspect: "tall",
  },
  "Wall-Decor9": {
    title: "Premium Denim Key Holder",
    description: "A premium denim-accented wall key holder — where everyday organisation meets street-style aesthetic. Never lose your keys in style.",
    aspect: "medium",
  },
  "Wall-Decor11": {
    title: "Aesthetic Pegboard Organizer",
    description: "A sleek black pegboard wall organizer that perfectly blends functionality and modern aesthetic. Perfect for keeping your desk essentials and accessories beautifully displayed.",
    aspect: "tall",
  },
  "Furniture1": {
    title: "Minimalist 5-Drawer Dresser",
    description: "A sleek, white 5-drawer dresser offering ample storage with clean lines and modern silver hardware. Perfect for a clean, minimalist aesthetic.",
    aspect: "tall",
  },
  "Furniture2": {
    title: "Modular Wall Shelf System",
    description: "A bold geometric wall-mounted shelving system in matte grey — asymmetric compartments display books, art objects, and collectibles with editorial precision. The ultimate statement piece for living rooms and studies.",
    aspect: "tall",
  },
  "Furniture3": {
    title: "LED Collector's Entertainment Wall",
    description: "A full floor-to-ceiling entertainment wall unit in weathered grey wood — flanking a flat-screen TV with warm LED-lit open shelves showcasing Funko Pops, action figures, and framed art. The dream setup for collectors and pop-culture enthusiasts.",
    aspect: "tall",
  }
};

// ─── Dynamic Image Loading ───────────────────────────────────────────────────
// Vite's import.meta.glob allows us to read the filesystem at build time.
// This will gather all matching images in src/assets.
const imageModules = import.meta.glob('/src/assets/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' });

const getProductsFromAssets = (): Product[] => {
  const products: Product[] = [];
  
  for (const [path, url] of Object.entries(imageModules)) {
    const filename = path.split('/').pop() || "";
    const nameWithoutExt = filename.replace(/\.[^/.]+$/, "");
    
    let category: Category | null = null;
    
    if (nameWithoutExt.startsWith("Desk-Setups")) {
      category = "Desk-Setups";
    } else if (nameWithoutExt.startsWith("DIY-Projects")) {
      category = "DIY-Projects";
    } else if (nameWithoutExt.startsWith("Mirror-Decor")) {
      category = "Smart Decor";
    } else if (nameWithoutExt.startsWith("Wall-Decor")) {
      category = "Wall-Decor";
    } else if (nameWithoutExt.startsWith("Furniture")) {
      category = "Furniture";
    }
    
    if (category) {
      const info = PRODUCT_INFO[nameWithoutExt] || {
        title: nameWithoutExt,
        description: "A beautiful custom piece to elevate your space.",
        aspect: "medium"
      };
      
      products.push({
        id: nameWithoutExt,
        title: info.title,
        description: info.description,
        category,
        image: url as string,
        aspect: info.aspect,
      });
    }
  }
  
  // Sort alphabetically by title to keep them organized
  return products.sort((a, b) => a.title.localeCompare(b.title));
};

const FILTERS: Category[] = ["All", "Desk-Setups", "DIY-Projects", "Smart Decor", "Wall-Decor", "Furniture"];

// ─── Category accent colors ───────────────────────────────────────────────────
const CAT_COLORS: Record<Category, string> = {
  "All":           "oklch(0.45 0.04 45)",
  "Desk-Setups":   "oklch(0.48 0.12 260)",
  "DIY-Projects":  "oklch(0.48 0.14 32)",
  "Smart Decor":   "oklch(0.42 0.16 290)",
  "Wall-Decor":    "oklch(0.45 0.14 142)",
  "Furniture":     "oklch(0.45 0.05 200)",
};

// ─── Main Gallery Component ───────────────────────────────────────────────────
export function VibeHausInspirationGallery() {
  const [filter, setFilter]       = useState<Category>("All");
  const [active, setActive]       = useState<Product | null>(null);
  const [saved,  setSaved]        = useState<Set<string>>(new Set());

  // Derive products dynamically
  const products = useMemo(() => getProductsFromAssets(), []);

  const filtered = filter === "All" ? products : products.filter(p => p.category === filter);

  const toggleSave = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setSaved(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <section id="gallery" className="py-0">

      {/* ── Gallery ────────────────────────────────────────────────────── */}
      <div className="bg-[oklch(0.965_0.010_75)] py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">

          {/* Section header */}
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-5xl md:text-7xl leading-[0.92] mb-4"
            >
              VIBEHAUS{" "}
              <span className="italic font-serif text-accent">Catalog</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-foreground/60 max-w-2xl mx-auto text-base leading-relaxed"
            >
              Explore our custom, made-to-order creations. Handcrafted to elevate your space.
            </motion.p>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-12">
            <SlidersHorizontal className="w-4 h-4 text-foreground/40 self-center mr-1 hidden sm:block" />
            {FILTERS.map(f => (
              <motion.button
                key={f}
                onClick={() => setFilter(f)}
                whileTap={{ scale: 0.96 }}
                className={`px-5 py-2 text-[11px] tracking-[0.18em] uppercase rounded-full border transition-all duration-300 ${
                  filter === f
                    ? "bg-foreground text-background border-foreground shadow-sm"
                    : "border-foreground/20 text-foreground/60 hover:border-foreground/50 hover:text-foreground bg-white/70"
                }`}
              >
                {f.replace("-", " ")}
              </motion.button>
            ))}
          </div>

          {/* Product count */}
          <p className="text-center text-xs tracking-[0.2em] uppercase text-foreground/35 mb-10">
            {filtered.length} {filtered.length === 1 ? "item" : "items"} · Made To Order
          </p>

          {/* Masonry grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 md:gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((product, i) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={i}
                  isSaved={saved.has(product.id)}
                  onSave={e => toggleSave(e, product.id)}
                  onClick={() => setActive(product)}
                />
              ))}
            </AnimatePresence>
          </div>

        </div>
      </div>

      {/* ── Product Lightbox Modal ─────────────────────────────────────── */}
      <AnimatePresence>
        {active && (
          <ProductModal product={active} onClose={() => setActive(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

// ─── Product Card ─────────────────────────────────────────────────────────────
function ProductCard({
  product,
  index,
  isSaved,
  onSave,
  onClick,
}: {
  product: Product;
  index: number;
  isSaved: boolean;
  onSave: (e: React.MouseEvent) => void;
  onClick: () => void;
}) {
  const accentColor = CAT_COLORS[product.category];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.48, delay: (index % 3) * 0.07 }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className="group relative mb-5 md:mb-6 cursor-pointer break-inside-avoid"
      style={{ borderRadius: "20px", overflow: "hidden" }}
      onClick={onClick}
    >
      {/* ── Image container ── */}
      <div
        className={`relative overflow-hidden ${
          product.aspect === "tall"
            ? "aspect-[3/4]"
            : product.aspect === "medium"
            ? "aspect-[4/5]"
            : "aspect-square"
        }`}
        style={{ borderRadius: "20px 20px 0 0", background: "oklch(0.96 0.01 75)" }}
      >
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />

        {/* Hover gradient overlay */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: "linear-gradient(180deg, transparent 25%, oklch(0.12 0.005 50 / 0.75) 100%)" }}
        />

        {/* Top row: category pill + save button */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-start justify-between">
          <span
            className="text-[9px] tracking-[0.22em] uppercase px-2.5 py-1.5 font-semibold"
            style={{
              background: "oklch(0.98 0.01 75 / 0.88)",
              backdropFilter: "blur(12px)",
              borderRadius: "100px",
              color: accentColor,
            }}
          >
            {product.category.replace("-", " ")}
          </span>
          <button
            aria-label={isSaved ? "Unsave" : "Save"}
            onClick={onSave}
            className="w-8 h-8 flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
            style={{
              background: "oklch(0.98 0.01 75 / 0.88)",
              backdropFilter: "blur(12px)",
              borderRadius: "50%",
            }}
          >
            <Heart
              className={`w-3.5 h-3.5 transition-all duration-300 ${
                isSaved ? "fill-red-500 text-red-500 scale-110" : "text-foreground/70"
              }`}
            />
          </button>
        </div>

        {/* Slide-up WhatsApp CTA on hover */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
          <button
            className="w-full flex items-center justify-center gap-2.5 py-3.5 text-[10px] tracking-[0.28em] uppercase text-white font-semibold"
            style={{
              background: "oklch(0.68 0.18 142 / 0.96)",
              backdropFilter: "blur(8px)",
              borderRadius: "12px",
            }}
          >
            <MessageCircle className="w-3.5 h-3.5" />
            Inquire on WhatsApp
          </button>
        </div>
      </div>

      {/* ── Card info panel ── */}
      <div
        className="px-5 py-4"
        style={{
          borderRadius: "0 0 20px 20px",
          background: "white",
          boxShadow: "0 8px 40px -8px oklch(0.18 0.005 50 / 0.12)",
        }}
      >
        <h3 className="font-serif text-[1.1rem] leading-snug mb-2">{product.title}</h3>
        
        <p className="text-foreground/55 text-xs leading-relaxed mb-3 line-clamp-2">
          {product.description}
        </p>

        {/* No-price badges row */}
        <div className="flex items-center gap-2 flex-wrap mt-1">
          <span
            className="text-[8px] tracking-[0.18em] uppercase px-2 py-0.5 font-semibold flex items-center gap-1"
            style={{
              background: `${accentColor}15`,
              color: accentColor,
              borderRadius: "100px",
              border: `1px solid ${accentColor}30`,
            }}
          >
            <Sparkles className="w-2 h-2" /> Customizable
          </span>
          <span
            className="text-[8px] tracking-[0.18em] uppercase px-2 py-0.5 font-semibold flex items-center gap-1"
            style={{
              background: `${accentColor}15`,
              color: accentColor,
              borderRadius: "100px",
              border: `1px solid ${accentColor}30`,
            }}
          >
            <Wrench className="w-2 h-2" /> Made To Order
          </span>
        </div>
      </div>
    </motion.article>
  );
}

// ─── Product Modal ────────────────────────────────────────────────────────────
function ProductModal({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const waMsg = `Hi VIBEHAUS,\n\nI'm interested in ${product.title}.\n\nPlease share customization options and quotation.`;
  const waHref = whatsappLink(waMsg);
  const accentColor = CAT_COLORS[product.category];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      className="fixed inset-0 z-[200] flex items-end md:items-center justify-center p-0 md:p-6"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0"
        style={{ background: "oklch(0.12 0.005 50 / 0.76)", backdropFilter: "blur(18px)" }}
      />

      <motion.div
        initial={{ opacity: 0, y: 70, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 70, scale: 0.97 }}
        transition={{ type: "spring", damping: 28, stiffness: 320 }}
        onClick={e => e.stopPropagation()}
        className="relative z-10 w-full md:max-w-xl max-h-[96vh] overflow-y-auto"
        style={{ borderRadius: "24px 24px 0 0", background: "white" }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 z-20 w-9 h-9 flex items-center justify-center hover:scale-110 transition-transform"
          style={{
            background: "oklch(0.96 0.012 75 / 0.9)",
            backdropFilter: "blur(8px)",
            borderRadius: "50%",
          }}
        >
          <X className="w-4 h-4 text-foreground" />
        </button>

        {/* ── Full-resolution image ── */}
        <div
          className="w-full overflow-hidden flex items-center justify-center p-4 md:p-8"
          style={{
            borderRadius: "24px 24px 0 0",
            maxHeight: "56vh",
            background: "oklch(0.95 0.015 75)",
          }}
        >
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full rounded-[12px] shadow-sm"
            style={{ maxHeight: "50vh", objectFit: "contain", objectPosition: "center" }}
          />
        </div>

        {/* ── Content ── */}
        <div className="p-7 md:p-10 text-center">

          <h3 className="font-display text-3xl md:text-4xl leading-none mb-4">{product.title}</h3>
          
          <p className="text-sm text-foreground/70 mb-5 leading-relaxed max-w-lg mx-auto font-medium">
            {product.description}
          </p>

          <p className="text-sm text-foreground/55 mb-7 leading-relaxed max-w-sm mx-auto">
            This piece is fully customisable to your room dimensions, colour preferences, and
            existing setup. Chat with us on WhatsApp to get a personalised quote.
          </p>

          {/* Primary WhatsApp CTA */}
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-3 py-4 text-[11px] tracking-[0.25em] uppercase text-white font-semibold hover:opacity-90 transition-opacity wa-pulse mb-4"
            style={{ background: "oklch(0.68 0.18 142)", borderRadius: "14px" }}
          >
            <MessageCircle className="w-4 h-4" />
            Inquire on WhatsApp
          </a>

        </div>
      </motion.div>
    </motion.div>
  );
}
