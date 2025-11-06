import { useState, useEffect } from 'react';
import { Sparkles, Loader2, Check, AlertCircle, ArrowRight } from 'lucide-react';

const prompts = [
  "My profit margin is shrinking...",
  "I can't tell which ads are really converting...",
  "My team feels overloaded, but output isn't improving...",
  "Cash flow is unpredictable month to month...",
  "Sales are flat despite more marketing spend...",
  "I'm working harder but growing slower..."
];

type SubmissionState = 'idle' | 'loading' | 'success' | 'error';

export default function Hero() {
  const [currentPrompt, setCurrentPrompt] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [challenge, setChallenge] = useState('');
  const [email, setEmail] = useState('');
  const [submissionState, setSubmissionState] = useState<SubmissionState>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const typingSpeed = isDeleting ? 30 : 80;
    const prompt = prompts[currentPrompt];

    if (!isDeleting && displayText === prompt) {
      setTimeout(() => setIsDeleting(true), 2000);
      return;
    }

    if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setCurrentPrompt((prev) => (prev + 1) % prompts.length);
      return;
    }

    const timeout = setTimeout(() => {
      setDisplayText(
        isDeleting
          ? prompt.substring(0, displayText.length - 1)
          : prompt.substring(0, displayText.length + 1)
      );
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentPrompt]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!challenge.trim()) {
      setErrorMessage('Please describe your challenge');
      setSubmissionState('error');
      setTimeout(() => setSubmissionState('idle'), 3000);
      return;
    }

    setSubmissionState('loading');
    setErrorMessage('');

    try {
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const response = await fetch(`${supabaseUrl}/functions/v1/submit-inquiry`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          challenge: challenge.trim(),
          email: email.trim() || null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Submission failed');
      }

      setSubmissionState('success');
      setChallenge('');
      setEmail('');

      setTimeout(() => {
        setSubmissionState('idle');
      }, 3000);
    } catch (error) {
      console.error('Submission error:', error);
      setErrorMessage(error instanceof Error ? error.message : 'Failed to submit');
      setSubmissionState('error');
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-20">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-500/8 via-transparent to-cyan-500/5 pointer-events-none" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 -left-1/4 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl animate-float opacity-60" />
        <div className="absolute bottom-1/3 -right-1/4 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl animate-float opacity-60" style={{ animationDelay: '3s' }} />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse opacity-40" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8 sm:space-y-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-300 text-sm font-medium backdrop-blur-sm animate-fade-in hover:border-blue-500/40 transition-all">
          <Sparkles className="w-4 h-4" />
          <span>AI That Diagnoses. You Execute.</span>
        </div>

        <div className="space-y-4 sm:space-y-6 animate-slide-up">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-tight tracking-tight">
            Diagnose.
            <br />
            Decide.
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent animate-gradient">
              Dominate.
            </span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto font-light leading-relaxed">
            Instant clarity. Actionable direction. Zero noise.
          </p>
        </div>

        <div className="max-w-4xl mx-auto animate-scale-in" style={{ animationDelay: '200ms' }}>
          <form onSubmit={handleSubmit} className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500 rounded-2xl blur-2xl opacity-20 group-hover:opacity-40 transition-all duration-500 animate-gradient-rotate" />

            <div className="relative bg-slate-950/60 backdrop-blur-xl border border-slate-700/40 rounded-2xl shadow-2xl overflow-hidden hover:border-slate-600/60 transition-all duration-300">
              <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-700/40 bg-gradient-to-r from-slate-900/50 to-transparent">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/60 hover:bg-red-400 transition-colors" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60 hover:bg-yellow-400 transition-colors" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60 hover:bg-green-400 transition-colors" />
                </div>
                <span className="ml-4 text-xs sm:text-sm text-slate-500 font-medium">Describe your challenge</span>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="relative">
                  <textarea
                    value={challenge}
                    onChange={(e) => setChallenge(e.target.value)}
                    className="w-full min-h-[180px] sm:min-h-[220px] bg-gradient-to-b from-slate-800/30 to-slate-900/30 text-white text-xl sm:text-2xl placeholder-slate-600 resize-none focus:outline-none rounded-lg p-4 border border-slate-700/30 focus:border-blue-500/50 transition-all"
                    placeholder={displayText + (displayText.length < prompts[currentPrompt].length && !isDeleting ? '|' : '')}
                    disabled={submissionState === 'loading'}
                    spellCheck="false"
                  />
                  <div className="absolute top-4 right-4 text-xs text-slate-600">
                    {challenge.length}/500
                  </div>
                </div>

                {submissionState === 'success' && (
                  <div className="flex items-center gap-3 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg animate-slide-up">
                    <Check className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                    <span className="text-emerald-300 text-sm sm:text-base">Challenge received! We'll analyze it shortly.</span>
                  </div>
                )}

                {submissionState === 'error' && (
                  <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/30 rounded-lg animate-slide-up">
                    <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                    <span className="text-red-300 text-sm sm:text-base">{errorMessage}</span>
                  </div>
                )}

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email (optional - we'll send insights here)"
                  className="w-full px-4 sm:px-5 py-3 sm:py-4 bg-slate-800/40 border border-slate-700/40 rounded-lg text-white text-sm sm:text-base placeholder-slate-600 focus:border-blue-500/50 focus:outline-none transition-all hover:border-slate-700/60"
                  disabled={submissionState === 'loading'}
                />
              </div>

              <div className="px-6 sm:px-8 pb-6 sm:pb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-slate-500 text-center sm:text-left">
                  <span className="text-blue-400 font-medium">Sales • Process • Team • Finance • Founder Mindset</span>
                </p>
                <button
                  type="submit"
                  disabled={submissionState === 'loading'}
                  className="flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-500 via-blue-400 to-cyan-500 text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-blue-500/40 transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 whitespace-nowrap text-sm sm:text-base"
                >
                  {submissionState === 'loading' ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Analyzing</span>
                    </>
                  ) : submissionState === 'success' ? (
                    <>
                      <Check className="w-5 h-5" />
                      <span>Submitted</span>
                    </>
                  ) : (
                    <>
                      <span>Analyze Now</span>
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>

          <p className="mt-8 sm:mt-10 text-slate-500 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
            ScalingWolf.ai listens like a strategist — not a spreadsheet. It decodes your business patterns to expose your fastest path to scale.
          </p>
        </div>
      </div>
    </div>
  );
}
