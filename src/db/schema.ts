import {
  pgTable,
  uuid,
  varchar,
  text,
  timestamp,
  boolean,
  integer,
  jsonb,
  pgEnum,
  uniqueIndex,
  index,
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

export const dimensionEnum = pgEnum('dimension', [
  'Persistence',
  'Deep Thinking',
  'Cooperation',
  'Innovation',
  'Observation',
  'Ambition',
  'Consistency',
  'Growth Mindset',
  'Judgment and Open-mindedness',
  'Intellectual Responsibility',
  'Financial Intelligence',
]);

export const difficultyEnum = pgEnum('difficulty', ['Foundation', 'Intermediate', 'Advanced']);

export const attemptStateEnum = pgEnum('attempt_state', ['draft', 'submitted', 'evaluating', 'completed', 'evaluation_failed']);

export const evaluationStatusEnum = pgEnum('evaluation_status', ['pending', 'processing', 'completed', 'failed']);

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  username: varchar('username', { length: 50 }).notNull().unique(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  emailVerified: boolean('email_verified').default(false).notNull(),
  phoneEncrypted: text('phone_encrypted'),
  phoneE164: varchar('phone_e164', { length: 20 }).unique(),
  phoneCountryCode: varchar('phone_country_code', { length: 5 }),
  passwordHash: text('password_hash').notNull(),
  isAdmin: boolean('is_admin').default(false).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  uniqueIndex('users_username_idx').on(table.username),
  uniqueIndex('users_email_idx').on(table.email),
  uniqueIndex('users_phone_e164_idx').on(table.phoneE164),
]);

export const sessions = pgTable('sessions', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  token: varchar('token', { length: 255 }).notNull().unique(),
  expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  index('sessions_user_id_idx').on(table.userId),
  index('sessions_token_idx').on(table.token),
]);

export const emailVerificationTokens = pgTable('email_verification_tokens', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  tokenHash: varchar('token_hash', { length: 255 }).notNull(),
  expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
  usedAt: timestamp('used_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  index('email_verification_tokens_user_id_idx').on(table.userId),
]);

export const passwordResetTokens = pgTable('password_reset_tokens', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  tokenHash: varchar('token_hash', { length: 255 }).notNull(),
  expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
  usedAt: timestamp('used_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  index('password_reset_tokens_user_id_idx').on(table.userId),
]);

export const questions = pgTable('questions', {
  id: uuid('id').primaryKey().defaultRandom(),
  questionId: varchar('question_id', { length: 20 }).notNull().unique(),
  dimension: dimensionEnum('dimension').notNull(),
  difficulty: difficultyEnum('difficulty').notNull(),
  prompt: text('prompt').notNull(),
  isActive: boolean('is_active').default(true).notNull(),
  version: integer('version').default(1).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  uniqueIndex('questions_question_id_idx').on(table.questionId),
  index('questions_dimension_idx').on(table.dimension),
  index('questions_active_idx').on(table.isActive),
]);

