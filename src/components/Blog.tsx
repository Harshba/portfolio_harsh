import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight, Calendar } from "lucide-react";
import { blogPosts } from "../lib/data";

export default function Blog() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: number) => {
    scrollerRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  return (
    <section id="blog" className="relative py-28 bg-[#0a0a12] overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-end justify-between gap-6 mb-12"
        >
          <div>
            <span className="text-pink-400 font-medium tracking-widest text-sm uppercase">Blog</span>
            <h2 className="font-[Sora] text-3xl sm:text-4xl font-bold text-white mt-3">Latest News & Posts</h2>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => scroll(-1)}
              className="w-11 h-11 rounded-full border border-white/15 text-white flex items-center justify-center hover:bg-white/10 transition-colors"
              aria-label="Scroll left"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scroll(1)}
              className="w-11 h-11 rounded-full border border-white/15 text-white flex items-center justify-center hover:bg-white/10 transition-colors"
              aria-label="Scroll right"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>

        <div ref={scrollerRef} className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-none">
          {blogPosts.map((post) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="snap-start shrink-0 w-[300px] rounded-2xl overflow-hidden border border-white/10 bg-white/[0.03] hover:border-pink-400/30 transition-colors group"
            >
              <div className="h-44 overflow-hidden">
                <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <span className="flex items-center gap-2 text-white/40 text-xs mb-3">
                  <Calendar size={13} /> {post.date}
                </span>
                <h3 className="text-white font-semibold text-base mb-2 leading-snug">{post.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-4 line-clamp-2">{post.excerpt}</p>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-pink-400">
                  Explore More <ArrowUpRight size={14} />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
