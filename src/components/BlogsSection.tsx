"use client";

import { motion, Variants } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const blogs = [
  {
    title: "Mastering React Server Components",
    description:
      "A deep dive into how React Server Components change the way we build Next.js applications, covering data fetching, performance, and best practices.",
    date: "Oct 12, 2023",
    readTime: "8 min read",
    tags: ["React", "Next.js", "Performance"],
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop",
    link: "https://medium.com",
  },
  {
    title: "Building Scalable Architectures",
    description:
      "Exploring system design principles for building scalable backend architectures using microservices, message queues, and caching strategies.",
    date: "Aug 05, 2023",
    readTime: "12 min read",
    tags: ["Architecture", "Backend", "System Design"],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
    link: "https://dev.to",
  },
  {
    title: "The Power of TypeScript Utility Types",
    description:
      "How to leverage advanced TypeScript utility types to write safer, cleaner, and more maintainable code in large codebases.",
    date: "Jun 22, 2023",
    readTime: "6 min read",
    tags: ["TypeScript", "Web Dev", "Code Quality"],
    image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=1000&auto=format&fit=crop",
    link: "https://hashnode.com",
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

export function BlogsSection() {
  return (
    <section
      id="blogs"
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
            thoughts & writing
          </span>
        </motion.h1>
      </motion.div>

      {/* Blog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
        {blogs.map((blog, index) => (
          <motion.div
            key={blog.title}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeInUp}
            custom={index}
            className="flex h-full"
          >
            <div className="glass-card flex flex-col w-full overflow-hidden group hover:border-primary/50 transition-colors duration-300">
              {/* Image Container */}
              <div className="w-full h-48 overflow-hidden relative border-b border-primary/20">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-sm border border-primary/30 px-3 py-1 rounded text-xs font-mono text-primary">
                  {blog.readTime}
                </div>
              </div>

              {/* Content Container */}
              <div className="p-6 flex flex-col flex-grow">
                <p className="text-muted-foreground font-mono text-xs mb-3">
                  {blog.date}
                </p>
                
                <h3 className="text-xl font-bold text-foreground mb-4 hover:text-primary transition-colors duration-300 font-[var(--font-heading)] line-clamp-2">
                  <a href={blog.link} target="_blank" rel="noreferrer">
                    {blog.title}
                  </a>
                </h3>

                <p className="text-muted-foreground text-sm leading-relaxed mb-6 font-mono flex-grow line-clamp-3">
                  {blog.description}
                </p>

                <div className="flex flex-col gap-4 mt-auto">
                  <ul className="flex flex-wrap font-mono text-xs gap-2">
                    {blog.tags.map((tag) => (
                      <li key={tag} className="text-primary/70">
                        #{tag}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={blog.link}
                    target="_blank"
                    className="flex items-center text-primary font-mono text-sm transition-all w-fit mt-2 hover:translate-x-1"
                  >
                    Read Article <ExternalLink size={14} className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
