import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <nav className="border-b border-border/40">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-lg bg-primary" />
            <span className="font-bold text-xl text-primary">MindGate</span>
          </div>
          <div className="hidden sm:flex items-center space-x-6">
            <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">About</Link>
            <Link href="/how-it-works" className="text-sm font-medium hover:text-primary transition-colors">How It Works</Link>
            <Link href="/register" className="text-sm font-medium hover:text-primary transition-colors">Register</Link>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-20 text-center">
        <div className="mb-12 inline-block">
          <div className="relative inline-block">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/10 via-emerald-500/20 to-primary/10 rounded-full blur-2xl" />
            <h1 className="relative text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
              Understand Your Wealth-Building Mindset
            </h1>
          </div>
        </div>

        <p className="mb-8 text-xl text-muted-foreground max-w-2xl mx-auto">
          A confidential, AI-powered assessment of decision-making, judgment, and practical thinking patterns.
        </p>

        <div className="mb-12 flex justify-center">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link href="/about">
              <Button variant="outline" size="lg" className="text-base">
                Learn More
              </Button>
            </Link>
            <Link href="/register">
              <Button size="lg" className="text-base shadow-lg hover:shadow-xl transition-shadow">
                Get Started
              </Button>
            </Link>
          </div>
        </div>

        <div className="mx-auto max-w-3xl space-y-6 text-muted-foreground">
          <p className="text-lg">
            MindGate evaluates how you approach challenges, opportunities, and decisions that matter for building
            and managing wealth.
          </p>
          <p className="text-sm">
            There is no pass/fail. Every submission receives a personalized analysis for development purposes.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="p-6 rounded-xl border border-border/40 bg-card/50 backdrop-blur">
            <h3 className="text-lg font-semibold mb-2">No Pass/Fail</h3>
            <p className="text-sm text-muted-foreground">
              Every submission gets complete analysis. No qualifications needed.
            </p>
          </div>
          <div className="p-6 rounded-xl border border-border/40 bg-card/50 backdrop-blur">
            <h3 className="text-lg font-semibold mb-2">Global Access</h3>
            <p className="text-sm text-muted-foreground">
              Open to anyone interested in wealth-building, regardless of background.
            </p>
          </div>
          <div className="p-6 rounded-xl border border-border/40 bg-card/50 backdrop-blur">
            <h3 className="text-lg font-semibold mb-2">AI Powered</h3>
            <p className="text-sm text-muted-foreground">
              Each response analyzed for reasoning patterns and practical judgment.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}