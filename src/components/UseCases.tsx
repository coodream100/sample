import { Users, TrendingUp, Settings, DollarSign } from 'lucide-react';

const useCases = [
  {
    icon: Users,
    role: 'For Founders',
    description: 'Find profit leaks, cashflow traps, and missed growth signals.',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    icon: TrendingUp,
    role: 'For Sales Leaders',
    description: 'Understand why conversions dip — and which reps or leads are causing it.',
    gradient: 'from-cyan-500 to-teal-500'
  },
  {
    icon: Settings,
    role: 'For Operations Heads',
    description: 'See team load vs. throughput instantly.',
    gradient: 'from-teal-500 to-emerald-500'
  },
  {
    icon: DollarSign,
    role: 'For Finance Teams',
    description: 'Predict bottlenecks and spending inefficiencies before they spiral.',
    gradient: 'from-emerald-500 to-cyan-500'
  }
];

export default function UseCases() {
  return (
    <section className="relative py-24 sm:py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 sm:space-y-6 mb-16 sm:mb-20">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white">
            Built For
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent"> Every Role</span>
          </h2>
          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto">
            ScalingWolf.ai was built for entrepreneurs who don't want fluff, just focus.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-16 sm:mb-20">
          {useCases.map((useCase, index) => (
            <div
              key={index}
              className="group relative animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r opacity-0 group-hover:opacity-100 rounded-2xl blur transition-opacity duration-500" />

              <div className="relative h-full bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 sm:p-8 hover:border-slate-600/50 transition-all duration-300 hover:translate-y-[-4px]">
                <div className={`inline-flex p-4 bg-gradient-to-br ${useCase.gradient} rounded-xl mb-4 sm:mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                  <useCase.icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3">
                  {useCase.role}
                </h3>

                <p className="text-slate-400 text-sm sm:text-lg leading-relaxed">
                  {useCase.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-cyan-500/10 to-blue-500/10 blur-3xl" />

          <div className="relative bg-slate-900/70 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 sm:p-12 md:p-16 text-center overflow-hidden hover:border-slate-600/50 transition-all">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl" />

            <div className="relative z-10">
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
                No Guesswork.
                <br />
                No Complexity.
                <br />
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Just Clarity.
                </span>
              </h3>

              <p className="text-lg sm:text-xl text-slate-400 mb-8 sm:mb-10 leading-relaxed max-w-2xl mx-auto">
                ScalingWolf.ai brings your entire business into one conversation — where insight feels instant and direction feels obvious.
              </p>

              <button className="px-8 sm:px-10 py-4 sm:py-5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105 active:scale-95 text-sm sm:text-base">
                Start Your Diagnosis
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 sm:mt-20 text-center">
          <div className="inline-block bg-slate-900/50 backdrop-blur-sm border border-blue-500/20 rounded-2xl px-6 sm:px-8 py-4 sm:py-6">
            <p className="text-slate-400 text-sm sm:text-lg">
              <span className="font-semibold text-blue-400">Our Mission:</span> To give every founder the strategic intelligence of a 7-figure CEO — powered by AI.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
