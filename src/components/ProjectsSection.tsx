"use client";

import { motion, Variants } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import Link from "next/link";
import Image from "next/image";

const projects = [
  {
    title: "CivicResolve",
    description:
      "A platform for civic issues resolution. Empowering citizens to report and track local infrastructure and social issues while facilitating transparent communication with municipal authorities.",
    tech: ["Next.js", "TypeScript", "Node.js", "MongoDB"],
    github: "https://github.com",
    external: "https://www.harshkumarchaurasia.xyz/",
  },
  {
    title: "Incogni-chat",
    description:
      "Contributed to the development of a secure and anonymous real-time chat application. My focus was on enhancing user privacy features and ensuring data protection.",
    tech: ["React", "Node.js", "Socket.io", "MongoDB"],
    github: "https://github.com",
    external: "https://www.harshkumarchaurasia.xyz/",
  },
  {
    title: "Satya",
    description:
      "A collaborative project aimed at combating misinformation. Contributed to building a platform that verifies and presents factual information using modern web technologies and AI integration.",
    tech: ["Python", "Django", "React", "PostgreSQL"],
    github: "https://github.com",
    external: "https://www.harshkumarchaurasia.xyz/",
  },
];

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.98 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: i * 0.15, duration: 0.8, ease: [0.25, 1, 0.5, 1] },
  }),
};

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="py-24 px-6 md:px-24 max-w-6xl mx-auto min-h-screen flex flex-col justify-center relative z-[2]"
    >
      {/* Section Header */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="flex flex-col mb-16 relative"
      >
        <motion.h1
          variants={fadeInUp}
          custom={0}
          className="text-4xl font-semibold text-foreground font-[var(--font-heading)]"
        >
          <span className="text-primary font-mono text-xl mr-2 md:text-3xl">
            &gt;
          </span>
          <span className="font-mono text-3xl md:text-5xl uppercase tracking-tighter">
            things i&apos;ve built
          </span>
        </motion.h1>
      </motion.div>

      {/* Project Cards */}
      <div className="flex flex-col space-y-28 relative">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeInUp}
            custom={index}
            className={`relative flex flex-col md:flex-row items-center gap-8 ${
              index % 2 === 1 ? "md:flex-row-reverse" : ""
            }`}
          >
            {/* Large faded project number */}
            <div
              className={`absolute top-[-40px] ${
                index % 2 === 1 ? "right-0" : "left-0"
              } text-[8rem] md:text-[12rem] font-bold font-mono text-primary/[0.04] leading-none pointer-events-none select-none z-0`}
            >
              0{index + 1}
            </div>

            {/* Project Image */}
            <div className="w-full md:w-7/12 relative group">
              <a
                href={project.external}
                target="_blank"
                rel="noreferrer"
                className="block relative z-10 project-image-wrapper overflow-hidden rounded-none border border-primary/20 aspect-video md:h-80 w-full"
              >
                <Image
                  src={`https://images.unsplash.com/photo-${
                    index === 0
                      ? "1498050108023-c5249f4df085"
                      : index === 1
                      ? "1517694712202-14dd9538aa97"
                      : "1555066931-4365d14bab8c"
                  }?q=80&w=1000&auto=format&fit=crop`}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                />
              </a>
            </div>

            {/* Project Info */}
            <div
              className={`w-full md:w-5/12 flex flex-col justify-center relative z-20 ${
                index % 2 === 1
                  ? "md:items-start text-left"
                  : "md:items-end text-right"
              }`}
            >
              <p className="text-primary font-mono text-sm mb-2 tracking-wider">
                Featured Project
              </p>
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6 hover:text-primary transition-colors duration-300 font-[var(--font-heading)]">
                <a href={project.external} target="_blank" rel="noreferrer">
                  {project.title}
                </a>
              </h3>

              <div className="glass-card p-6 rounded-none text-muted-foreground text-sm leading-relaxed mb-6 font-mono">
                <p>{project.description}</p>
              </div>

              <ul
                className={`flex flex-wrap font-mono text-xs mb-6 gap-2 ${
                  index % 2 === 1 ? "justify-start" : "justify-end"
                }`}
              >
                {project.tech.map((tech) => (
                  <li
                    key={tech}
                    className="skill-pill !text-xs !px-3 !py-1"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="flex items-center space-x-4 text-foreground">
                <Link
                  href={project.github}
                  target="_blank"
                  className="hover:text-primary hover:-translate-y-1 transition-all duration-300"
                >
                  <FiGithub size={20} />
                </Link>
                <Link
                  href={project.external}
                  target="_blank"
                  className="hover:text-primary hover:-translate-y-1 transition-all duration-300"
                >
                  <ExternalLink size={20} />
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
