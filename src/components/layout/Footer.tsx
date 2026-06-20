import { Link } from "@tanstack/react-router";
import { Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background mt-32">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10 pt-24 pb-10">
        <h2 className="font-display text-[18vw] md:text-[16vw] leading-[0.85] tracking-tight text-background/95 select-none">
          GOOD
          <br />
          VIBES ONLY.
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mt-20 pt-12 border-t border-background/15">
          <div>
            <h4 className="text-[10px] tracking-[0.3em] uppercase text-background/60 mb-5">Shop</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/shop" className="hover:text-highlight transition">All Products</Link></li>
              <li><Link to="/collections" className="hover:text-highlight transition">Collections</Link></li>
              <li><Link to="/shop" className="hover:text-highlight transition">New Arrivals</Link></li>
              <li><Link to="/shop" className="hover:text-highlight transition">Best Sellers</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] tracking-[0.3em] uppercase text-background/60 mb-5">Company</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/about" className="hover:text-highlight transition">About</Link></li>
              <li><Link to="/contact" className="hover:text-highlight transition">Contact</Link></li>
              <li><a className="hover:text-highlight transition" href="#">Journal</a></li>
              <li><a className="hover:text-highlight transition" href="#">Careers</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] tracking-[0.3em] uppercase text-background/60 mb-5">Connect</h4>
            <ul className="space-y-3 text-sm">
              <li><a className="hover:text-highlight transition" href="#">Instagram</a></li>
              <li><a className="hover:text-highlight transition" href="#">Pinterest</a></li>
              <li><a className="hover:text-highlight transition" href="#">WhatsApp</a></li>
              <li><a className="hover:text-highlight transition" href="#">TikTok</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] tracking-[0.3em] uppercase text-background/60 mb-5">Legal</h4>
            <ul className="space-y-3 text-sm">
              <li><a className="hover:text-highlight transition" href="#">Terms</a></li>
              <li><a className="hover:text-highlight transition" href="#">Privacy</a></li>
              <li><a className="hover:text-highlight transition" href="#">Shipping</a></li>
              <li><a className="hover:text-highlight transition" href="#">Returns</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-background/15 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-background/50">
          <p>© {new Date().getFullYear()} VIBEHAUS Studio. Curated with intention.</p>
          <p className="tracking-[0.2em] uppercase">Made for the aesthetic generation</p>
          <Instagram className="w-4 h-4" />
        </div>
      </div>
    </footer>
  );
}
