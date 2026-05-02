"use client";

import {
  FiMenu,
  FiX,
  FiHome,
  FiUser,
  FiCode,
  FiBookOpen,
  FiSend,
  FiCpu,
  FiGithub,
  FiLinkedin,
  FiTwitter
} from "react-icons/fi";
import Link from "next/link";
import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ContainerScroll } from "./ui/container-scroll-animation";

const navLinks = [
  { href: "#hero", label: "Home", num: "00", icon: FiHome },
  { href: "#about", label: "About", num: "01", icon: FiUser },
  { href: "#projects", label: "Projects", num: "02", icon: FiCode },
  { href: "#blogs", label: "Blogs", num: "03", icon: FiBookOpen },
  { href: "#contact", label: "Contact", num: "04", icon: FiSend },
  { href: "/rei", label: "Rei", num: "05", icon: FiCpu },
];

const socials = [
  { href: "https://github.com/hkumarchaurasia", icon: FiGithub, label: "GitHub" },
  { href: "https://linkedin.com/in/hkumarchaurasia", icon: FiLinkedin, label: "LinkedIn" },
  { href: "https://twitter.com/hkumarchaurasia", icon: FiTwitter, label: "Twitter" },
];

const TerminalPrompt = () => (
  <span className="mr-3">
    <span className="text-green-400">guest@hkc</span>
    <span className="text-foreground/80">:</span>
    <span className="text-blue-400">~</span>
    <span className="text-foreground/80">$</span>
  </span>
);

