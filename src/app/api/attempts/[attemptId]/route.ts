import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { attempts, attemptQuestions, answers, questions, evaluations } from '@/db/schema';
import { eq, and, inArray } from 'drizzle-orm';

export async function GET(req: NextRequest, context: { params: Promise<{ attemptId: string }> }) {
  try {
    const params = await context.params;
    const attemptId = params.attemptId;

    const userId = req.cookies.get('better-auth.session-token')?.value;
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const attempt = await db
      .select()
      .from(attempts)
      .where(and(eq(attempts.id, attemptId), eq(attempts.userId, userId)));

    if (!attempt.length) {
      return NextResponse.json({ error: 'Attempt not found' }, { status: 404 });
    }

    const attemptQ = await db
      .select()
      .from(attemptQuestions)
      .where(eq(attemptQuestions.attemptId, attemptId))
      .orderBy(attemptQuestions.displayOrder);

    const questionIds = attemptQ.map((aq) => aq.questionId);

    const qs = await db.select().from(questions).where(inArray(questions.id, questionIds));

    const answerMap: Record<string, string | null> = {};
    if (attempt[0].state === 'submitted') {
      const ans = await db.select().from(answers).where(
        and(eq(answers.attemptId, attemptId), eq(answers.isDraft, false))
      );
      ans.forEach((a) => {
        if (a.text) answerMap[a.questionId] = a.text;
      });
    } else {
      const draftAns = await db.select().from(answers).where(
        and(eq(answers.attemptId, attemptId), eq(answers.isDraft, true))
      );
      draftAns.forEach((a) => {
        if (a.text) answerMap[a.questionId] = a.text;
      });
    }

    const questionDetails = attemptQ.map((tq, idx) => {
      const q = qs.find((x) => x.id === tq.questionId);
      return {
        id: tq.questionId,
        questionId: tq.questionId,
        dimension: q?.dimension,
        prompt: q?.prompt || '',
        order: tq.displayOrder,
        answer: answerMap[tq.questionId] || '',
      };
    });

    return NextResponse.json({
      attemptId: attempt[0].id,
      attemptNumber: attempt[0].attemptNumber,
      state: attempt[0].state,
      startedAt: attempt[0].startedAt,
      submittedAt: attempt[0].submittedAt,
      questions: questionDetails,
    });
  } catch (error) {
    console.error('Get attempt error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest, context: { params: Promise<{ attemptId: string }> }) {
  try {
    const params = await context.params;
    const attemptId = params.attemptId;

    const userId = req.cookies.get('better-auth.session-token')?.value;
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const attempt = await db
      .select()
      .from(attempts)
      .where(and(eq(attempts.id, attemptId), eq(attempts.userId, userId)));

    if (!attempt.length) {
      return NextResponse.json({ error: 'Attempt not found' }, { status: 404 });
    }

    if (attempt[0].state !== 'draft') {
      return NextResponse.json({ error: 'Attempt already submitted' }, { status: 400 });
    }

    const body = await req.json();
    const { answers: submittedAnswers } = body;

    await db
      .update(attempts)
      .set({ state: 'submitted', submittedAt: new Date(), updatedAt: new Date() })
      .where(eq(attempts.id, attemptId));

    const ansEntries = Object.entries(submittedAnswers).map(([questionId, text]) => ({
      attemptId,
      questionId,
      text: typeof text === 'string' ? text : '',
      isDraft: false,
      savedAt: new Date(),
      submittedAt: new Date(),
    }));

    for (const ans of ansEntries) {
      await db.insert(answers).values(ans);
    }

    await db
      .insert(evaluations)
      .values({
        attemptId,
        provider: process.env.AI_PROVIDER || 'anthropic',
        model: process.env.AI_MODEL || 'claude-3-5-haiku-20241022',
        rubricVersion: '1.0.0',
        status: 'pending',
        startedAt: new Date(),
      });

    return NextResponse.json({ success: true, status: 'submitted' });
  } catch (error) {
    console.error('Submit attempt error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}