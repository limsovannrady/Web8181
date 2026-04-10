import { motion } from 'framer-motion';

export default function Workflow() {
  const steps = [
    {
      number: "01",
      title: "Connect your repos",
      description: "Link GitHub or GitLab in one click. Flowline automatically creates tasks from your issues and PRs."
    },
    {
      number: "02",
      title: "Define your cycles",
      description: "Set up 1, 2, or 4-week cycles. Work is automatically rolled over or prioritized based on velocity."
    },
    {
      number: "03",
      title: "Watch the insights flow",
      description: "Get real-time dashboards on team health, delivery metrics, and potential bottlenecks before they happen."
    }
  ];

  return (
    <section className="py-24 px-6 bg-background border-y border-border/50" id="workflow">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
              A workflow designed for momentum
            </h2>
            <p className="text-lg text-muted-foreground mb-10">
              Flowline operates on a simple principle: software should get out of your way. We automate the busywork so you can focus on building.
            </p>

            <div className="space-y-8">
              {steps.map((step, i) => (
                <div key={i} className="flex gap-6">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 rounded-full border border-primary/30 bg-primary/5 text-primary flex items-center justify-center font-mono font-bold text-sm">
                      {step.number}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative h-[500px] rounded-2xl bg-card border border-border shadow-xl overflow-hidden p-8 flex flex-col justify-center"
          >
            {/* Abstract visual representation of workflow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent"></div>
            
            <div className="space-y-6 relative z-10">
              {[1, 2, 3].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 + (i * 0.1) }}
                  className="bg-background rounded-lg border border-border p-4 shadow-sm flex items-center gap-4"
                >
                  <div className="w-3 h-3 rounded-full bg-primary"></div>
                  <div className="flex-1">
                    <div className="h-4 w-1/3 bg-muted rounded mb-2"></div>
                    <div className="h-3 w-1/4 bg-muted/50 rounded"></div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-muted"></div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
