export interface Question {
  id: string;
  questionId: string;
  dimension: Dimension;
  difficulty: 'Foundation' | 'Intermediate' | 'Advanced';
  prompt: string;
  isActive: boolean;
  version: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Attempt {
  id: string;
  userId: string;
  attemptNumber: number;
  state: 'draft' | 'submitted' | 'evaluating' | 'completed' | 'evaluation_failed';
  startedAt: Date;
  submittedAt: Date | null;
  evaluatedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Answer {
  id: string;
  attemptId: string;
  questionId: string;
  text: string | null;
  isDraft: boolean;
  savedAt: Date;
  submittedAt: Date | null;
}

export type Dimension =
  | 'Persistence'
  | 'Deep Thinking'
  | 'Cooperation'
  | 'Innovation'
  | 'Observation'
  | 'Ambition'
  | 'Consistency'
  | 'Growth Mindset'
  | 'Judgment and Open-mindedness'
  | 'Intellectual Responsibility'
  | 'Financial Intelligence';

export interface AIAnalysisResult {
  attempt_summary: string;
  overall_profile: {
    observed_strengths: string[];
    development_areas: string[];
    most_consistent_dimension: string;
    dimension_observations: Array<{
      dimension: Dimension;
      observation: string;
      evidence_strength: 'limited' | 'moderate' | 'strong';
    }>;
  };
  answers: Array<{
    question_id: string;
    dimension: Dimension;
    brief_assessment: string;
    strengths: string[];
    development_areas: string[];
    rubric_scores: {
      understanding: number;
      reasoning: number;
      practical_judgment: number;
      tradeoff_awareness: number;
      responsibility: number;
    };
    evidence_strength: 'limited' | 'moderate' | 'strong';
  }>;
  limitations: string[];
}