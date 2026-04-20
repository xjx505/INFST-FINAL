import { eq, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, chapters, userProgress, quizResponses, InsertUserProgress } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

/**
 * Get all chapters ordered by chapter number
 */
export async function getAllChapters() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(chapters).orderBy(chapters.chapterNumber);
}

/**
 * Get a single chapter by ID
 */
export async function getChapterById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(chapters).where(eq(chapters.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

/**
 * Get user progress for all chapters
 */
export async function getUserProgressForAllChapters(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(userProgress).where(eq(userProgress.userId, userId));
}

/**
 * Get user progress for a specific chapter
 */
export async function getUserProgressForChapter(userId: number, chapterId: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db
    .select()
    .from(userProgress)
    .where(and(eq(userProgress.userId, userId), eq(userProgress.chapterId, chapterId)))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

/**
 * Update or create user progress for a chapter
 */
export async function updateUserProgress(
  userId: number,
  chapterId: number,
  data: Partial<InsertUserProgress>
) {
  const db = await getDb();
  if (!db) return undefined;
  
  const existing = await getUserProgressForChapter(userId, chapterId);
  
  if (existing) {
    await db
      .update(userProgress)
      .set({ ...data, updatedAt: new Date() })
      .where(and(eq(userProgress.userId, userId), eq(userProgress.chapterId, chapterId)));
    return getUserProgressForChapter(userId, chapterId);
  } else {
    await db.insert(userProgress).values({
      userId,
      chapterId,
      isCompleted: 0,
      quizScore: 0,
      quizAttempts: 0,
      ...data,
    });
    return getUserProgressForChapter(userId, chapterId);
  }
}

/**
 * Record a quiz response
 */
export async function recordQuizResponse(
  userId: number,
  chapterId: number,
  questionId: string,
  selectedAnswer: string,
  isCorrect: boolean,
  attemptNumber: number
) {
  const db = await getDb();
  if (!db) return undefined;
  
  return db.insert(quizResponses).values({
    userId,
    chapterId,
    questionId,
    selectedAnswer,
    isCorrect: isCorrect ? 1 : 0,
    attemptNumber,
  });
}

/**
 * Get quiz responses for a user's chapter attempt
 */
export async function getQuizResponsesForAttempt(
  userId: number,
  chapterId: number,
  attemptNumber: number
) {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(quizResponses)
    .where(
      and(
        eq(quizResponses.userId, userId),
        eq(quizResponses.chapterId, chapterId),
        eq(quizResponses.attemptNumber, attemptNumber)
      )
    );
}

// TODO: add feature queries here as your schema grows.
