import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Activity, Users, CheckCircle2, ArrowUpRight, Search, Bell, Settings } from 'lucide-react';

const data = [
  { name: 'Mon', tasks: 40, velocity: 24 },
  { name: 'Tue', tasks: 30, velocity: 13 },
  { name: 'Wed', tasks: 20, velocity: 98 },
  { name: 'Thu', tasks: 27, velocity: 39 },
  { name: 'Fri', tasks: 18, velocity: 48 },
  { name: 'Sat', tasks: 23, velocity: 38 },
  { name: 'Sun', tasks: 34, velocity: 43 },
];

export default function DashboardMockup() {
  return (
    <section className="py-24 px-6 bg-background relative" id="dashboard">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative rounded-2xl md:rounded-3xl border border-border bg-card shadow-2xl overflow-hidden"
        >
          {/* App Header */}
          <div className="h-14 border-b border-border bg-card/50 backdrop-blur-sm flex items-center justify-between px-4">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5 mr-4">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              <div className="h-6 w-64 bg-muted rounded-md flex items-center px-2 text-xs text-muted-foreground">
                <Search className="w-3 h-3 mr-2" />
                Search projects, tasks...
              </div>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground">
              <Bell className="w-4 h-4" />
              <Settings className="w-4 h-4" />
              <div className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold ml-2">
                JD
              </div>
            </div>
          </div>

          {/* App Body */}
          <div className="flex h-[600px] bg-muted/20">
            {/* Sidebar */}
            <div className="w-64 border-r border-border bg-card p-4 hidden md:block">
              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Overview</h4>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 px-2 py-1.5 rounded-md bg-primary/10 text-primary font-medium text-sm">
                      <Activity className="w-4 h-4" /> Dashboard
                    </div>
                    <div className="flex items-center gap-2 px-2 py-1.5 rounded-md text-muted-foreground hover:bg-muted font-medium text-sm">
                      <CheckCircle2 className="w-4 h-4" /> My Tasks
                    </div>
                    <div className="flex items-center gap-2 px-2 py-1.5 rounded-md text-muted-foreground hover:bg-muted font-medium text-sm">
                      <Users className="w-4 h-4" /> Team
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-6 md:p-8 overflow-hidden flex flex-col gap-6">
              <div className="flex justify-between items-end">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">Project Velocity</h2>
                  <p className="text-sm text-muted-foreground mt-1">Your team is moving 12% faster than last week.</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-sm font-medium bg-card border border-border px-3 py-1.5 rounded-md">Last 7 days</div>
                </div>
              </div>

              {/* KPI Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { label: "Active Tasks", value: "142", change: "+12%", trend: "up" },
                  { label: "Completed", value: "864", change: "+4%", trend: "up" },
                  { label: "Blockers", value: "3", change: "-2%", trend: "down" }
                ].map((kpi, i) => (
                  <div key={i} className="bg-card border border-border rounded-xl p-4 shadow-sm">
                    <p className="text-sm font-medium text-muted-foreground">{kpi.label}</p>
                    <div className="flex items-end justify-between mt-2">
                      <h3 className="text-3xl font-bold text-foreground">{kpi.value}</h3>
                      <div className={`flex items-center text-sm font-medium ${kpi.trend === 'up' ? 'text-emerald-500' : 'text-red-500'}`}>
                        {kpi.change} <ArrowUpRight className="w-3 h-3 ml-1" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Chart */}
              <div className="flex-1 bg-card border border-border rounded-xl p-6 shadow-sm min-h-[300px]">
                <h3 className="text-sm font-semibold mb-6">Throughput</h3>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 12}} />
                    <RechartsTooltip 
                      cursor={{fill: 'hsl(var(--muted))'}}
                      contentStyle={{borderRadius: '8px', border: '1px solid hsl(var(--border))', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                    />
                    <Bar dataKey="tasks" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} maxBarSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
