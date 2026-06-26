import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { VibeHausInspirationGallery } from "@/components/InspirationGallery";
import { BEFORE_AFTER, whatsappLink } from "@/lib/data";
import { MessageCircle, Pin, Palette, Truck } from "lucide-react";

export function HomePage() {
  return (
    <div className="bg-background text-foreground overflow-x-hidden">
      <Header />
      <Hero />
      <VibeHausInspirationGallery />
      <PinterestCTA />
      <BeforeAfter />
      <Footer />
    </div>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex flex-col justify-center pt-24 md:pt-28 grain overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=1800&q=90"
          alt="Aesthetic desk setup"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(160deg, oklch(0.18 0.005 50 / 0.7) 0%, oklch(0.18 0.005 50 / 0.3) 60%, oklch(0.18 0.005 50 / 0.8) 100%)" }}
        />
      </motion.div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 text-center text-white">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-[10px] md:text-xs tracking-[0.4em] uppercase text-accent mb-6"
        >
          Your Dream Setup Starts Here
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-display text-6xl md:text-8xl leading-[0.9] mb-8"
        >
          Transform your <span className="italic font-serif text-accent">space.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-white/80 max-w-xl mx-auto text-sm md:text-base leading-relaxed"
        >
          Elevate your room, desk, or workspace into a Pinterest-worthy aesthetic experience. Custom-designed for your vibe and budget.
        </motion.p>
      </div>
    </section>
  );
}

export function BeforeAfter() {
  return (
    <section id="transformations" className="py-28 md:py-40 bg-secondary/20 select-none">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 text-center">
        <p className="text-[10px] tracking-[0.4em] uppercase text-accent mb-4">04 — Transformations</p>
        <h2 className="font-display text-5xl md:text-7xl leading-[0.9] mb-16">
          See the <span className="italic font-serif text-accent">difference.</span>
        </h2>
        
        {BEFORE_AFTER.map((item) => (
          <BeforeAfterItem key={item.id} item={item} />
        ))}
        <p className="mt-8 text-sm text-foreground/60">{BEFORE_AFTER[0]?.label}</p>
      </div>
    </section>
  );
}

function BeforeAfterItem({ item }: { item: typeof BEFORE_AFTER[0] }) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPosition((x / rect.width) * 100);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    handleMove(e.clientX);
    // Capture pointer so dragging outside the element still works
    if (containerRef.current) {
      containerRef.current.setPointerCapture(e.pointerId);
    }
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const onPointerUp = (e: React.PointerEvent) => {
    isDragging.current = false;
    if (containerRef.current) {
      containerRef.current.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div 
      ref={containerRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className="relative aspect-[4/3] md:aspect-[16/9] w-full overflow-hidden rounded-2xl max-w-5xl mx-auto mb-8 last:mb-0 cursor-ew-resize touch-none"
    >
      {/* After Image (Background) */}
      <img src={item.after} alt="After" className="absolute inset-0 w-full h-full object-cover pointer-events-none" />
      
      {/* Before Image (Foreground, Clipped) */}
      <div 
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <img src={item.before} alt="Before" className="absolute top-0 left-0 w-full h-full object-cover" />
        <div className="absolute top-4 left-4 bg-background/80 backdrop-blur-md px-3 py-1 text-[9px] tracking-widest uppercase font-semibold text-foreground rounded-full">Normal Desk (Before)</div>
      </div>

      <div className="absolute top-4 right-4 bg-foreground/80 backdrop-blur-md px-3 py-1 text-[9px] tracking-widest uppercase font-semibold text-background rounded-full z-10 pointer-events-none">Aesthetic Setup (After)</div>
      
      {/* Slider Line */}
      <div 
        className="absolute top-0 bottom-0 w-[2px] bg-white pointer-events-none z-20"
        style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.3)]">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18 6-6-6-6"/><path d="m9 18-6-6 6-6"/></svg>
        </div>
      </div>
    </div>
  );
}

