"use client";

import { motion, Variants } from "framer-motion";
import {
  SiTypescript,
  SiJavascript,
  SiNextdotjs,
  SiMongodb,
  SiPostgresql,
  SiDjango,
  SiReact,
  SiNodedotjs,
  SiPython
} from "react-icons/si";
import Image from "next/image";

const technologies = [
  { name: "JavaScript (ES6+)", icon: SiJavascript },
  { name: "TypeScript", icon: SiTypescript },
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Python", icon: SiPython },
  { name: "Django", icon: SiDjango },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "MongoDB", icon: SiMongodb },
];

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 25 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0.4, 0, 0.2, 1] },
  }),
};

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 px-6 md:px-24 max-w-5xl mx-auto min-h-screen flex items-center relative z-[2]"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="w-full"
      >
        {/* Section Heading */}
        <motion.div
          variants={fadeInUp}
          custom={0}
          className="flex items-center mb-12 space-x-4"
        >
          <h2 
            className="text-3xl md:text-4xl font-bold text-foreground whitespace-nowrap font-mono"
          >
            <span className="text-primary font-normal text-2xl md:text-3xl mr-2">
              &gt;
            </span>
            whoami
          </h2>
          <div className="h-[1px] bg-gradient-to-r from-border to-transparent w-full max-w-xs md:max-w-md" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-12">
          {/* Left Column — Text */}
          <div className="md:col-span-3 space-y-6">
            <motion.p
              variants={fadeInUp}
              custom={1}
              className="text-muted-foreground text-lg leading-relaxed"
            >
              Hello! My name is Harsh and I enjoy creating things that live on the
              internet. My interest in programming started back when I decided to
              build a custom machine learning model — turns out hacking together a custom solution
              taught me a lot about Python, Data & Algorithms!
            </motion.p>
            <motion.p
              variants={fadeInUp}
              custom={2}
              className="text-muted-foreground text-lg leading-relaxed"
            >
              Currently, I&apos;m honing my skills as a Software Developer and AI/ML Enthusiast. My main
              focus these days is building scalable digital products and intelligent systems that solve real-world problems.
            </motion.p>
            <motion.p
              variants={fadeInUp}
              custom={3}
              className="text-muted-foreground text-lg leading-relaxed"
            >
              Here are a few technologies I&apos;ve been working with recently:
            </motion.p>

            {/* Skill Pills */}
            <motion.div
              variants={fadeInUp}
              custom={4}
              className="flex flex-wrap gap-3 mt-4"
            >
              {technologies.map((tech, i) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.06, duration: 0.3 }}
                  className="skill-pill flex items-center gap-2 font-mono"
                >
                  <tech.icon className="w-3.5 h-3.5 opacity-70" />
                  <span>{tech.name}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Column — Profile Image */}
          <motion.div
            variants={fadeInUp}
            custom={3}
            className="md:col-span-2 relative group w-64 h-64 mx-auto md:mx-0 mt-8 md:mt-0"
          >
            {/* Animated border offset - Brutalist hard shadow style */}
            <div className="absolute inset-0 border-2 border-primary translate-x-3 translate-y-3 transition-all duration-300 group-hover:translate-x-1 group-hover:translate-y-1 z-0" />

            {/* Teal overlay */}
            <div className="absolute inset-0 bg-primary/20 mix-blend-multiply hover:bg-transparent transition-all duration-300 z-10" />

            {/* Image */}
            <Image
              src="https://images.unsplash.com/photo-1549692520-acc6669e2f0c?q=80&w=600&auto=format&fit=crop"
              alt="Harsh Kumar Chaurasia"
              fill
              sizes="(max-width: 768px) 256px, 256px"
              className="object-cover grayscale hover:grayscale-0 transition-all duration-300 z-0 relative"
            />

            {/* Removed floating glow */}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
