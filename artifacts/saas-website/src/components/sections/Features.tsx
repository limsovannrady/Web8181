import { motion } from 'framer-motion';
import { Zap, Shield, LineChart, Target, Layers, Workflow } from 'lucide-react';

const features = [
  {
    title: "Lightning Fast",
    description: "Built on a high-performance architecture that loads instantly and responds to every interaction without delay.",
    icon: Zap,
  },
  {
    title: "Enterprise Grade",
    description: "Bank-level security, SSO, audit logs, and granular role-based access control for your entire organization.",
    icon: Shield,
  },
  {
    title: "Advanced Analytics",
    description: "Deep insights into team velocity, bottleneck identification, and automated reporting that actually makes sense.",
    icon: LineChart,
  },
  {
    title: "Laser Focused",
    description: "No clutter, no unnecessary features. Just the essential tools your team needs to ship product efficiently.",
    icon: Target,
  },
  {
    title: "Seamless Integration",
    description: "Connects with GitHub, Slack, Figma, and all the other tools in your stack with zero configuration.",
    icon: Layers,
  },
  {
    title: "Custom Workflows",
    description: "Adapt Flowline to your team's specific process rather than forcing your team to adapt to the tool.",
    icon: Workflow,
  }
];

export default function Features() {
  return (
    <section className="py-24 px-6 bg-card" id="features">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-foreground">
            Everything you need. Nothing you don't.
          </h2>
          <p className="text-lg text-muted-foreground">
            We stripped away the complexity of traditional project management to build a tool that feels invisible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
