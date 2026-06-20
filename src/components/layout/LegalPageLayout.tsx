import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { whatsappLink } from "@/lib/data";

interface Props {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}

export function LegalPageLayout({ title, lastUpdated, children }: Props) {
  const waHref = whatsappLink("Hi VIBEHAUS! I have a question regarding your " + title + ".");

  return (
    <div className="bg-background text-foreground overflow-x-hidden min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 pt-32 md:pt-40 pb-20 px-6 md:px-10 grain relative">
        <div className="max-w-[800px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <p className="text-[10px] md:text-xs tracking-[0.4em] uppercase text-accent mb-4">
              VIBEHAUS LEGAL
            </p>
            <h1 className="font-display text-4xl md:text-6xl leading-[0.9] mb-4">
              {title}
            </h1>
            <p className="text-sm text-foreground/50">
              Last Updated: {lastUpdated}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-background/40 backdrop-blur-2xl border border-border/50 p-8 md:p-12 text-foreground/80 rounded-2xl shadow-xl leading-relaxed [&>h2]:font-display [&>h2]:text-2xl [&>h2]:md:text-3xl [&>h2]:text-foreground [&>h2]:mt-10 [&>h2]:mb-4 [&>h2:first-child]:mt-0 [&>p]:mb-6 [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:mb-6 [&>ul>li]:mb-2 [&>ul>li>strong]:text-foreground [&>p>strong]:text-foreground"
          >
            {children}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <p className="text-sm text-foreground/70 mb-6">
              Have questions about these terms? We're here to help.
            </p>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[oklch(0.68_0.18_142)] text-white px-8 py-4 text-[11px] tracking-[0.25em] uppercase hover:opacity-90 transition-opacity rounded-full shadow-[0_0_20px_rgba(34,197,94,0.3)]"
            >
              <MessageCircle className="w-4 h-4" />
              Contact WhatsApp Support
            </a>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
