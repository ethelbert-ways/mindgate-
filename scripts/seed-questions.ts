import { db, schema } from '../src/db';
import * as fs from 'fs';
import * as path from 'path';

type Dimension = 'Persistence' | 'Deep Thinking' | 'Cooperation' | 'Innovation' | 'Observation' | 'Ambition' | 'Consistency' | 'Growth Mindset' | 'Judgment and Open-mindedness' | 'Intellectual Responsibility' | 'Financial Intelligence';

interface QuestionRecord {
  questionId: string;
  dimension: Dimension;
  difficulty: 'Foundation' | 'Intermediate' | 'Advanced';
  prompt: string;
}

const DIMENSION_MAP: Record<string, Dimension> = {
  'Persistence': 'Persistence',
  'Deep Thinking': 'Deep Thinking',
  'Cooperation': 'Cooperation',
  'Innovation': 'Innovation',
  'Observation': 'Observation',
  'Ambition': 'Ambition',
  'Consistency': 'Consistency',
  'Growth Mindset': 'Growth Mindset',
  'Judgment and Open-mindedness': 'Judgment and Open-mindedness',
  'Intellectual Responsibility': 'Intellectual Responsibility',
  'Financial Intelligence': 'Financial Intelligence',
};

function parseQuestionBank(filePath: string): QuestionRecord[] {
  const content = fs.readFileSync(filePath, 'utf-8');
  const records: QuestionRecord[] = [];

  const lines = content.split('\n');

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const questionMatch = line.match(/^\*\*MG-(\d+) \*\. (.+)$/);

    if (questionMatch) {
      const questionId = `MG-${questionMatch[1].padStart(4, '0')}`;
      const dimension = questionMatch[2] as Dimension;

      i++;
      const promptLine = lines[i]?.trim() || '';

      if (promptLine && dimension && DIMENSION_MAP[dimension]) {
        records.push({
          questionId,
          dimension: DIMENSION_MAP[dimension],
          difficulty: 'Foundation',
          prompt: promptLine,
        });
      }
    }
  }

  return records;
}

async function seedQuestions() {
  const questionBankPath = path.join(process.cwd(), 'MindGate_1000_Question_Bank.md');

  if (!fs.existsSync(questionBankPath)) {
    console.error('Question bank file not found:', questionBankPath);
    process.exit(1);
  }

  const questions = parseQuestionBank(questionBankPath);

  console.log(`Parsed ${questions.length} questions from bank`);

  const existingCount = await db.select().from(schema.questions).then(r => r.length);
  console.log(`Existing questions in database: ${existingCount}`);

  if (existingCount > 0) {
    console.log('Questions already imported. Skipping.');
    return;
  }

  const dimensionCounts: Record<Dimension, number> = {
    'Persistence': 0,
    'Deep Thinking': 0,
    'Cooperation': 0,
    'Innovation': 0,
    'Observation': 0,
    'Ambition': 0,
    'Consistency': 0,
    'Growth Mindset': 0,
    'Judgment and Open-mindedness': 0,
    'Intellectual Responsibility': 0,
    'Financial Intelligence': 0,
  };

  const insertPromises = questions.map((q) => {
    dimensionCounts[q.dimension]++;
    return db.insert(schema.questions).values({
      questionId: q.questionId,
      dimension: q.dimension,
      difficulty: q.difficulty,
      prompt: q.prompt,
    });
  });

  await Promise.all(insertPromises);

  console.log('\nDimension distribution:');
  for (const [dim, count] of Object.entries(dimensionCounts)) {
    console.log(`  ${dim}: ${count}`);
  }

  const total = Object.values(dimensionCounts).reduce((a, b) => a + b, 0);
  console.log(`\nTotal questions imported: ${total}`);

  const expectedDimCounts: Record<Dimension, number> = {
    'Persistence': 90,
    'Deep Thinking': 90,
    'Cooperation': 90,
    'Innovation': 90,
    'Observation': 90,
    'Ambition': 90,
    'Consistency': 90,
    'Growth Mindset': 90,
    'Judgment and Open-mindedness': 90,
    'Intellectual Responsibility': 90,
    'Financial Intelligence': 100,
  };

  console.log('\nValidation:');
  let valid = true;
  for (const dim of Object.keys(expectedDimCounts) as Dimension[]) {
    const expected = expectedDimCounts[dim];
    const actual = dimensionCounts[dim];
    if (actual !== expected) {
      console.log(`  ERROR: ${dim} expected ${expected}, got ${actual}`);
      valid = false;
    }
  }

  if (total !== 1000) {
    console.log(`  ERROR: Expected 1000 questions, got ${total}`);
    valid = false;
  }

  if (valid) {
    console.log('  All dimension counts match expectations.');
  }
}

seedQuestions().catch(e => {
  console.error('Seed failed:', e);
  process.exit(1);
});