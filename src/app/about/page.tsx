import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata = {
  title: 'About MindGate',
  description: 'Learn about MindGate\'s purpose and limitations',
};

export default function AboutPage() {
  return (
    <div className="container mx-auto py-12 max-w-3xl">
      <h1 className="mb-6 text-3xl font-bold">About MindGate</h1>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Our Purpose</CardTitle>
            <CardDescription>Understanding decision-making for wealth building</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-4">
              MindGate is a global assessment platform for exploring the mindset and practical judgment
              that supports entrepreneurship, financial responsibility, opportunity recognition, and
              long-term value creation.
            </p>
            <p>
              The assessment identifies patterns in how you approach challenges, weigh trade-offs,
              and make decisions about resources and opportunities. It is designed to help you
              develop a more sophisticated approach to wealth-building activities.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>What We Assess</CardTitle>
            <CardDescription>Eleven dimensions of decision-making</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="list-disc space-y-2 pl-4 text-sm">
              <li><strong>Persistence:</strong> Responding constructively to setbacks and uncertainty</li>
              <li><strong>Deep Thinking:</strong> Examining assumptions, causes, and consequences</li>
              <li><strong>Cooperation:</strong> Working constructively with others</li>
              <li><strong>Innovation:</strong> Developing useful, original approaches</li>
              <li><strong>Observation:</strong> Noticing relevant details and patterns</li>
              <li><strong>Ambition:</strong> Setting meaningful goals and priorities</li>
              <li><strong>Consistency:</strong> Building reliable progress through systems</li>
              <li><strong>Growth Mindset:</strong> Learning from feedback and mistakes</li>
              <li><strong>Judgment & Open-mindedness:</strong> Evaluating evidence and uncertainty</li>
              <li><strong>Intellectual Responsibility:</strong> Using information honestly and responsibly</li>
              <li><strong>Financial Intelligence:</strong> Practical understanding of money decisions</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Limitations</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc space-y-2 pl-4 text-sm">
              <li>This is <strong>not a scientific test</strong> with validated predictive power</li>
              <li>Results do <strong>not predict future wealth</strong> or financial success</li>
              <li>There is <strong>no pass or fail</strong> - every submission receives analysis</li>
              <li>Answers are evaluated for reasoning, not predetermined correct responses</li>
              <li>The assessment <strong>does not replace professional advice</strong></li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}