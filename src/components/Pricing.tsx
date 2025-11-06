import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '29',
    description: 'Perfect for solo founders',
    features: [
      '5 analyses per month',
      'Basic growth diagnosis',
      'Email support',
      'Standard response time'
    ],
    highlighted: false
  },
  {
    name: 'Professional',
    price: '99',
    description: 'For growing teams',
    features: [
      'Unlimited analyses',
      'Advanced growth diagnosis',
      'Priority support',
      'Faster response time',
      'Team collaboration',
      'Custom reports',
      'API access'
    ],
    highlighted: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For scale-stage companies',
    features: [
      'Everything in Professional',
      'Dedicated account manager',
      'Custom AI models',
      'White-label option',
      'Advanced integrations',
      'SLA guarantee',
      '24/7 phone support'
    ],
    highlighted: false
  }
];

export default function Pricing() {
  return (
    <section className="relative py-24 sm:py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-6 mb-16 sm:mb-20">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white">
            Simple,
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Transparent Pricing
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto">
            No hidden fees. No long contracts. Cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 sm:gap-8 mb-16">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`group relative animate-fade-in-up ${plan.highlighted ? 'md:scale-105' : ''}`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {plan.highlighted && (
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity animate-gradient-rotate" />
              )}

              <div className={`relative h-full rounded-2xl p-8 transition-all duration-300 ${
                plan.highlighted
                  ? 'bg-slate-900/70 border border-blue-500/40 shadow-2xl shadow-blue-500/20'
                  : 'bg-slate-900/40 border border-slate-700/40 hover:border-slate-600/60'
              }`}>
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-xs font-bold px-4 py-1 rounded-full">
                    Most Popular
                  </div>
                )}

                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-slate-400 text-sm">
                    {plan.description}
                  </p>
                </div>

                <div className="mb-8">
                  <div className="flex items-baseline gap-2">
                    {plan.price !== 'Custom' && (
                      <>
                        <span className="text-5xl font-bold text-white">
                          ${plan.price}
                        </span>
                        <span className="text-slate-400">/month</span>
                      </>
                    )}
                    {plan.price === 'Custom' && (
                      <span className="text-4xl font-bold text-blue-400">
                        Contact us
                      </span>
                    )}
                  </div>
                </div>

                <button className={`w-full py-3 rounded-lg font-semibold transition-all mb-8 ${
                  plan.highlighted
                    ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:shadow-lg hover:shadow-blue-500/40'
                    : 'bg-slate-800/50 text-slate-300 hover:bg-slate-800/70 border border-slate-700/50'
                }`}>
                  {plan.price === 'Custom' ? 'Schedule Call' : 'Get Started'}
                </button>

                <ul className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                      <span className="text-slate-300 text-sm">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-slate-400 text-sm sm:text-base">
            All plans include a 14-day free trial. No credit card required.
          </p>
        </div>
      </div>
    </section>
  );
}