// ─── Pinterest / Custom Order CTA ────────────────────────────────────────────
function PinterestCTA() {
  const waMsg = `Hi VIBEHAUS! 👋\n\nI have a Pinterest aesthetic / custom design idea I'd love to bring to life.\n\nCan you help me build it? 🎨`;
  const waHref = whatsappLink(waMsg);

  const steps = [
    {
      icon: Pin,
      label: "Share Your Vision",
      desc: "Drop your Pinterest board, a screenshot, or just describe your dream setup.",
      color: "oklch(0.62 0.22 355)",
    },
    {
      icon: Palette,
      label: "We Design & Build",
      desc: "Our team crafts it from scratch — custom dimensions, colours, and materials.",
      color: "oklch(0.62 0.20 290)",
    },
    {
      icon: Truck,
      label: "Delivered To You",
      desc: "Your made-to-order piece arrives ready to transform your space instantly.",
      color: "oklch(0.62 0.18 142)",
    },
  ];

  return (
    <section className="relative overflow-hidden py-28 md:py-40">
      {/* Animated gradient background */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.13 0.012 50) 0%, oklch(0.16 0.025 290) 45%, oklch(0.13 0.012 50) 100%)",
        }}
      />
      {/* Decorative blobs */}
      <div
        className="pointer-events-none absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full opacity-20 blur-[120px]"
        style={{ background: "oklch(0.62 0.22 355)" }}
      />
      <div
        className="pointer-events-none absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full opacity-15 blur-[100px]"
        style={{ background: "oklch(0.62 0.20 290)" }}
      />

      <div className="max-w-[1200px] mx-auto px-6 md:px-10 text-center">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[10px] md:text-xs tracking-[0.4em] uppercase mb-5"
          style={{ color: "oklch(0.62 0.22 355)" }}
        >
          ✦ Custom Orders ✦
        </motion.p>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-display text-5xl md:text-7xl leading-[0.9] text-white mb-6"
        >
          Got a{" "}
          <span
            className="italic font-serif"
            style={{ color: "oklch(0.72 0.22 355)" }}
          >
            Pinterest
          </span>
          <br />aesthetic in mind?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-white/55 max-w-xl mx-auto text-sm md:text-base leading-relaxed mb-16"
        >
          Send us your inspiration — a pin, a screenshot, a rough sketch, or even just a vibe.
          We'll build it custom for your space and budget.
        </motion.p>

        {/* Step cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
          {steps.map((step, i) => (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 + i * 0.1, duration: 0.5 }}
              whileHover={{ y: -6, transition: { duration: 0.22 } }}
              className="relative p-7 text-left rounded-2xl"
              style={{
                background: "oklch(0.18 0.015 50 / 0.7)",
                border: "1px solid oklch(1 0 0 / 0.07)",
                backdropFilter: "blur(16px)",
              }}
            >
              {/* Step number */}
              <span
                className="absolute top-5 right-5 text-[10px] tracking-[0.2em] uppercase font-semibold opacity-40"
                style={{ color: step.color }}
              >
                0{i + 1}
              </span>

              {/* Icon */}
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                style={{ background: `${step.color}20`, border: `1px solid ${step.color}40` }}
              >
                <step.icon className="w-5 h-5" style={{ color: step.color }} />
              </div>

              <h3 className="text-white font-serif text-xl mb-2">{step.label}</h3>
              <p className="text-white/45 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.45 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-3 px-10 py-5 text-[11px] tracking-[0.28em] uppercase font-semibold text-white rounded-2xl shadow-2xl"
          style={{
            background: "linear-gradient(135deg, oklch(0.55 0.22 355) 0%, oklch(0.50 0.22 320) 100%)",
            boxShadow: "0 0 60px oklch(0.62 0.22 355 / 0.35)",
          }}
        >
          <MessageCircle className="w-4 h-4" />
          Share Your Pinterest Aesthetic
        </motion.a>

        <p className="mt-5 text-white/25 text-xs tracking-wider">
          No idea too big. No budget too small. We make it happen. 🚀
        </p>
      </div>
    </section>
  );
}