export function HeroSection() {
  const [text, setText] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#hero");
  const fullText = 'git commit -m "Refactor portfolio"';

  // Typing effect
  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < fullText.length) {
        setText((prev) => prev + fullText.charAt(i));
        i++;
      } else {
        clearInterval(typingInterval);
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, []);

  // Scroll detection for navbar + active section
  useEffect(() => {
    const handleScroll = () => {
      // Determine which section is currently in view
      const sectionIds = navLinks.map((l) => l.href.replace("#", ""));
      for (const id of [...sectionIds].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(`#${id}`);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  return (
    <section id="hero" className="min-h-screen flex flex-col relative pt-10">
      {/* ═══ Vertical Sidebar Nav ═══ */}
      <motion.aside
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="hidden md:flex flex-col items-center fixed left-6 top-1/2 -translate-y-1/2 z-50 gap-1"
        style={{
          background: "rgba(5,10,20,0.85)",
          border: "1px solid rgba(100,255,218,0.12)",
          padding: "10px 8px",
        }}
      >
        {/* Nav links */}
        {navLinks.map((link) => {
          const isActive = activeSection === link.href;
          const Icon = link.icon;
          return (
            <div key={link.href} className="relative group">
              <Link
                href={link.href}
                aria-label={link.label}
                className={`flex items-center justify-center w-10 h-10 transition-all duration-200 ${isActive
                  ? "text-primary bg-primary/10"
                  : "text-muted-foreground hover:text-primary hover:bg-white/5"
                  }`}
              >
                <Icon size={16} strokeWidth={1.75} />
                {/* Active indicator */}
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-5 bg-primary shadow-[0_0_8px_rgba(100,255,218,0.7)]" />
                )}
              </Link>
              {/* Tooltip */}
              <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150 whitespace-nowrap">
                <span className="font-mono text-xs text-foreground bg-[rgba(5,10,20,0.95)] border border-primary/20 px-3 py-1.5 block">
                  {link.label}
                </span>
              </div>
            </div>
          );
        })}

        {/* Divider */}
        <div className="w-5 h-px bg-primary/20 my-2" />

        {/* Social icons */}
        {socials.map((s) => (
          <div key={s.label} className="relative group">
            <Link
              href={s.href}
              target="_blank"
              aria-label={s.label}
              className="flex items-center justify-center w-10 h-10 text-muted-foreground hover:text-primary hover:bg-white/5 transition-all duration-200"
            >
              <s.icon size={15} />
            </Link>
            <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150 whitespace-nowrap">
              <span className="font-mono text-xs text-foreground bg-[rgba(5,10,20,0.95)] border border-primary/20 px-3 py-1.5 block">
                {s.label}
              </span>
            </div>
          </div>
        ))}

        {/* Divider */}
        <div className="w-5 h-px bg-primary/20 my-2" />

        {/* Resume */}
        <div className="relative group">
          <Link
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Resume"
            className="flex items-center justify-center w-10 h-10 text-primary border border-primary/40 hover:bg-primary/10 transition-all duration-200 font-mono text-[10px] tracking-wider"
          >
            CV
          </Link>
          <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150 whitespace-nowrap">
            <span className="font-mono text-xs text-foreground bg-[rgba(5,10,20,0.95)] border border-primary/20 px-3 py-1.5 block">
              Resume
            </span>
          </div>
        </div>
      </motion.aside>

      {/* ═══ Mobile Top Bar ═══ */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="md:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 h-14"
        style={{
          background: "rgba(5,10,20,0.95)",
          borderBottom: "1px solid rgba(100,255,218,0.08)",
        }}
      >
        <span className="font-mono text-xs text-primary/60 tracking-[0.3em] uppercase">hkc</span>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-muted-foreground hover:text-primary transition-colors"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </motion.div>

      {/* ═══ Mobile Menu ═══ */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60"
              onClick={closeMobile}
            />
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="fixed top-14 left-0 right-0 z-50"
              style={{
                background: "rgba(5,10,20,0.98)",
                borderBottom: "1px solid rgba(100,255,218,0.1)",
              }}
            >
              {navLinks.map((link, i) => {
                const isActive = activeSection === link.href;
                const Icon = link.icon;
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <Link
                      href={link.href}
                      onClick={closeMobile}
                      className={`flex items-center gap-4 px-6 py-4 font-mono text-xs tracking-widest uppercase border-b border-white/[0.04] transition-colors ${isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                        }`}
                    >
                      <Icon size={14} strokeWidth={1.75} />
                      {link.label}
                      {isActive && <span className="ml-auto w-1 h-1 bg-primary" />}
                    </Link>
                  </motion.div>
                );
              })}
              <div className="px-6 py-4">
                <Link
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMobile}
                  className="glow-button w-full block text-center py-2 text-xs font-mono text-primary tracking-widest"
                >
                  [ Resume ]
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ═══ Right Email Sidebar ═══ */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="hidden md:flex flex-col items-center fixed right-10 bottom-0 z-40 space-y-6"
      >
        <Link
          href="mailto:hkumarchaurasia@gmail.com"
          className="text-muted-foreground hover:text-primary hover:-translate-y-1 transition-all duration-300 font-mono text-sm [writing-mode:vertical-rl] tracking-widest"
        >
          hkumarchaurasia@gmail.com
        </Link>
        <div className="w-[1px] h-24 bg-gradient-to-b from-muted-foreground/60 to-transparent" />
      </motion.div>

      {/* ═══ Main Content ═══ */}
      <div className="w-full relative z-[2] flex flex-col items-center justify-center -mt-10 md:-mt-20">
        <ContainerScroll
          titleComponent={
            <div className="flex flex-col items-center justify-center mb-6 md:mb-12 text-center">
              <h1 className="text-5xl md:text-[6.5rem] font-extrabold text-foreground font-[var(--font-heading)] tracking-tighter leading-[0.9] uppercase overflow-hidden">
                <motion.span
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1], delay: 0.2 }}
                  className="inline-block"
                >
                  Harsh Kumar
                </motion.span>
                <br className="md:hidden" />
                <motion.span
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1], delay: 0.3 }}
                  className="text-muted-foreground/50 inline-block md:ml-4"
                >
                  Chaurasia
                </motion.span>
              </h1>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
                className="flex items-center gap-4 mt-8"
              >
                <div className="hidden md:block h-px w-8 md:w-16 bg-primary/40"></div>
                <p className="text-primary font-mono text-[10px] md:text-xs uppercase tracking-[0.3em] max-w-[280px] md:max-w-none">
                  Software Developer & AI/ML Enthusiast
                </p>
                <div className="hidden md:block h-px w-8 md:w-16 bg-primary/40"></div>
              </motion.div>
            </div>
          }
        >
          <div className="w-full h-full bg-black flex flex-col text-left font-mono overflow-hidden rounded-xl border border-[#333] shadow-2xl">
            {/* Terminal Header */}
            <div className="flex items-center px-4 py-3 bg-[#1a1a1a] border-b border-[#333] w-full relative z-10">
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500 shadow-inner shadow-black/20" />
                <div className="w-3 h-3 rounded-full bg-yellow-500 shadow-inner shadow-black/20" />
                <div className="w-3 h-3 rounded-full bg-green-500 shadow-inner shadow-black/20" />
              </div>
              <div className="mx-auto text-xs text-muted-foreground/50 tracking-wider font-sans absolute left-1/2 -translate-x-1/2">
                guest@hkc: ~
              </div>
            </div>

            {/* Terminal Body */}
            <div className="p-6 md:p-10 flex-1 flex flex-col justify-start overflow-y-auto bg-black text-sm md:text-base font-mono leading-relaxed">

              {/* ASCII Art */}
              <motion.pre
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="text-cyan-400 mb-6 text-xs md:text-sm leading-[1.2]"
                style={{ textShadow: "0 0 10px rgba(34,211,238,0.3)" }}
              >
                {`██╗  ██╗██╗  ██╗ ██████╗
██║  ██║██║ ██╔╝██╔════╝
███████║█████╔╝ ██║     
██╔══██║██╔═██╗ ██║     
██║  ██║██║  ██╗╚██████╗
╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝`}
              </motion.pre>

              {/* whoami */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                className="mb-5"
              >
                <TerminalPrompt />
                <span className="text-yellow-200">whoami</span>
                <br />
                <span className="text-foreground/80 mt-2 block">Harsh Kumar Chaurasia</span>
              </motion.div>

              {/* cat intro.txt */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.4 }}
                className="mb-6"
              >
                <TerminalPrompt />
                <span className="text-yellow-200">cat</span> <span className="text-white">intro.txt</span>
                <br />
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  className="text-foreground/90 mt-3 block text-sm md:text-base max-w-2xl leading-relaxed"
                >
                  <p className="mb-3">
                    I&apos;m a Software Developer and AI/ML Enthusiast who builds fast, scalable, and intelligent applications.
                  </p>
                  <p className="mb-2">
                    <span className="text-cyan-400 font-bold mr-2">›</span>
                    <span className="text-white">Core Skills:</span> Python, TypeScript, React, Next.js, Machine Learning
                  </p>
                  <p className="mb-2">
                    <span className="text-green-400 font-bold mr-2">›</span>
                    <span className="text-white">Status:</span> Open to new opportunities and exciting projects.
                  </p>
                </motion.div>
              </motion.div>

              {/* Typing line */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.0, duration: 0.4 }}
                className="flex items-center"
              >
                <TerminalPrompt />
                <span className="text-white">
                  {text.split(' ')[0] && <span className="text-yellow-200">{text.split(' ')[0]} </span>}
                  {text.includes(' ') && <span className="text-foreground/80">{text.substring(text.indexOf(' ') + 1)}</span>}
                </span>
                <span className="inline-block w-2.5 h-4 bg-foreground/60 ml-1 animate-pulse" />
              </motion.div>
            </div>
          </div>
        </ContainerScroll>
      </div>
    </section>
  );
}
