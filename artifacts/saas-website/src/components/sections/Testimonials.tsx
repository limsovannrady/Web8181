import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: "Flowline completely transformed how our engineering team operates. We spend 50% less time in planning meetings and ship significantly more.",
    author: "Sarah Chen",
    role: "VP Engineering, Acme Corp",
    avatar: "SC"
  },
  {
    quote: "The analytics are mind-blowing. For the first time, I can actually see where our bottlenecks are without having to manually compile data from Jira.",
    author: "Marcus Rivera",
    role: "CTO, Globex",
    avatar: "MR"
  },
  {
    quote: "It's the only project management tool that developers actually enjoy using. It's fast, keyboard-first, and gets out of the way.",
    author: "Jessica Wong",
    role: "Lead Developer, Soylent",
    avatar: "JW"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 bg-card" id="testimonials">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center mb-16">
          Loved by top engineering teams
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-background rounded-2xl border border-border p-8 shadow-sm relative"
            >
              <div className="text-primary text-4xl font-serif absolute top-6 left-6 opacity-20">"</div>
              <p className="text-lg mb-8 relative z-10 leading-relaxed font-medium">
                {t.quote}
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold text-foreground">{t.author}</div>
                  <div className="text-sm text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
