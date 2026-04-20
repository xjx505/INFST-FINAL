import { useParams, useLocation } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { ConceptCard } from "@/components/ConceptCard";
import { Quiz } from "@/components/Quiz";
import { ChevronLeft, ChevronRight, CheckCircle } from "lucide-react";
import { useState } from "react";
import { courseData } from "@/../../shared/courseData";

export default function Chapter() {
  const { chapterNum } = useParams<{ chapterNum: string }>();
  const [, navigate] = useLocation();
  const { user } = useAuth();
  const [showQuiz, setShowQuiz] = useState(false);

  const chapterNumber = parseInt(chapterNum || "1", 10);
  const chapterData = courseData.find((ch: any) => ch.chapterNumber === chapterNumber);

  const { data: chapters = [] } = trpc.chapters.getAll.useQuery();
  const { data: progress = [], refetch: refetchProgress } = trpc.progress.getAll.useQuery(
    undefined,
    { enabled: !!user }
  );

  if (!chapterData || !chapters.length || !progress.length) {
    return (
      <div className="min-h-screen bg-background text-sketch flex items-center justify-center">
        <div>Loading chapter...</div>
      </div>
    );
  }

  const chapterProgress = progress.find(
    (p) => p.chapterId === chapters.find((ch) => ch.chapterNumber === chapterNumber)?.id
  );
  const isCompleted = chapterProgress?.isCompleted === 1;

  const markCompleted = trpc.progress.markChapterComplete.useMutation();

  const handleCompleteChapter = async () => {
    const chapter = chapters.find((ch: any) => ch.chapterNumber === chapterNumber);
    if (chapter && user) {
      await markCompleted.mutateAsync({ chapterId: chapter.id });
      refetchProgress();
    }
  };

  const handleQuizComplete = async (score: number) => {
    if (score >= 80) {
      await handleCompleteChapter();
    }
  };

  const handlePrevious = () => {
    if (chapterNumber > 1) {
      navigate(`/chapter/${chapterNumber - 1}`);
    }
  };

  const handleNext = () => {
    if (chapterNumber < 11) {
      navigate(`/chapter/${chapterNumber + 1}`);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b-2 border-dashed border-muted py-6 px-4">
        <div className="container max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-sketch-muted">
              Chapter {chapterNumber} of 11
            </div>
            {isCompleted && (
              <div className="flex items-center gap-1 text-accent font-bold text-sm">
                <CheckCircle className="w-4 h-4" />
                Completed
              </div>
            )}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-sketch">
            {chapterData.title}
          </h1>
          <p className="text-sketch-muted mt-2">{chapterData.description}</p>
        </div>
      </div>

      {/* Main content */}
      <div className="container max-w-4xl mx-auto px-4 py-8">
        {/* Diagram section */}
        <div className="mb-8 border-2 border-dashed border-muted rounded-lg p-6 bg-card">
          <h2 className="text-xl font-bold text-sketch mb-4">Visual Concept</h2>
          <div className="bg-muted rounded-lg p-4 flex items-center justify-center min-h-64">
            <div
              dangerouslySetInnerHTML={{ __html: chapterData.diagramSvg }}
              className="w-full h-full"
            />
          </div>
        </div>

        {/* Concept cards section */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-sketch mb-4">Key Concepts</h2>
          <div className="space-y-3">
            {chapterData?.conceptCards?.map((card: any) => (
              <ConceptCard
                key={card.id}
                id={card.id}
                title={card.title}
                explanation={card.explanation}
                icon={card.icon}
              />
            ))}
          </div>
        </div>

        {/* Quiz section */}
        {!showQuiz ? (
          <div className="mb-8 border-2 border-dashed border-primary rounded-lg p-6 bg-primary bg-opacity-10">
            <h2 className="text-xl font-bold text-sketch mb-2">Test Your Knowledge</h2>
            <p className="text-sketch-muted mb-4">
              Complete the quiz to reinforce what you've learned. Score 80% or higher to
              mark this chapter as complete.
            </p>
            <button
              onClick={() => setShowQuiz(true)}
              className="btn-sketch"
            >
                   {chapterData.quizQuestions.length} questionstions)
            </button>
          </div>
        ) : (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-sketch mb-4">Chapter Quiz</h2>
            <Quiz
              chapterId={chapters.find((ch) => ch.chapterNumber === chapterNumber)?.id || 0}
              questions={chapterData.quizQuestions}
              onComplete={handleQuizComplete}
            />
          </div>
        )}

        {/* Navigation */}
        <div className="flex gap-4 mt-8">
          <button
            onClick={handlePrevious}
            disabled={chapterNumber === 1}
            className={`flex-1 btn-sketch flex items-center justify-center gap-2 ${
              chapterNumber === 1 ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>

          <button
            onClick={handleNext}
            disabled={chapterNumber === 11}
            className={`flex-1 btn-sketch flex items-center justify-center gap-2 ${
              chapterNumber === 11 ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Back to dashboard */}
        <div className="mt-8 text-center">
          <button
            onClick={() => navigate("/")}
            className="text-sketch-muted hover:text-sketch transition-colors"
          >
            ← Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
