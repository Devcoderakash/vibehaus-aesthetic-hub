import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowUpRight, Heart, Star, Plus, ChevronRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PRODUCTS, COLLECTIONS, VIBES, type Vibe } from "@/lib/data";
import heroImg from "@/assets/hero.jpg";

export function HomePage() {
  return (
    <div className="bg-background text-foreground overflow-x-hidden">
      <Header />
      <Hero />
      <Marquee />
      <VibeSelector />
      <Collections />
      <BestSellers />
      <Quiz />
      <Stories />
      <InstagramFeed />
      <Newsletter />
      <Footer />
    </div>
  );
}

/* ---------------- HERO ---------------- */
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen pt-24 md:pt-28 grain">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-12 gap-6 items-end min-h-[calc(100vh-7rem)]">
          {/* Left text */}
          <motion.div
            style={{ opacity }}
            className="col-span-12 md:col-span-7 pb-10 md:pb-20"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-[10px] md:text-xs tracking-[0.4em] uppercase text-accent mb-8"
            >
              Vol. 01 — The Autumn Edit
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.1 }}
              className="font-display text-[18vw] md:text-[11vw] leading-[0.86] tracking-tight"
            >
              Curated
              <br />
              <span className="italic font-serif text-accent">for your</span> vibe.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-8 max-w-md text-base md:text-lg text-foreground/70 leading-relaxed"
            >
              Discover aesthetic pieces that transform ordinary spaces into
              unforgettable experiences. Slow living, framed beautifully.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-10 flex flex-wrap gap-4 items-center"
            >
              <a href="/shop" className="group inline-flex items-center gap-3 bg-foreground text-background px-7 py-4 text-[11px] tracking-[0.25em] uppercase hover:bg-accent transition-colors">
                Explore Collection
                <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
              </a>
              <a href="/collections" className="group inline-flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase border-b border-foreground/40 pb-1 hover:border-foreground transition">
                View Lookbook
                <ChevronRight className="w-3 h-3" />
              </a>
            </motion.div>
          </motion.div>

          {/* Right image */}
          <motion.div
            style={{ y }}
            className="col-span-12 md:col-span-5 relative h-[60vh] md:h-[85vh]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-full w-full overflow-hidden"
            >
              <img
                src={heroImg}
                alt="Curated interior with sculptural vase and warm light"
                className="absolute inset-0 w-full h-full object-cover"
                width={1600}
                height={1280}
              />
              {/* Floating card */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="absolute bottom-6 left-6 right-6 md:left-auto md:right-6 md:w-56 bg-background/90 backdrop-blur-md p-5"
              >
                <p className="text-[9px] tracking-[0.3em] uppercase text-accent mb-2">Featured</p>
                <p className="font-serif text-lg leading-tight">Curve Ceramic Vase</p>
                <p className="text-xs text-foreground/60 mt-1">From $84</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom strip */}
        <div className="border-t border-foreground/15 py-6 flex flex-wrap items-center justify-between gap-4 text-[10px] tracking-[0.3em] uppercase text-foreground/60">
          <span>Est. 2024 — Studio</span>
          <span className="hidden md:inline">Free shipping over $120</span>
          <span>Scroll to explore ↓</span>
        </div>
      </div>
    </section>
  );
}

/* ---------------- MARQUEE ---------------- */
function Marquee() {
  const items = ["Aesthetic Living", "★", "Curated Daily", "★", "Slow Design", "★", "Editorial Pieces", "★", "Soft Modern", "★", "Made With Intention", "★"];
  const row = [...items, ...items];
  return (
    <section className="py-10 bg-foreground text-background overflow-hidden">
      <div className="flex marquee whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="font-display text-5xl md:text-7xl tracking-[0.05em] mx-8">
            {t}
          </span>
        ))}
      </div>
    </section>
  );
}

