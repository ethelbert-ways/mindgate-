import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <nav className="border-b border-slate-200 dark:border-slate-800">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-lg bg-emerald-600" />
            <span className="font-bold text-xl text-emerald-600">MindGate</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/about">About</Link>
            <Link href="/how-it-works">How It Works</Link>
            <Link href="/register">Register</Link>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-20 text-center">
        <h1 className="mb-6 text-5xl font-bold text-slate-900 dark:text-slate-100">
          Understand Your Wealth-Building Mindset
        </h1>
        <p className="mb-8 text-xl text-slate-600 dark:text-slate-400">
          A confidential, AI-powered assessment of decision-making, judgment, and practical thinking patterns.
        </p>

        <div className="mb-12 flex justify-center">
          <Link href="/register">
            <Button size="lg" className="text-lg">
              Get Started
            </Button>
          </Link>
        </div>

        <div className="mx-auto max-w-3xl space-y-6 text-slate-600 dark:text-slate-400">
          <p>
            MindGate evaluates how you approach challenges, opportunities, and decisions that matter for building
            and managing wealth.
          </p>
          <p>There is no pass/fail. Every submission receives a personalized analysis for development purposes.</p>
        </div>
      </main>
    </div>
  );
}