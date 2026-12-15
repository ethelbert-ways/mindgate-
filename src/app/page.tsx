import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { HeroScene } from '@/components/HeroScene';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="flex-grow pt-24">
        <div className="min-h-[400px] w-full overflow-hidden rounded-t-2xl md:rounded-t-2xl">
          <HeroScene />
        </div>

        <div className="container mx-auto px-4 py-12 max-w-4xl mx-auto text-center">
          <h1 className="mb-6 text-4xl font-bold text-primary tracking-tight">
            Understand Your Wealth-Building Mindset
          </h1>

          <p className="mb-8 text-lg text-muted-foreground max-w-2xl mx-auto">
            A confidential, AI-powered assessment of decision-making, judgment, and practical thinking patterns.
          </p>

          <div className="mb-12 flex flex-col sm:flex-row items-center gap-4 justify-center">
            <Link href="/register">
              <button className="bg-primary text-primary-foreground px-8 py-3 rounded-full text-lg font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 hover:shadow-xl transition-shadow">
                Get Started
              </button>
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div className="p-6 rounded-2xl bg-card/60 backdrop-blur border border-border/30">
              <h3 className="text-lg font-semibold mb-2">No Pass/Fail</h3>
              <p className="text-sm text-muted-foreground">
                Every submission gets complete analysis. No qualifications needed.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-card/60 backdrop-blur border border-border/30">
              <h3 className="text-lg font-semibold mb-2">Global Access</h3>
              <p className="text-sm text-muted-foreground">
                Open to anyone interested in wealth-building, regardless of background.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-card/60 backdrop-blur border border-border/30">
              <h3 className="text-lg font-semibold mb-2">AI Powered</h3>
              <p className="text-sm text-muted-foreground">
                Each response analyzed for reasoning patterns and practical judgment.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}