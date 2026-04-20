import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { ChevronRight, Lock, CheckCircle, BookOpen } from "lucide-react";
import { useLocation } from "wouter";

interface RoadmapNode {
  chapterNumber: number;
  title: string;
  status: "locked" | "current" | "completed";
}

export function Roadmap() {
  const { user } = useAuth();
  const [, navigate] = useLocation();
  
  const { data: chapters } = trpc.chapters.getAll.useQuery();
  const { data: progress } = trpc.progress.getAll.useQuery(undefined, {
    enabled: !!user,
  });

  if (!chapters || !progress) {
    return <div className="text-sketch">Loading roadmap...</div>;
  }

  // Determine node status for each chapter
  const nodes: RoadmapNode[] = chapters.map((chapter) => {
    const chapterProgress = progress.find((p) => p.chapterId === chapter.id);
    const isCompleted = chapterProgress?.isCompleted === 1;
    const isCurrent = !isCompleted && (
      !progress.some((p) => p.isCompleted === 0) ||
      !progress.find((p) => p.chapterId === chapter.id)?.isCompleted
    );

    return {
      chapterNumber: chapter.chapterNumber,
      title: chapter.title,
      status: isCompleted ? "completed" : isCurrent ? "current" : "locked",
    };
  });

  const handleNodeClick = (chapterNumber: number) => {
    navigate(`/chapter/${chapterNumber}`);
  };

  return (
    <div className="w-full py-8">
      <h2 className="text-2xl font-bold text-sketch mb-8">Course Roadmap</h2>
      
      {/* Desktop view - horizontal roadmap */}
      <div className="hidden md:block overflow-x-auto pb-4">
        <div className="flex gap-2 min-w-max px-4">
          {nodes.map((node, index) => (
            <div key={node.chapterNumber} className="flex items-center">
              {/* Node */}
              <button
                onClick={() => handleNodeClick(node.chapterNumber)}
                className={`
                  w-24 h-24 rounded-lg border-2 border-dashed flex flex-col items-center justify-center
                  transition-all hover:shadow-sketch cursor-pointer relative group
                  ${node.status === "completed"
                    ? "bg-accent border-accent text-accent-foreground"
                    : node.status === "current"
                    ? "bg-primary border-primary text-primary-foreground shadow-sketch"
                    : "bg-muted border-muted text-muted-foreground opacity-60"
                  }
                `}
              >
                <div className="text-center">
                  {node.status === "completed" && (
                    <CheckCircle className="w-6 h-6 mx-auto mb-1" />
                  )}
                  {node.status === "current" && (
                    <BookOpen className="w-6 h-6 mx-auto mb-1" />
                  )}
                  {node.status === "locked" && (
                    <Lock className="w-6 h-6 mx-auto mb-1" />
                  )}
                  <span className="text-xs font-bold">Ch {node.chapterNumber}</span>
                </div>
                
                {/* Tooltip on hover */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-card border-2 border-dashed border-muted rounded text-xs text-sketch whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                  {node.title}
                </div>
              </button>

              {/* Connector line */}
              {index < nodes.length - 1 && (
                <div className="w-8 h-1 border-t-2 border-dashed border-muted mx-1" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Mobile view - vertical roadmap */}
      <div className="md:hidden space-y-4 px-4">
        {nodes.map((node) => (
          <button
            key={node.chapterNumber}
            onClick={() => handleNodeClick(node.chapterNumber)}
            className={`
              w-full p-4 rounded-lg border-2 border-dashed flex items-center justify-between
              transition-all hover:shadow-sketch
              ${node.status === "completed"
                ? "bg-accent border-accent text-accent-foreground"
                : node.status === "current"
                ? "bg-primary border-primary text-primary-foreground shadow-sketch"
                : "bg-muted border-muted text-muted-foreground opacity-60"
              }
            `}
          >
            <div className="flex items-center gap-3 text-left">
              {node.status === "completed" && (
                <CheckCircle className="w-5 h-5 flex-shrink-0" />
              )}
              {node.status === "current" && (
                <BookOpen className="w-5 h-5 flex-shrink-0" />
              )}
              {node.status === "locked" && (
                <Lock className="w-5 h-5 flex-shrink-0" />
              )}
              <div>
                <div className="font-bold text-sm">Chapter {node.chapterNumber}</div>
                <div className="text-xs opacity-75">{node.title}</div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 flex-shrink-0" />
          </button>
        ))}
      </div>

      {/* Progress summary */}
      <div className="mt-8 px-4">
        <div className="border-2 border-dashed border-muted rounded-lg p-4 bg-card">
          <div className="text-sm text-sketch-muted mb-2">Overall Progress</div>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <div className="w-full bg-muted rounded-full h-3 border border-dashed border-muted-foreground overflow-hidden">
                <div
                  className="bg-accent h-full transition-all duration-300"
                  style={{
                    width: `${Math.round(
                      (progress.filter((p) => p.isCompleted === 1).length /
                        chapters.length) *
                        100
                    )}%`,
                  }}
                />
              </div>
            </div>
            <div className="text-sm font-bold text-sketch">
              {progress.filter((p) => p.isCompleted === 1).length}/{chapters.length}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
