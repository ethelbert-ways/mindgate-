import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { attempts, attemptQuestions, answers, participantQuestionHistory, questions } from '@/db/schema';
import { eq, and } from 'drizzle-orm';
import { randomUUID } from 'crypto';

export async function POST(req: NextRequest) {
  try {
    const userId = req.cookies.get('better-auth.session-token')?.value;
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const maxAttemptNum = await db
      .select({ attemptNumber: attempts.attemptNumber })
      .from(attempts)
      .where(eq(attempts.userId, userId))
      .then((rows) => rows.map((r) => r.attemptNumber));

    const nextAttemptNumber = maxAttemptNum.length > 0 ? Math.max(...maxAttemptNum) + 1 : 1;

    const seenRecords = await db
      .select()
      .from(participantQuestionHistory)
      .where(eq(participantQuestionHistory.userId, userId));

    const seenIds = seenRecords.map((r) => r.questionId);

    const allQuestions = await db
      .select()
      .from(questions)
      .where(eq(questions.isActive, true));

    const eligibleQuestions = allQuestions.filter((q) => !seenIds.includes(String(q.id)));

    if (eligibleQuestions.length < 5) {
      // Bank exhausted, allow repeats - select randomly
    }

    const shuffled = eligibleQuestions.sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 5);
    const attemptId = randomUUID();

    await db.insert(attempts).values({
      id: attemptId,
      userId,
      attemptNumber: nextAttemptNumber,
      state: 'draft',
    });

    await db.insert(attemptQuestions).values(
      selected.map((q) => ({
        attemptId,
        questionId: String(q.id),
        displayOrder: 1,
      })),
    );

    await db.insert(participantQuestionHistory).values(
      selected.map((q) => ({
        userId,
        questionId: String(q.id),
      })),
    );

    return NextResponse.json({
      attemptId,
      questions: selected.map((q, i) => ({
        id: q.questionId,
        questionId: String(q.id),
        dimension: q.dimension,
        prompt: q.prompt,
        order: i + 1,
      })),
    });
  } catch (error) {
    console.error('Create attempt error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const userId = req.cookies.get('better-auth.session-token')?.value;
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const draftAttempts = await db
      .select({
        attempt: attempts,
        questions: attemptQuestions,
      })
      .from(attempts)
      .leftJoin(attemptQuestions, eq(attempts.id, attemptQuestions.attemptId))
      .where(and(eq(attempts.userId, userId), eq(attempts.state, 'draft')))
      .orderBy(attempts.startedAt);

    return NextResponse.json({ drafts: draftAttempts });
  } catch (error) {
    console.error('List attempts error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  const url = new URL(req.url);
  const attemptId = url.searchParams.get('attemptId');

  if (!attemptId) {
    return NextResponse.json({ error: 'Missing attempt ID' }, { status: 400 });
  }

  try {
    const userId = req.cookies.get('better-auth.session-token')?.value;
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await req.json();
    const { questionId, answer } = body;

    const existingAttempt = await db
      .select()
      .from(attempts)
      .where(and(eq(attempts.id, attemptId), eq(attempts.userId, userId)));

    if (!existingAttempt.length) {
      return NextResponse.json({ error: 'Attempt not found' }, { status: 404 });
    }

    const existingAnswer = await db
      .select()
      .from(answers)
      .where(and(eq(answers.attemptId, attemptId), eq(answers.questionId, questionId)));

    if (existingAnswer.length) {
      await db
        .update(answers)
        .set({ text: answer, isDraft: true, savedAt: new Date() })
        .where(and(eq(answers.attemptId, attemptId), eq(answers.questionId, questionId)));
    } else {
      await db.insert(answers).values({
        id: randomUUID(),
        attemptId,
        questionId,
        text: answer,
        isDraft: true,
        savedAt: new Date(),
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Save answer error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}