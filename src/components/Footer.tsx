import { Github, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative py-16 sm:py-20 px-4 border-t border-slate-800/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg" />
              <span className="text-xl sm:text-2xl font-bold text-white">ScalingWolf.ai</span>
            </div>
            <p className="text-slate-400 mb-6 max-w-md leading-relaxed text-sm sm:text-base">
              Diagnose. Decide. Dominate.
              <br />
              <span className="text-xs sm:text-sm mt-2 block">
                The AI strategist that never sleeps.
              </span>
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700/50 rounded-lg transition-all duration-200 hover:scale-110 hover:border-blue-500/50"
              >
                <Twitter className="w-5 h-5 text-slate-400 hover:text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700/50 rounded-lg transition-all duration-200 hover:scale-110 hover:border-blue-500/50"
              >
                <Linkedin className="w-5 h-5 text-slate-400 hover:text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700/50 rounded-lg transition-all duration-200 hover:scale-110 hover:border-blue-500/50"
              >
                <Github className="w-5 h-5 text-slate-400 hover:text-white" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm sm:text-base">Product</h4>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm sm:text-base">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm sm:text-base">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm sm:text-base">
                  Use Cases
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm sm:text-base">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm sm:text-base">Company</h4>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm sm:text-base">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm sm:text-base">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm sm:text-base">
                  Terms
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm sm:text-base">
                  Privacy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            <p className="text-slate-500 text-xs sm:text-sm">
              © 2025 ScalingWolf.ai. All rights reserved.
            </p>
            <p className="text-slate-500 text-xs sm:text-sm">
              Built for founders who value clarity over complexity.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
