import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Users, Brain, BarChart3 } from 'lucide-react';

export const metadata = {
  title: 'How It Works',
  description: 'Learn how MindGate assessment works',
};

export default function HowItWorksPage() {
  return (
    <div className="container mx-auto py-12 max-w-4xl">
      <h1 className="mb-6 text-3xl font-bold">How MindGate Works</h1>

      <div className="mb-12">
        <h2 className="mb-4 text-2xl font-semibold">The Process</h2>
        <div className="grid gap-6 md:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">1. Register</CardTitle>
              <CardDescription>Create a secure account with email verification</CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">2. Start Assessment</CardTitle>
              <CardDescription>Answer five carefully selected questions</CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">3. AI Analysis</CardTitle>
              <CardDescription>Claude analyzes your responses for reasoning patterns</CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">4. Review Results</CardTitle>
              <CardDescription>Get insights on your decision-making profile</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>

      <div className="mb-12">
        <h2 className="mb-4 text-2xl font-semibold">Key Features</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Check className="h-5 w-5 text-emerald-600" />
                No Pass/Fail Gate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">
                Every submission receives a complete analysis. There are no qualification requirements.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-emerald-600" />
                Global Participation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">
                Open to anyone interested in wealth-building, regardless of background or financial status.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-emerald-600" />
                AI-Powered Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">
                Each attempt is analyzed by an AI model for coherent reasoning, practical judgment,
                and decision-making patterns.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-emerald-600" />
                Persistent Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">
                Drafts are saved automatically. You can resume at any time, on any device.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Privacy & Ethics</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-4 text-sm text-slate-600">
            Your data is processed securely. We do not:
          </p>
          <ul className="list-disc space-y-2 pl-4 text-sm text-slate-600">
            <li>Collect or share demographic data for targeting</li>
            <li>Predict or guarantee financial outcomes</li>
            <li>Create public rankings or comparisons</li>
            <li>Share your answers with third parties (except AI provider)</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}