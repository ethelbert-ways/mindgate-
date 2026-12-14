import { AIAnalysisResult, Dimension } from './types';

export interface AIProvider {
  evaluate(attempt: {
    questionId: string;
    dimension: Dimension;
    prompt: string;
    answer: string;
  }[]): Promise<AIAnalysisResult>;
}

export interface AIRequest {
  model: string;
  messages: Array<{
    role: 'system' | 'user';
    content: string;
  }>;
  max_tokens?: number;
  temperature?: number;
}

const SYSTEM_PROMPT = `You are an AI evaluator for MindGate's wealth-building mindset assessment. Evaluate the five answers as a single attempt while producing separate analysis for each answer.

RUBRIC (score 0-4, higher is better):
- Understanding: Does the answer address the actual situation?
- Reasoning: Are claims and steps coherent?
- Practical_Judgment: Does it account for constraints and execution?
- Trade-off_Awareness: Does it notice consequences, alternatives, uncertainty?
- Responsibility: Does it account for trust, fairness, affected people?

FAIRNESS RULES:
- Assess the submitted answer, not the participant's worth, identity, class, nationality, religion, gender, age, accent or presumed background
- Never infer actual wealth, income, intelligence, personality, honesty or future success from limited answers
- Not reward verbosity, complicated English, confidence, jargon, fashionable business language, or agreement with a preferred ideology
- Accept concise answers, plain language, culturally different but defensible approaches
- Not penalize a participant for lacking access to capital, elite education, expensive tools or wealthy contacts
- Distinguish a lack of evidence in an answer from evidence of a personal weakness
- Explain both strengths and gaps with reference to what the participant actually wrote

OUTPUT: Return exactly this JSON schema with no additional text:
{
  "attempt_summary": "string",
  "overall_profile": {
    "observed_strengths": ["string"],
    "development_areas": ["string"],
    "most_consistent_dimension": "string",
    "dimension_observations": [{"dimension": "string", "observation": "string", "evidence_strength": "limited|moderate|strong"}]
  },
  "answers": [{"question_id": "string", "dimension": "string", "brief_assessment": "string", "strengths": ["string"], "development_areas": ["string"], "rubric_scores": {"understanding": 0, "reasoning": 0, "practical_judgment": 0, "tradeoff_awareness": 0, "responsibility": 0}, "evidence_strength": "limited|moderate|strong"}],
  "limitations": ["string"]
}`;

interface AnthropicClient {
  messages: {
    create: (params: {
      model: string;
      messages: Array<{ role: 'system' | 'user'; content: string }>;
      max_tokens: number;
      temperature: number;
    }) => Promise<{ content: Array<{ type: string; text: string }> }>;
  };
}

interface OpenAIClient {
  chat: {
    completions: {
      create: (params: {
        model: string;
        messages: Array<{ role: 'system' | 'user'; content: string }>;
        max_tokens: number;
        temperature: number;
      }) => Promise<{ choices: Array<{ message: { content: string } }> }>;
    };
  };
}

export class AnthropicEvaluator implements AIProvider {
  private client: AnthropicClient;
  private model: string;
  private timeoutMs: number;

  constructor(apiKey: string, model: string, timeoutMs: number = 30000) {
    if (!apiKey) throw new Error('ANTHROPIC_API_KEY required');
    this.client = {
      messages: {
        create: async (params) => {
          const response = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
              'x-api-key': apiKey,
              'anthropic-version': '2023-06-01',
              'content-type': 'application/json',
            },
            body: JSON.stringify(params),
          });
          if (!response.ok) {
            const err = await response.text();
            throw new Error(`Anthropic API error: ${response.status} ${err}`);
          }
          return response.json() as Promise<{ content: Array<{ type: string; text: string }> }>;
        },
      },
    };
    this.model = model;
    this.timeoutMs = timeoutMs;
  }

  async evaluate(answers: { questionId: string; dimension: Dimension; prompt: string; answer: string }[]): Promise<AIAnalysisResult> {
    const userContent = answers
      .map(
        (a) =>
          `Question: ${a.questionId} (${a.dimension})\nPrompt: ${a.prompt}\nAnswer: ${a.answer}`,
      )
      .join('\n\n');

    const response = await this.client.messages.create({
      model: this.model,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userContent },
      ],
      max_tokens: 4000,
      temperature: 0.3,
    });

    const textContent = response.content.find((c) => c.type === 'text')?.text;
    if (!textContent) throw new Error('Empty response from AI');

    try {
      return JSON.parse(textContent) as AIAnalysisResult;
    } catch (e) {
      throw new Error(`Invalid JSON from AI: ${e}`);
    }
  }
}

export class OpenAIEvaluator implements AIProvider {
  private client: OpenAIClient;
  private model: string;
  private timeoutMs: number;

  constructor(apiKey: string, model: string, timeoutMs: number = 30000) {
    if (!apiKey) throw new Error('OPENAI_API_KEY required');
    this.client = {
      chat: {
        completions: {
          create: async (params) => {
            const response = await fetch('https://api.openai.com/v1/chat/completions', {
              method: 'POST',
              headers: {
                Authorization: `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify(params),
            });
            if (!response.ok) {
              const err = await response.text();
              throw new Error(`OpenAI API error: ${response.status} ${err}`);
            }
            return response.json() as Promise<{ choices: Array<{ message: { content: string } }> }>;
          },
        },
      },
    };
    this.model = model;
    this.timeoutMs = timeoutMs;
  }

  async evaluate(answers: { questionId: string; dimension: Dimension; prompt: string; answer: string }[]): Promise<AIAnalysisResult> {
    const userContent = answers
      .map(
        (a) =>
          `Question: ${a.questionId} (${a.dimension})\nPrompt: ${a.prompt}\nAnswer: ${a.answer}`,
      )
      .join('\n\n');

    const response = await this.client.chat.completions.create({
      model: this.model,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userContent },
      ],
      max_tokens: 4000,
      temperature: 0.3,
    });

    const textContent = response.choices[0]?.message?.content;
    if (!textContent) throw new Error('Empty response from AI');

    try {
      return JSON.parse(textContent) as AIAnalysisResult;
    } catch (e) {
      throw new Error(`Invalid JSON from AI: ${e}`);
    }
  }
}

export function createEvaluator(
  provider: 'anthropic' | 'openai',
  apiKey: string,
  model: string,
  timeoutMs: number,
): AIProvider {
  if (provider === 'anthropic') {
    return new AnthropicEvaluator(apiKey, model, timeoutMs);
  }
  return new OpenAIEvaluator(apiKey, model, timeoutMs);
}