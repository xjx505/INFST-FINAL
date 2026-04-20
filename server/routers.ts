import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import {
  getAllChapters,
  getChapterById,
  getUserProgressForAllChapters,
  getUserProgressForChapter,
  updateUserProgress,
  recordQuizResponse,
  getQuizResponsesForAttempt,
} from "./db";
import { z } from "zod";
import { courseData } from "@shared/courseData";
import { desc, eq, and } from "drizzle-orm";
import { getDb } from "./db";
import { userProgress, chapters } from "../drizzle/schema";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Course chapters and content
  chapters: router({
    /**
     * Get all chapters with metadata
     */
    getAll: publicProcedure.query(async () => {
      const allChapters = await getAllChapters();
      // If no chapters in DB, seed them from courseData
      if (allChapters.length === 0) {
      const db = await getDb();
      if (db) {
        for (const chapter of courseData) {
          await db
            .insert(chapters)
            .values({
              chapterNumber: chapter.chapterNumber,
              title: chapter.title,
              description: chapter.description,
              conceptCards: chapter.conceptCards as any,
              diagramSvg: chapter.diagramSvg,
            })
            .catch(() => {}); // Ignore duplicate errors
        }
      }
      return getAllChapters();
      }
      return allChapters;
    }),

    /**
     * Get a single chapter by ID
     */
    getById: publicProcedure.input(z.object({ id: z.number() })).query(async ({ input }) => {
      return getChapterById(input.id);
    }),

    /**
     * Get chapter data including concepts and quiz questions
     */
    getChapterData: publicProcedure
      .input(z.object({ chapterNumber: z.number() }))
      .query(({ input }) => {
        const chapter = courseData.find((ch) => ch.chapterNumber === input.chapterNumber);
        return chapter || null;
      }),
  }),

  // User progress tracking
  progress: router({
    /**
     * Get user's progress for all chapters
     */
    getAll: protectedProcedure.query(async ({ ctx }) => {
      if (!ctx.user) return [];
      const userProgs = await getUserProgressForAllChapters(ctx.user.id);
      // Initialize progress for all chapters if not exists
      const db = await getDb();
      if (db && userProgs.length === 0) {
        const allChapters = await getAllChapters();
        for (const chapter of allChapters) {
          await db
            .insert(userProgress)
            .values({
              userId: ctx.user.id,
              chapterId: chapter.id,
              isCompleted: 0,
              quizScore: 0,
              quizAttempts: 0,
            })
            .catch(() => {});
        }
        return getUserProgressForAllChapters(ctx.user.id);
      }
      return userProgs;
    }),

    /**
     * Get user's progress for a specific chapter
     */
    getForChapter: protectedProcedure
      .input(z.object({ chapterId: z.number() }))
      .query(async ({ ctx, input }) => {
        if (!ctx.user) return null;
        return getUserProgressForChapter(ctx.user.id, input.chapterId);
      }),

    /**
     * Submit quiz and update progress
     */
    submitQuiz: protectedProcedure
      .input(z.object({ chapterId: z.number(), score: z.number(), totalQuestions: z.number() }))
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user) return { success: false };
        const percentScore = (input.score / input.totalQuestions) * 100;
        const isCompleted = percentScore >= 70;
        await updateUserProgress(ctx.user.id, input.chapterId, {
          quizScore: Math.round(percentScore),
          isCompleted: isCompleted ? 1 : 0,
        });
        return { success: true };
      }),

    /**
     * Get overall course progress
     */
    getOverallProgress: protectedProcedure.query(async ({ ctx }) => {
      if (!ctx.user) return { completedChapters: 0, totalChapters: 11, averageScore: 0 };
      const userProgs = await getUserProgressForAllChapters(ctx.user.id);
      const completedChapters = userProgs.filter((p) => p.isCompleted === 1).length;
      const totalChapters = Math.max(userProgs.length, 11);
      const averageScore = userProgs.length > 0 ? Math.round(userProgs.reduce((sum: number, p: any) => sum + (p.quizScore || 0), 0) / userProgs.length) : 0;
      return { completedChapters, totalChapters, averageScore };
    }),

    /**
     * Get last accessed chapter for "Continue Where You Left Off"
     */
    getLastChapter: protectedProcedure.query(async ({ ctx }) => {
      if (!ctx.user) return 1;
      const db = await getDb();
      if (!db) return 1;
      const lastProgress = await db
        .select()
        .from(userProgress)
        .where(eq(userProgress.userId, ctx.user.id))
        .orderBy(desc(userProgress.lastAttemptAt))
        .limit(1);
      if (lastProgress.length === 0) return 1;
      const chapter = await db
        .select()
        .from(chapters)
        .where(eq(chapters.id, lastProgress[0].chapterId))
        .limit(1);
      return chapter.length > 0 ? chapter[0].chapterNumber : 1;
    }),

    /**
     * Mark a chapter as completed
     */
    markChapterComplete: protectedProcedure
      .input(z.object({ chapterId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user) return { success: false };
        await updateUserProgress(ctx.user.id, input.chapterId, { isCompleted: 1 });
        return { success: true };
      }),

    /**
     * Update last accessed timestamp for a chapter
     */
    updateLastAccessed: protectedProcedure
      .input(z.object({ chapterId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user) return { success: false };
        const db = await getDb();
        if (!db) return { success: false };
        await db
          .update(userProgress)
          .set({ lastAttemptAt: new Date() })
          .where(and(eq(userProgress.userId, ctx.user.id), eq(userProgress.chapterId, input.chapterId)))
          .catch(() => {});
        return { success: true };
      }),
  }),

  // Quiz and content
  content: router({
    /**
     * Get quiz questions for a chapter
     */
    getQuizQuestions: publicProcedure
      .input(z.object({ chapterNumber: z.number() }))
      .query(({ input }) => {
        const chapter = courseData.find((ch) => ch.chapterNumber === input.chapterNumber);
        return chapter?.quizQuestions || [];
      }),

    /**
     * Get concept cards for a chapter
     */
    getConceptCards: publicProcedure
      .input(z.object({ chapterNumber: z.number() }))
      .query(({ input }) => {
        const chapter = courseData.find((ch) => ch.chapterNumber === input.chapterNumber);
        return chapter?.conceptCards || [];
      }),

    /**
     * Get SVG diagram for a chapter
     */
    getDiagram: publicProcedure
      .input(z.object({ chapterNumber: z.number() }))
      .query(({ input }) => {
        const chapter = courseData.find((ch) => ch.chapterNumber === input.chapterNumber);
        return chapter?.diagramSvg || "";
      }),
  }),
});

export type AppRouter = typeof appRouter;
