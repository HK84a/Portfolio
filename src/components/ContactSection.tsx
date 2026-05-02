"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import MountainVistaParallax from "./ui/mountain-vista-bg";
import { FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";

export function ContactSection() {
  return (
    <>
      <section
        id="contact"
        className="pt-24 pb-0 px-6 md:px-24 max-w-3xl mx-auto min-h-[50vh] flex flex-col justify-center text-center relative z-[2]"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        >
          <p className="text-primary font-mono text-sm mb-4 tracking-wider">
            03. What&apos;s Next?
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-mono tracking-tight">
            <span className="text-primary font-mono text-3xl mr-2">
              &gt;
            </span>
            <span 
              className="text-4xl md:text-5xl lg:text-6xl font-bold font-mono tracking-tight text-foreground uppercase" 
            >
              Get In Touch
            </span>
          </h2>

          <p className="text-muted-foreground text-lg mb-12 leading-relaxed max-w-xl mx-auto">
            I&apos;m always open to discussing new projects, creative ideas, or
            opportunities to be part of an ambitious vision. Whether you have a
            question or just want to say hi, I&apos;ll try my best to get back to
            you!
          </p>

          {/* Decorative brackets */}
          <div className="relative inline-block">
            <span className="absolute -left-8 top-1/2 -translate-y-1/2 text-primary/20 text-3xl font-mono select-none">
              {"{ "}
            </span>
            <Link
              href="mailto:hkumarchaurasia@gmail.com"
              className="glow-button inline-block px-10 py-4 rounded font-mono text-primary text-base relative z-20 tracking-wider"
            >
              Say Hello
            </Link>
            <span className="absolute -right-8 top-1/2 -translate-y-1/2 text-primary/20 text-3xl font-mono select-none">
              {" }"}
            </span>
          </div>
        </motion.div>
      </section>

      <MountainVistaParallax>
          <div className="flex flex-col items-center gap-4">
            {/* Social row in footer */}
            <div className="flex items-center gap-6 mb-2">
              <Link
                href="https://github.com/hkumarchaurasia"
                target="_blank"
                className="text-muted-foreground/60 hover:text-primary transition-colors duration-300"
                aria-label="GitHub"
              >
                <FiGithub className="w-4 h-4" />
              </Link>
              <Link
                href="https://linkedin.com/in/hkumarchaurasia"
                target="_blank"
                className="text-muted-foreground/60 hover:text-primary transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <FiLinkedin className="w-4 h-4" />
              </Link>
              <Link
                href="https://twitter.com/hkumarchaurasia"
                target="_blank"
                className="text-muted-foreground/60 hover:text-primary transition-colors duration-300"
                aria-label="Twitter"
              >
                <FiTwitter className="w-4 h-4" />
              </Link>
            </div>

            <p className="font-mono text-xs text-muted-foreground/50 hover:text-primary/70 transition-colors cursor-pointer relative z-50 tracking-wider">
              Designed &amp; Built by Harsh Kumar Chaurasia
            </p>
          </div>
        </MountainVistaParallax>
    </>
  );
}
