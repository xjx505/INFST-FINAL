import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { ProgressRing } from "@/components/ProgressRing";
import { Roadmap } from "@/components/Roadmap";
import { useLocation } from "wouter";
import { ArrowRight, CheckCircle } from "lucide-react";

export default function Dashboard() {
  const { user } = useAuth();
  const [, navigate] = useLocation();

  const { data: chapters } = trpc.chapters.getAll.useQuery();
  const { data: progress } = trpc.progress.getAll.useQuery(undefined, {
    enabled: !!user,
  });

  if (!chapters || !progress) {
    return (
      <div className="min-h-screen bg-background text-sketch flex items-center justify-center">
        <div className="text-center">
          <div className="text-lg font-bold mb-2">Loading your dashboard...</div>
          <div className="text-sm text-sketch-muted">Please wait a moment</div>
        </div>
      </div>
    );
  }

  const completedCount = progress.filter((p) => p.isCompleted === 1).length;
  const nextIncompleteChapter = chapters.find((ch) => {
    const chProgress = progress.find((p) => p.chapterId === ch.id);
    return !chProgress || chProgress.isCompleted === 0;
  });

  const handleContinue = () => {
    if (nextIncompleteChapter) {
      navigate(`/chapter/${nextIncompleteChapter.chapterNumber}`);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero section */}
      <div className="border-b-2 border-dashed border-muted py-8 px-4">
        <div className="container max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-sketch mb-2">
            Hardware Study Pro
          </h1>
          <p className="text-sketch-muted text-lg">
            Master computer hardware through interactive learning
          </p>
        </div>
      </div>

      {/* Main content */}
      <div className="container max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Progress ring */}
          <div className="lg:col-span-1 flex justify-center lg:justify-start">
            <div className="border-2 border-dashed border-muted rounded-lg p-6 bg-card">
              <ProgressRing completed={completedCount} total={chapters.length} />
            </div>
          </div>

          {/* Welcome and CTA */}
          <div className="lg:col-span-2">
            <div className="border-2 border-dashed border-muted rounded-lg p-6 bg-card h-full flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-bold text-sketch mb-3">
                  Welcome back, {user?.name || "Learner"}!
                </h2>
                <p className="text-sketch-muted mb-4">
                  You're making great progress through the INFT1201 Hardware course.
                  Each chapter includes concept cards, visual diagrams, and interactive
                  quizzes to help you master computer hardware fundamentals.
                </p>

                {completedCount === chapters.length ? (
                  <div className="p-4 border-2 border-dashed border-accent rounded bg-accent bg-opacity-10 mb-4 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                    <div className="text-accent font-bold">
                      Congratulations! You've completed the entire course!
                    </div>
                  </div>
                ) : (
                  <div className="p-4 border-2 border-dashed border-primary rounded bg-primary bg-opacity-10 mb-4">
                    <div className="text-primary font-bold">
                      {nextIncompleteChapter && (
                        <>
                          Next: Chapter {nextIncompleteChapter.chapterNumber} -{" "}
                          {nextIncompleteChapter.title}
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Continue CTA */}
              {completedCount < chapters.length && nextIncompleteChapter && (
                <button
                  onClick={handleContinue}
                  className="w-full btn-sketch flex items-center justify-center gap-2 mt-4 !text-foreground no-underline"
                  style={{ color: '#1a1a1a' }}
                >
                  Continue Where You Left Off
                  <ArrowRight className="w-4 h-4" style={{ color: '#1a1a1a' }} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Roadmap section */}
        <div className="border-2 border-dashed border-muted rounded-lg p-6 bg-card">
          <Roadmap />
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <div className="border-2 border-dashed border-muted rounded-lg p-4 bg-card text-center">
            <div className="text-3xl font-bold text-accent mb-1">{chapters.length}</div>
            <div className="text-sm text-sketch-muted">Total Chapters</div>
          </div>
          <div className="border-2 border-dashed border-muted rounded-lg p-4 bg-card text-center">
            <div className="text-3xl font-bold text-primary mb-1">{completedCount}</div>
            <div className="text-sm text-sketch-muted">Completed</div>
          </div>
          <div className="border-2 border-dashed border-muted rounded-lg p-4 bg-card text-center">
            <div className="text-3xl font-bold text-accent mb-1">
              {Math.round((completedCount / chapters.length) * 100)}%
            </div>
            <div className="text-sm text-sketch-muted">Progress</div>
          </div>
        </div>
      </div>
    </div>
  );
}
