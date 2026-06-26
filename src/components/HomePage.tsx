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
    },
    {
      icon: Palette,
      label: "We Design & Build",
      desc: "Our team crafts it from scratch — custom dimensions, colours, and materials.",
    },
    {
      icon: Truck,
      label: "Delivered To You",
      desc: "Your made-to-order piece arrives ready to transform your space instantly.",
    },
  ];

  return (
    <section className="relative py-24 md:py-36 bg-[oklch(0.98_0.005_75)] overflow-hidden">
      {/* Decorative background elements matching the site's light aesthetic */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-accent/5 blur-[120px]" />
        <div className="absolute top-[40%] -right-[10%] w-[40%] h-[60%] rounded-full bg-[oklch(0.85_0.05_200)]/20 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Typography & CTA */}
          <div className="text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/60 border border-foreground/10 text-[10px] tracking-[0.3em] uppercase text-foreground/70 mb-8"
            >
              <Pin className="w-3 h-3 text-accent" />
              Custom Orders
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-foreground mb-6"
            >
              Got a <br />
              <span className="italic font-serif text-accent relative inline-block">
                Pinterest
                {/* Subtle underline SVG for Pinterest word */}
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-accent/30" viewBox="0 0 100 20" preserveAspectRatio="none">
                  <path d="M0 15 Q 50 0 100 15" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
              <br /> aesthetic in mind?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-foreground/60 text-base md:text-lg leading-relaxed max-w-md mb-10"
            >
              Send us your inspiration — a pin, a screenshot, a rough sketch, or even just a vibe. We'll build it custom for your space and budget.
            </motion.p>

            <motion.a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 px-8 py-4 text-xs tracking-[0.2em] uppercase font-semibold text-white bg-foreground rounded-full hover:bg-foreground/90 transition-colors shadow-xl shadow-foreground/10"
            >
              <MessageCircle className="w-4 h-4" />
              Start Your Custom Build
            </motion.a>
          </div>

          {/* Right Column: Steps / Process Cards */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-transparent blur-3xl -z-10" />
            
            <div className="flex flex-col gap-4 relative z-10">
              {steps.map((step, i) => (
                <motion.div
                  key={step.label}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.15, type: "spring", stiffness: 100, damping: 20 }}
                  className="group relative flex gap-6 p-6 md:p-8 bg-white/70 backdrop-blur-xl border border-white rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-500"
                >
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-[oklch(0.96_0.01_75)] border border-foreground/5 text-foreground group-hover:scale-110 group-hover:bg-accent group-hover:text-white transition-all duration-500">
                    <step.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl md:text-2xl text-foreground mb-2">{step.label}</h3>
                    <p className="text-sm text-foreground/60 leading-relaxed">{step.desc}</p>
                  </div>
                  
                  {/* Subtle step number */}
                  <div className="absolute top-6 right-8 font-display text-4xl text-foreground/5 select-none pointer-events-none group-hover:text-accent/10 transition-colors duration-500">
                    0{i + 1}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
