import { Brain, Zap, Target, Map, TrendingUp } from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'AI That Thinks Strategically',
    description: 'Goes beyond numbers to understand behavior and decision flow.',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Zap,
    title: 'No Consultants, No Reports',
    description: 'No calls. No decks. Just clarity — instantly.',
    gradient: 'from-cyan-500 to-teal-500'
  },
  {
    icon: Target,
    title: 'Personalized Growth Diagnosis',
    description: 'Tailored to your metrics, market, and team — not generic "business advice."',
    gradient: 'from-teal-500 to-emerald-500'
  },
  {
    icon: Map,
    title: 'Action Roadmap',
    description: 'Get direction for the next 30–90 days, based on your business readiness score.',
    gradient: 'from-emerald-500 to-cyan-500'
  },
  {
    icon: TrendingUp,
    title: 'Adaptive Intelligence',
    description: 'ScalingWolf learns over time — the more data you feed, the sharper its insights.',
    gradient: 'from-blue-500 to-cyan-500'
  }
];

export default function Features() {
  return (
    <section className="relative py-24 sm:py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 sm:space-y-6 mb-16 sm:mb-20">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white">
            What Makes ScalingWolf
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Different
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-slate-400 max-w-3xl mx-auto">
            Because every business has hidden leaks. We find them before they cost you scale.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r opacity-0 group-hover:opacity-100 rounded-2xl blur transition-opacity duration-500"
                   style={{ backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))` }} />

              <div className="relative h-full bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 sm:p-8 hover:border-slate-600/50 transition-all duration-300 hover:translate-y-[-4px]">
                <div className={`inline-flex p-3 bg-gradient-to-br ${feature.gradient} rounded-xl mb-4 sm:mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-xl font-bold text-white mb-2 sm:mb-3">
                  {feature.title}
                </h3>

                <p className="text-slate-400 leading-relaxed text-sm sm:text-base">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 sm:mt-32 text-center max-w-4xl mx-auto">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 blur-3xl" />
            <div className="relative bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-3xl p-8 sm:p-12 hover:border-slate-600/50 transition-all">
              <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4 sm:mb-6">
                You built the pack.
                <br />
                <span className="text-blue-400">Now lead it smarter.</span>
              </h3>
              <p className="text-lg sm:text-xl text-slate-400 leading-relaxed">
                ScalingWolf.ai isn't another dashboard. It's your silent growth partner — alert, analytical, and always one step ahead. Whether you're a solopreneur or a growing team, it helps you see what's holding you back before it becomes a wall.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
