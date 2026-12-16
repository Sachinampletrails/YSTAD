/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FormEvent, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { CountdownTimer } from './components/CountdownTimer';
import { ConstructionScene } from './components/ConstructionScene';
import { RollerAnimation } from './components/RollerAnimation';

const NOTIFY_STORAGE_KEY = 'ystad_launch_subscribers_v1';

export default function App() {
  const [logoLoaded, setLogoLoaded] = useState(true);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!isValid) {
      setError('Please enter a valid email address.');
      return;
    }

    try {
      const existing = JSON.parse(window.localStorage.getItem(NOTIFY_STORAGE_KEY) || '[]');
      const updated = Array.isArray(existing)
        ? [...existing, { email: trimmed, savedAt: new Date().toISOString() }]
        : [{ email: trimmed }];
      window.localStorage.setItem(NOTIFY_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage access errors
    }

    setError('');
    setSubmitted(true);
    setEmail('');
  };

  return (
    <div className="min-h-screen bg-[#081326] text-white blueprint-grid-dark flex flex-col justify-center">
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-0 lg:min-h-screen grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
        {/* Left Column: Logo, Under Construction Headline, 10-Day Countdown, Subscribe, Animated Roller */}
        <div className="lg:col-span-6 flex flex-col items-center text-center justify-between gap-6 lg:py-8">
          {/* Official Ystad Logo */}
          <div className="bg-white rounded-2xl px-6 py-4 shadow-lg border border-white/20 max-w-[300px] w-full flex items-center justify-center">
            {logoLoaded ? (
              <img
                src="/assets/aistudio/ystadlogo_529fbf7c.png"
                alt="Ystad — Raising Standards | End-to-End Construction & Investor Project Management"
                referrerPolicy="no-referrer"
                onError={() => setLogoLoaded(false)}
                className="w-full max-w-[260px] h-auto object-contain"
              />
            ) : (
              <div className="py-2 text-center">
                <p className="text-2xl font-extrabold text-[#163675]">Ystad</p>
                <p className="text-xs font-medium text-slate-700 mt-0.5">Raising Standards</p>
              </div>
            )}
          </div>

          {/* Headline */}
          <div className="space-y-1.5">
            <p className="text-base sm:text-lg font-semibold text-[#D4A843]">
              We&apos;re currently
            </p>
            <h1 className="text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold tracking-tight text-white leading-tight text-balance">
              Under Construction!
            </h1>
          </div>

          {/* 10-Day Countdown */}
          <CountdownTimer />

          {/* Email Notification Form */}
          <div className="w-full max-w-md space-y-2.5">
            <p className="text-sm text-slate-300">
              Subscribe to get notified when our new website launches in 10 days.
            </p>

            {submitted ? (
              <div className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#0E1E3A] border border-[#D4A843]/50 text-sm text-white">
                <CheckCircle2 className="w-4 h-4 text-[#D4A843] shrink-0" aria-hidden="true" />
                <span>You&apos;re subscribed. We&apos;ll notify you at launch.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="space-y-1.5">
                <div className="flex flex-col sm:flex-row gap-2">
                  <label htmlFor="launch-email" className="sr-only">
                    Your Email
                  </label>
                  <input
                    id="launch-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Your Email"
                    className="flex-1 px-4 py-2.5 text-sm bg-[#0E1E3A] border border-white/20 rounded-lg text-white placeholder:text-slate-400 focus:outline-none focus:border-[#D4A843]"
                  />
                  <button
                    type="submit"
                    className="px-6 py-2.5 text-sm font-semibold bg-[#D4A843] text-[#081326] hover:bg-[#E2BA5E] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Subscribe
                  </button>
                </div>
                {error && (
                  <p className="text-xs text-amber-300" role="alert">
                    {error}
                  </p>
                )}
              </form>
            )}

            <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-400 pt-0.5">
              <span>No spam, one email at launch.</span>
              <span aria-hidden="true">·</span>
              <a
                href="tel:+918586035556"
                className="font-mono text-[#D4A843] hover:underline underline-offset-4 tabular-nums"
              >
                +91-85860-35556
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://wa.me/918586035556"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-white underline underline-offset-4"
              >
                Contact us
              </a>
            </div>
          </div>

          {/* Animated Construction Roller */}
          <div className="w-full max-w-md">
            <RollerAnimation />
          </div>
        </div>

        {/* Right Column: Animated Crane Building Website */}
        <div className="lg:col-span-6 flex items-end justify-center lg:self-end">
          <ConstructionScene />
        </div>
      </main>
    </div>
  );
}
