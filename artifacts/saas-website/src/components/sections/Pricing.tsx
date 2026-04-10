import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

const plans = [
  {
    name: "Starter",
    price: "Free",
    description: "Perfect for small teams getting started.",
    features: [
      "Up to 5 users",
      "Basic task management",
      "GitHub integration",
      "7-day data retention"
    ],
    cta: "Get Started",
    popular: false
  },
  {
    name: "Pro",
    price: "$12",
    period: "/user/mo",
    description: "For growing teams that need more power.",
    features: [
      "Unlimited users",
      "Advanced analytics",
      "Custom workflows",
      "Unlimited data retention",
      "Priority support"
    ],
    cta: "Start Free Trial",
    popular: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large organizations with strict requirements.",
    features: [
      "SAML SSO",
      "Advanced roles & permissions",
      "Audit logs",
      "Dedicated success manager",
      "On-premise deployment option"
    ],
    cta: "Contact Sales",
    popular: false
  }
];

export default function Pricing() {
  return (
    <section className="py-24 px-6 bg-background" id="pricing">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-lg text-muted-foreground">
            No hidden fees. Cancel anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`rounded-2xl border ${plan.popular ? 'border-primary shadow-xl shadow-primary/10 relative' : 'border-border bg-card shadow-sm'} p-8 flex flex-col`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
              <p className="text-sm text-muted-foreground mb-6">{plan.description}</p>
              
              <div className="mb-6 flex items-baseline gap-1">
                <span className="text-4xl font-black">{plan.price}</span>
                {plan.period && <span className="text-muted-foreground font-medium">{plan.period}</span>}
              </div>
              
              <Button 
                variant={plan.popular ? "default" : "outline"} 
                className={`w-full mb-8 h-12 ${plan.popular ? 'bg-primary text-primary-foreground hover:bg-primary/90' : ''}`}
                data-testid={`pricing-cta-${plan.name.toLowerCase()}`}
              >
                {plan.cta}
              </Button>
              
              <div className="space-y-4 mt-auto">
                {plan.features.map((feature, j) => (
                  <div key={j} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
