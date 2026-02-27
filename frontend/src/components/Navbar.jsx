import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";
import gsap from "gsap";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Projects", href: "#projects" },
  { label: "Connect", href: "#connect" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const overlayRef = useRef(null);
  const linksRef = useRef([]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";

      gsap.to(overlayRef.current, {
        opacity: 1,
        duration: 0.3,
        ease: "power2.out",
      });
      gsap.fromTo(
        menuRef.current,
        { x: "100%" },
        { x: "0%", duration: 0.4, ease: "power3.out" }
      );
      gsap.fromTo(
        linksRef.current,
        { x: 30, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.4, stagger: 0.06, delay: 0.15, ease: "power2.out" }
      );
    } else {
      document.body.style.overflow = "";

      gsap.to(menuRef.current, {
        x: "100%",
        duration: 0.3,
        ease: "power3.in",
      });
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: "power2.in",
      });
    }
  }, [open]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setOpen(false);

    setTimeout(() => {
      if (href === "#home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
    }, 350);
  };

  return (
    <>
      <nav className="relative z-50 flex items-center justify-between px-6 md:px-12 lg:px-16 pt-6">
        <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md rounded-full px-4 py-2.5 border border-white/10">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center shadow-lg shadow-orange-500/25">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
            </svg>
          </div>
          <span className="text-white font-display font-semibold text-sm tracking-wide">Portfolio</span>
          <div className="w-px h-5 bg-white/20 mx-1" />
          <button
            onClick={() => setOpen(!open)}
            className="text-white/80 hover:text-white transition-colors"
          >
            <Menu size={18} />
          </button>
        </div>
      </nav>

      {createPortal(
        <>
          {/* Overlay */}
          <div
            ref={overlayRef}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-998 bg-black/60 backdrop-blur-sm opacity-0 pointer-events-none transition-[pointer-events]"
            style={{ pointerEvents: open ? "auto" : "none" }}
          />

          {/* Slide-in Menu */}
          <div
            ref={menuRef}
            className="fixed top-0 right-0 z-999 h-full w-72 sm:w-80 bg-[#1a1208]/95 backdrop-blur-xl border-l border-white/10 flex flex-col"
            style={{ transform: "translateX(100%)" }}
          >
            {/* Close button */}
            <div className="flex items-center justify-between px-6 pt-6 pb-4">
    <button
                onClick={() => setOpen(false)}
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/60 hover:text-white hover:border-white/30 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            <div className="w-full h-px bg-white/10" />

            {/* Links */}
            <div className="flex flex-col gap-1 px-4 py-6">
              {NAV_LINKS.map((link, i) => (
                <a
                  key={link.href}
                  ref={(el) => (linksRef.current[i] = el)}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="group flex items-center gap-3 px-4 py-3.5 rounded-xl text-white/70 hover:text-white hover:bg-white/5 transition-all duration-200"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500/0 group-hover:bg-orange-500 transition-colors duration-200" />
                  <span className="font-display text-lg font-medium tracking-wide">{link.label}</span>
                </a>
              ))}
            </div>

          </div>
        </>,
        document.body
      )}
    </>
  );
}
