import { motion } from 'framer-motion';

export default function SocialProof() {
  const companies = [
    { name: "Acme Corp", font: "font-serif" },
    { name: "Globex", font: "font-mono" },
    { name: "Soylent", font: "font-sans font-bold italic" },
    { name: "Initech", font: "font-sans font-black uppercase tracking-widest" },
    { name: "Massive Dynamic", font: "font-serif italic" },
    { name: "Umbrella", font: "font-mono font-bold" }
  ];

  return (
    <section className="py-12 border-y border-border/50 bg-card/30">
      <div className="container mx-auto px-6">
        <p className="text-center text-sm font-medium text-muted-foreground mb-8">
          TRUSTED BY INNOVATIVE TEAMS WORLDWIDE
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          {companies.map((company, i) => (
            <motion.div
              key={company.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`text-xl md:text-2xl text-foreground/70 ${company.font}`}
            >
              {company.name}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
