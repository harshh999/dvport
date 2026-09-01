"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Home", target: "home" },
  { name: "About", target: "about" },
  { name: "Skills", target: "skills" },
  { name: "Projects", target: "projects" },
  { name: "Contact", target: "contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  // Handle header background compression on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ScrollSpy / Active Section detection via IntersectionObserver on homepage
  useEffect(() => {
    if (pathname !== "/") return;

    const sections = ["home", "about", "skills", "projects", "contact"];
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -40% 0px",
      threshold: 0.1,
    };

    const handleIntersect: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  // Handle smooth scroll navigation
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: string
  ) => {
    if (pathname === "/") {
      e.preventDefault();
      setMobileMenuOpen(false);

      const element = document.getElementById(target);
      if (element) {
        const navbarOffset = 100;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - navbarOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });

        setActiveSection(target);
      }
    } else {
      setMobileMenuOpen(false);
      router.push(`/#${target}`);
    }
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-4 sm:py-6 px-4 sm:px-8 md:px-12 pointer-events-none",
          scrolled ? "py-3 sm:py-4" : ""
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">
          {/* Logo / Designer Monogram */}
          <a
            href="/#home"
            onClick={(e) => handleNavClick(e, "home")}
            className={cn(
              "group inline-flex items-center gap-3 transition-all duration-300 py-2 px-3.5 rounded-full cursor-pointer",
              scrolled
                ? "glass-nav-scrolled"
                : "bg-transparent hover:bg-white/50"
            )}
          >
            <span className="font-serif text-lg sm:text-xl font-normal tracking-tight text-[#141413] group-hover:text-[#857B6E] transition-colors">
              Devashree Vaid
            </span>
            <span className="hidden sm:inline-block font-mono text-[10px] tracking-widest text-[#8E8B83] uppercase border-l border-[#E5E1D7] pl-3">
              Interior Design
            </span>
          </a>

          {/* Desktop Floating Navigation */}
          <nav
            className={cn(
              "hidden md:flex items-center gap-1.5 p-1.5 rounded-full transition-all duration-500",
              scrolled
                ? "glass-nav-scrolled"
                : "glass-nav"
            )}
          >
            {navItems.map((item) => {
              const isActive =
                pathname === "/"
                  ? activeSection === item.target
                  : false;

              return (
                <a
                  key={item.name}
                  href={`/#${item.target}`}
                  onClick={(e) => handleNavClick(e, item.target)}
                  className={cn(
                    "relative px-4 py-1.5 text-xs font-sans tracking-wide rounded-full transition-all duration-300 cursor-pointer",
                    isActive
                      ? "bg-[#141413] text-[#FBFBFA] font-medium shadow-xs"
                      : "text-[#686660] hover:text-[#141413] hover:bg-black/5"
                  )}
                >
                  {item.name}
                </a>
              );
            })}
          </nav>

          {/* Right Action: Availability pill / CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="/#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className={cn(
                "group inline-flex items-center gap-2 px-4 py-2 text-xs font-mono uppercase tracking-widest rounded-full transition-all duration-300 cursor-pointer",
                scrolled
                  ? "glass-nav-scrolled hover:bg-[#141413] hover:text-[#FBFBFA]"
                  : "bg-white/80 border border-[#E5E1D7] hover:bg-[#141413] hover:text-[#FBFBFA]"
              )}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
              <span>Get in touch</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-full glass-nav text-[#141413] hover:bg-black/5 transition-colors focus:outline-hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-[#FBFBFA]/98 backdrop-blur-2xl transition-all duration-500 md:hidden flex flex-col justify-between p-6 sm:p-10 pt-28",
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none -translate-y-4"
        )}
      >
        <div className="space-y-6">
          <p className="font-mono text-xs text-[#8E8B83] uppercase tracking-widest">
            PORTFOLIO NAVIGATION
          </p>
          <div className="flex flex-col space-y-4">
            {navItems.map((item, idx) => {
              const isActive =
                pathname === "/"
                  ? activeSection === item.target
                  : false;

              return (
                <a
                  key={item.name}
                  href={`/#${item.target}`}
                  onClick={(e) => handleNavClick(e, item.target)}
                  className="group flex items-baseline justify-between border-b border-[#E5E1D7] pb-3"
                >
                  <span
                    className={cn(
                      "font-serif text-3xl font-normal transition-colors",
                      isActive
                        ? "text-[#141413] font-medium"
                        : "text-[#686660] group-hover:text-[#141413]"
                    )}
                  >
                    {item.name}
                  </span>
                  <span className="font-mono text-xs text-[#8E8B83]">
                    {`0${idx + 1}`}
                  </span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Mobile Drawer Footer */}
        <div className="pt-8 border-t border-[#E5E1D7] space-y-3 font-mono text-xs text-[#686660]">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            <span>Ahmedabad, India • Available for commissions</span>
          </div>
          <p className="text-[#8E8B83]">devashreevaid29@gmail.com</p>
        </div>
      </div>
    </>
  );
}
