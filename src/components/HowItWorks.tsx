import { MessageSquare, ScanSearch, Lightbulb } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: MessageSquare,
    title: 'Describe your challenge',
    description: 'Tell ScalingWolf what\'s not working — sales drop, cashflow confusion, people problems, anything.',
    color: 'blue'
  },
  {
    number: '02',
    icon: ScanSearch,
    title: 'AI decodes your data patterns',
    description: 'It reads your performance like a strategist, detecting friction in conversion, cost, workflow, or mindset alignment.',
    color: 'cyan'
  },
  {
    number: '03',
    icon: Lightbulb,
    title: 'Get your personalized Growth Diagnosis',
    description: 'ScalingWolf explains what\'s holding you back, what\'s working for you, and where your next focus should be — all in clear, actionable terms.',
    color: 'teal'
  }
];

export default function HowItWorks() {
  return (
    <section className="relative py-24 sm:py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 sm:space-y-6 mb-16 sm:mb-20">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white">
            How It
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent"> Works</span>
          </h2>
          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto">
            Most founders don't fail because they lack effort — they fail because they lack visibility.
          </p>
        </div>

        <div className="space-y-12">
          {steps.map((step, index) => (
            <div
              key={index}
              className="group relative animate-fade-in-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="flex items-start gap-6 sm:gap-8 md:gap-12">
                <div className="hidden md:flex flex-col items-center flex-shrink-0">
                  <div className={`flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-${step.color}-500 to-${step.color}-600 shadow-lg group-hover:shadow-${step.color}-500/50 transition-all duration-300 group-hover:scale-110`}>
                    <step.icon className="w-10 h-10 text-white" />
                  </div>
                  {index < steps.length - 1 && (
                    <div className="w-0.5 h-24 sm:h-32 bg-gradient-to-b from-slate-600 to-transparent mt-6" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="relative bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 sm:p-8 hover:border-slate-600/50 transition-all duration-300 group-hover:translate-x-2">
                    <div className="absolute -left-4 top-8 text-4xl sm:text-6xl font-bold text-slate-800/50">
                      {step.number}
                    </div>

                    <div className="relative">
                      <div className="flex items-center gap-4 mb-4 md:hidden">
                        <div className={`flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-${step.color}-500 to-${step.color}-600 flex-shrink-0`}>
                          <step.icon className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xl sm:text-2xl font-bold text-slate-700">{step.number}</span>
                      </div>

                      <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2 sm:mb-4">
                        {step.title}
                      </h3>

                      <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 sm:mt-20 text-center">
          <div className="inline-block bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl px-6 sm:px-8 py-4 sm:py-6">
            <p className="text-base sm:text-lg text-slate-300">
              <span className="font-semibold text-white">Result:</span> You stop guessing. You start scaling.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