export const questionVersions = pgTable('question_versions', {
  id: uuid('id').primaryKey().defaultRandom(),
  questionId: uuid('question_id').references(() => questions.id, { onDelete: 'cascade' }).notNull(),
  dimension: dimensionEnum('dimension').notNull(),
  difficulty: difficultyEnum('difficulty').notNull(),
  prompt: text('prompt').notNull(),
  version: integer('version').notNull(),
  changedBy: uuid('changed_by').references(() => users.id),
  changeReason: text('change_reason'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  index('question_versions_question_id_idx').on(table.questionId),
]);

export const participantQuestionHistory = pgTable('participant_question_history', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  questionId: uuid('question_id').references(() => questions.id, { onDelete: 'cascade' }).notNull(),
  attemptId: uuid('attempt_id'),
  seenAt: timestamp('seen_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  uniqueIndex('participant_question_history_user_question_idx').on(table.userId, table.questionId),
  index('participant_question_history_user_id_idx').on(table.userId),
]);

export const attempts = pgTable('attempts', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  attemptNumber: integer('attempt_number').notNull(),
  state: attemptStateEnum('state').default('draft').notNull(),
  startedAt: timestamp('started_at', { withTimezone: true }).defaultNow().notNull(),
  submittedAt: timestamp('submitted_at', { withTimezone: true }),
  evaluatedAt: timestamp('evaluated_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  uniqueIndex('attempts_user_number_idx').on(table.userId, table.attemptNumber),
  index('attempts_user_id_idx').on(table.userId),
  index('attempts_state_idx').on(table.state),
]);

export const attemptQuestions = pgTable('attempt_questions', {
  id: uuid('id').primaryKey().defaultRandom(),
  attemptId: uuid('attempt_id').references(() => attempts.id, { onDelete: 'cascade' }).notNull(),
  questionId: uuid('question_id').references(() => questions.id, { onDelete: 'cascade' }).notNull(),
  displayOrder: integer('display_order').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  uniqueIndex('attempt_questions_attempt_order_idx').on(table.attemptId, table.displayOrder),
  index('attempt_questions_attempt_id_idx').on(table.attemptId),
]);

export const answers = pgTable('answers', {
  id: uuid('id').primaryKey().defaultRandom(),
  attemptId: uuid('attempt_id').references(() => attempts.id, { onDelete: 'cascade' }).notNull(),
  questionId: uuid('question_id').references(() => questions.id, { onDelete: 'cascade' }).notNull(),
  text: text('text'),
  isDraft: boolean('is_draft').default(true).notNull(),
  savedAt: timestamp('saved_at', { withTimezone: true }).defaultNow().notNull(),
  submittedAt: timestamp('submitted_at', { withTimezone: true }),
}, (table) => [
  uniqueIndex('answers_attempt_question_idx').on(table.attemptId, table.questionId),
  index('answers_attempt_id_idx').on(table.attemptId),
]);

export const evaluations = pgTable('evaluations', {
  id: uuid('id').primaryKey().defaultRandom(),
  attemptId: uuid('attempt_id').references(() => attempts.id, { onDelete: 'cascade' }).notNull(),
  provider: varchar('provider', { length: 50 }).notNull(),
  model: varchar('model', { length: 100 }).notNull(),
  rubricVersion: varchar('rubric_version', { length: 50 }).notNull(),
  status: evaluationStatusEnum('status').default('pending').notNull(),
  result: jsonb('result'),
  errorCategory: varchar('error_category', { length: 50 }),
  errorMessage: text('error_message'),
  latencyMs: integer('latency_ms'),
  retryCount: integer('retry_count').default(0).notNull(),
  idempotencyKey: varchar('idempotency_key', { length: 100 }).unique(),
  startedAt: timestamp('started_at', { withTimezone: true }),
  completedAt: timestamp('completed_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  uniqueIndex('evaluations_attempt_id_idx').on(table.attemptId),
  index('evaluations_status_idx').on(table.status),
  index('evaluations_idempotency_key_idx').on(table.idempotencyKey),
]);

export const adminAuditLogs = pgTable('admin_audit_logs', {
  id: uuid('id').primaryKey().defaultRandom(),
  adminId: uuid('admin_id').references(() => users.id).notNull(),
  action: varchar('action', { length: 100 }).notNull(),
  targetType: varchar('target_type', { length: 50 }).notNull(),
  targetId: uuid('target_id'),
  reason: text('reason'),
  metadata: jsonb('metadata'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  index('admin_audit_logs_admin_id_idx').on(table.adminId),
  index('admin_audit_logs_target_idx').on(table.targetType, table.targetId),
  index('admin_audit_logs_created_at_idx').on(table.createdAt),
]);

export const appSettings = pgTable('app_settings', {
  key: varchar('key', { length: 100 }).primaryKey(),
  value: jsonb('value').notNull(),
  description: text('description'),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  updatedBy: uuid('updated_by').references(() => users.id),
});

export const dataDeletionRequests = pgTable('data_deletion_requests', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  status: varchar('status', { length: 50 }).default('pending').notNull(),
  requestedAt: timestamp('requested_at', { withTimezone: true }).defaultNow().notNull(),
  processedAt: timestamp('processed_at', { withTimezone: true }),
  processedBy: uuid('processed_by').references(() => users.id),
}, (table) => [
  index('data_deletion_requests_user_id_idx').on(table.userId),
]);

export const usersRelations = relations(users, ({ many }) => ({
  sessions: many(sessions),
  emailVerificationTokens: many(emailVerificationTokens),
  passwordResetTokens: many(passwordResetTokens),
  attempts: many(attempts),
  participantQuestionHistory: many(participantQuestionHistory),
  adminAuditLogs: many(adminAuditLogs),
}));

export const attemptsRelations = relations(attempts, ({ one, many }) => ({
  user: one(users, { fields: [attempts.userId], references: [users.id] }),
  attemptQuestions: many(attemptQuestions),
  answers: many(answers),
  evaluation: one(evaluations, { fields: [attempts.id], references: [evaluations.attemptId] }),
}));

export const questionsRelations = relations(questions, ({ many }) => ({
  attemptQuestions: many(attemptQuestions),
  answers: many(answers),
  participantQuestionHistory: many(participantQuestionHistory),
  versions: many(questionVersions),
}));

export const evaluationsRelations = relations(evaluations, ({ one }) => ({
  attempt: one(attempts, { fields: [evaluations.attemptId], references: [attempts.id] }),
}));