/* ---------------- VIBE SELECTOR ---------------- */
function VibeSelector() {
  const [active, setActive] = useState<Vibe>("Minimal");
  const filtered = PRODUCTS.filter((p) => p.vibe === active).slice(0, 4);
  const display = filtered.length ? filtered : PRODUCTS.slice(0, 4);

  return (
    <section className="py-28 md:py-40">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <p className="text-[10px] tracking-[0.4em] uppercase text-accent mb-4">02 — Find your aesthetic</p>
            <h2 className="font-display text-6xl md:text-8xl leading-[0.9]">What's your vibe?</h2>
          </div>
          <p className="max-w-sm text-foreground/60">
            Tap a mood. Watch the room transform. Every vibe is a doorway to a new version of home.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 mb-14">
          {VIBES.map((v) => (
            <button
              key={v}
              onClick={() => setActive(v)}
              className={`px-6 py-3 text-[11px] tracking-[0.25em] uppercase border transition-all ${
                active === v
                  ? "bg-foreground text-background border-foreground"
                  : "border-foreground/25 text-foreground/70 hover:border-foreground hover:text-foreground"
              }`}
            >
              {v}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {display.map((p, i) => (
            <motion.div
              key={p.id + active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative"
            >
              <div className="aspect-[4/5] overflow-hidden bg-muted">
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="mt-4 flex items-start justify-between gap-2">
                <div>
                  <p className="font-serif text-lg leading-tight">{p.name}</p>
                  <p className="text-xs text-foreground/60 mt-1">${p.price}</p>
                </div>
                <button aria-label="Add" className="w-9 h-9 border border-foreground/25 flex items-center justify-center hover:bg-foreground hover:text-background transition">
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- COLLECTIONS ---------------- */
function Collections() {
  return (
    <section className="py-28 md:py-40 bg-secondary/30 grain">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <p className="text-[10px] tracking-[0.4em] uppercase text-accent mb-4">03 — Collections</p>
            <h2 className="font-display text-6xl md:text-8xl leading-[0.9]">Curated worlds.</h2>
          </div>
          <a href="/collections" className="text-[11px] tracking-[0.25em] uppercase border-b border-foreground/40 pb-1 hover:border-foreground">
            View All →
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-12 gap-4 md:gap-6 md:auto-rows-[140px]">
          {COLLECTIONS.map((c, i) => (
            <motion.a
              href="/collections"
              key={c.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.1 }}
              className={`group relative overflow-hidden bg-muted ${c.span} aspect-[4/5] md:aspect-auto`}
            >
              <img
                src={c.image}
                alt={c.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
              <div
                className="absolute inset-0"
                style={{ background: "var(--gradient-dark-overlay)" }}
              />
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end text-background">
                <p className="text-[10px] tracking-[0.3em] uppercase opacity-80 mb-2">{c.tagline}</p>
                <h3 className="font-display text-3xl md:text-4xl leading-none">{c.name}</h3>
                <span className="mt-4 inline-flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                  Explore <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- BEST SELLERS ---------------- */
function BestSellers() {
  return (
    <section className="py-28 md:py-40">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <p className="text-[10px] tracking-[0.4em] uppercase text-accent mb-4">04 — Best Sellers</p>
            <h2 className="font-display text-6xl md:text-8xl leading-[0.9]">Loved by the<br/><span className="italic font-serif">community.</span></h2>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-8 gap-y-14">
          {PRODUCTS.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
              className="group"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                <img src={p.image} alt={p.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                {p.badge && (
                  <span className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm px-3 py-1 text-[9px] tracking-[0.25em] uppercase">
                    {p.badge}
                  </span>
                )}
                <button className="absolute top-4 right-4 w-9 h-9 bg-background/90 backdrop-blur-sm flex items-center justify-center hover:bg-foreground hover:text-background transition" aria-label="Wishlist">
                  <Heart className="w-3.5 h-3.5" />
                </button>
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <button className="w-full bg-foreground text-background py-3 text-[10px] tracking-[0.3em] uppercase hover:bg-accent transition">
                    Quick Add
                  </button>
                </div>
              </div>
              <div className="mt-5">
                <div className="flex items-center gap-1 text-accent mb-2">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className={`w-3 h-3 ${k < Math.round(p.rating) ? "fill-accent" : "opacity-30"}`} />
                  ))}
                  <span className="ml-2 text-[10px] text-foreground/60">{p.rating}</span>
                </div>
                <h3 className="font-serif text-xl leading-tight">{p.name}</h3>
                <div className="mt-2 flex justify-between items-center">
                  <span className="text-sm text-foreground/70">${p.price}</span>
                  <span className="text-[10px] tracking-[0.25em] uppercase text-foreground/50">{p.vibe}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- QUIZ ---------------- */
const QUIZ = [
  { q: "Favorite room style?", a: ["Open & airy", "Layered & warm", "Moody & rich", "Sculptural"] },
  { q: "Color palette?", a: ["Neutral cream", "Earthy clay", "Deep noir", "Soft blush"] },
  { q: "Minimal or maximal?", a: ["Strict minimal", "Considered", "Curated more", "Maximalist"] },
  { q: "This space is for…", a: ["Deep focus", "Slow mornings", "Late nights", "Hosting friends"] },
];

function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const done = step >= QUIZ.length;
  const matchVibe: Vibe = (["Minimal", "Cozy", "Dark Academia", "Luxury"] as Vibe[])[answers[0] ?? 0] ?? "Minimal";
  const recs = PRODUCTS.filter((p) => p.vibe === matchVibe).slice(0, 3);

  const pick = (i: number) => {
    setAnswers([...answers, i]);
    setStep(step + 1);
  };
  const reset = () => { setAnswers([]); setStep(0); };

  return (
    <section className="py-28 md:py-40 bg-foreground text-background relative overflow-hidden grain">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <p className="text-[10px] tracking-[0.4em] uppercase text-highlight mb-6 text-center">05 — Vibe Quiz</p>
        <h2 className="font-display text-6xl md:text-8xl text-center leading-[0.9] mb-16">
          Find your<br/><span className="italic font-serif text-highlight">match.</span>
        </h2>

        <div className="min-h-[400px] flex items-center justify-center">
          {!done ? (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-2xl"
            >
              <p className="text-[10px] tracking-[0.3em] uppercase text-background/50 text-center mb-6">
                Question {step + 1} of {QUIZ.length}
              </p>
              <h3 className="font-serif text-3xl md:text-5xl text-center mb-12">{QUIZ[step].q}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {QUIZ[step].a.map((opt, i) => (
                  <button
                    key={opt}
                    onClick={() => pick(i)}
                    className="text-left px-7 py-6 border border-background/25 hover:bg-background hover:text-foreground transition-all duration-300 text-sm tracking-wide"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="w-full text-center"
            >
              <p className="text-[10px] tracking-[0.3em] uppercase text-highlight mb-4">Your match</p>
              <h3 className="font-display text-7xl md:text-9xl mb-3">{matchVibe}</h3>
              <p className="text-background/60 max-w-md mx-auto mb-12">
                Pieces chosen to match the energy you described.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-foreground">
                {recs.map((p) => (
                  <div key={p.id} className="bg-background p-4">
                    <div className="aspect-[4/5] overflow-hidden mb-4">
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover" loading="lazy" />
                    </div>
                    <p className="font-serif text-lg">{p.name}</p>
                    <p className="text-xs text-foreground/60 mt-1">${p.price}</p>
                  </div>
                ))}
              </div>
              <button onClick={reset} className="mt-12 text-[11px] tracking-[0.3em] uppercase border-b border-background/40 pb-1 hover:border-background">
                Retake Quiz
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------------- STORIES ---------------- */
const STORIES = [
  { name: "Mia, 24", quote: "Turned my studio into a soft sanctuary.", img: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600&q=80" },
  { name: "Lena, 28", quote: "Every corner feels intentional now.", img: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600&q=80" },
  { name: "Ari, 22", quote: "My space finally feels like me.", img: "https://images.unsplash.com/photo-1567016526105-22da7c13161a?w=600&q=80" },
  { name: "Noor, 31", quote: "Slow living, framed beautifully.", img: "https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=600&q=80" },
];

function Stories() {
  return (
    <section className="py-28 md:py-40">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10">
        <div className="text-center mb-16">
          <p className="text-[10px] tracking-[0.4em] uppercase text-accent mb-4">06 — Customer Stories</p>
          <h2 className="font-display text-6xl md:text-8xl leading-[0.9]">Real spaces.<br/><span className="italic font-serif">Real magic.</span></h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
          {STORIES.map((s, i) => (
            <motion.figure
              key={s.name}
              initial={{ opacity: 0, y: 40, rotate: i % 2 === 0 ? -3 : 3 }}
              whileInView={{ opacity: 1, y: 0, rotate: i % 2 === 0 ? -2 : 2 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              whileHover={{ rotate: 0, scale: 1.03 }}
              className="bg-background p-3 pb-5 shadow-[0_15px_40px_-15px_rgba(0,0,0,0.2)]"
            >
              <div className="aspect-square overflow-hidden bg-muted mb-3">
                <img src={s.img} alt={s.name} loading="lazy" className="w-full h-full object-cover" />
              </div>
              <figcaption className="text-center">
                <p className="font-serif text-base italic">"{s.quote}"</p>
                <p className="text-[10px] tracking-[0.3em] uppercase text-foreground/50 mt-2">— {s.name}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- INSTAGRAM ---------------- */
function InstagramFeed() {
  const imgs = [
    "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=80",
    "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600&q=80",
    "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=600&q=80",
    "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&q=80",
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&q=80",
    "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600&q=80",
  ];
  return (
    <section className="py-20 md:py-28 bg-secondary/30">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-10 gap-4">
          <div>
            <p className="text-[10px] tracking-[0.4em] uppercase text-accent mb-4">07 — @vibehaus</p>
            <h2 className="font-display text-5xl md:text-7xl leading-[0.9]">Follow the feed.</h2>
          </div>
          <a href="#" className="text-[11px] tracking-[0.25em] uppercase border-b border-foreground/40 pb-1 hover:border-foreground">Instagram →</a>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3">
          {imgs.map((src, i) => (
            <a href="#" key={i} className="aspect-square overflow-hidden bg-muted group">
              <img src={src} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- NEWSLETTER ---------------- */
function Newsletter() {
  return (
    <section className="py-28 md:py-40">
      <div className="max-w-[900px] mx-auto px-6 md:px-10 text-center">
        <p className="text-[10px] tracking-[0.4em] uppercase text-accent mb-6">08 — The Vibe Club</p>
        <h2 className="font-display text-6xl md:text-8xl leading-[0.9] mb-6">
          Join the<br /><span className="italic font-serif text-accent">vibe club.</span>
        </h2>
        <p className="text-foreground/70 max-w-md mx-auto mb-10 text-base">
          Get first access to drops, aesthetic inspiration, and exclusive finds. No noise. Only good vibes.
        </p>
        <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            required
            placeholder="your@email.com"
            className="flex-1 bg-transparent border-b border-foreground/30 px-1 py-3 text-sm focus:outline-none focus:border-foreground placeholder:text-foreground/40"
          />
          <button className="bg-foreground text-background px-7 py-3 text-[11px] tracking-[0.25em] uppercase hover:bg-accent transition">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
