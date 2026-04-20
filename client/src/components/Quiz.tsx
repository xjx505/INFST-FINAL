import { useState } from "react";
import { CheckCircle, XCircle, RotateCcw } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";

interface QuizQuestion {
  id: string;
  type: "multiple-choice" | "scenario";
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
}

interface QuizProps {
  chapterId: number;
  questions: QuizQuestion[];
  onComplete?: (score: number) => void;
}

type QuestionState = "unanswered" | "answered" | "submitted";

export function Quiz({ chapterId, questions, onComplete }: QuizProps) {
  const { user } = useAuth();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [state, setState] = useState<QuestionState>("unanswered");
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  const submitQuiz = trpc.progress.submitQuiz.useMutation();

  const currentQuestion = questions[currentQuestionIndex];
  const selectedAnswer = currentQuestion ? answers[currentQuestion.id] : "";
  const isCorrect = currentQuestion ? selectedAnswer === currentQuestion.correctAnswer : false;

  const handleSelectAnswer = (answer: string) => {
    if (currentQuestion) {
      setAnswers((prev) => ({
        ...prev,
        [currentQuestion.id]: answer,
      }));
      setState("answered");
    }
  };

  const handleSubmitAnswer = () => {
    if (currentQuestion) {
      setState("submitted");
    }
  };

  const handleNext = async () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setState("unanswered");
    } else {
      // Quiz complete - submit all answers
      handleCompleteQuiz();
    }
  };

  const handleCompleteQuiz = async () => {
    if (!user) return;

    const responses = questions.map((q) => ({
      questionId: q.id,
      selectedAnswer: answers[q.id] || "",
      isCorrect: answers[q.id] === q.correctAnswer,
    }));

    const correctCount = responses.filter((r) => r.isCorrect).length;
    const calculatedScore = Math.round((correctCount / questions.length) * 100);

    try {
      const correctCount = responses.filter((r) => r.isCorrect).length;
      await submitQuiz.mutateAsync({
        chapterId,
        score: correctCount,
        totalQuestions: questions.length,
      });

      setScore(calculatedScore);
      setShowResults(true);
      onComplete?.(calculatedScore);
    } catch (error) {
      console.error("Failed to submit quiz:", error);
    }
  };

  const handleRetry = () => {
    setCurrentQuestionIndex(0);
    setAnswers({});
    setState("unanswered");
    setShowResults(false);
    setScore(0);
  };

  if (showResults) {
    const correctCount = Object.entries(answers).filter(
      ([qId, answer]) =>
        answer === questions.find((q) => q.id === qId)?.correctAnswer
    ).length;

    return (
      <div className="border-2 border-dashed border-muted rounded-lg p-6 bg-card">
        <div className="text-center mb-6">
          <div className="text-5xl font-bold text-accent mb-2">{score}%</div>
          <h3 className="text-xl font-bold text-sketch mb-2">Quiz Complete!</h3>
          <p className="text-sm text-sketch-muted">
            You got {correctCount} out of {questions.length} questions correct.
          </p>
        </div>

        {score >= 80 ? (
          <div className="mb-6 p-4 border-2 border-dashed border-accent rounded bg-accent bg-opacity-10">
            <div className="flex items-center gap-2 text-accent">
              <CheckCircle className="w-5 h-5" />
              <span className="font-bold">Excellent work! Chapter completed.</span>
            </div>
          </div>
        ) : (
          <div className="mb-6 p-4 border-2 border-dashed border-destructive rounded bg-destructive bg-opacity-10">
            <div className="flex items-center gap-2 text-destructive">
              <XCircle className="w-5 h-5" />
              <span className="font-bold">
                Keep learning! Try again to improve your score.
              </span>
            </div>
          </div>
        )}

        <button
          onClick={handleRetry}
          className="w-full btn-sketch flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          Retry Quiz
        </button>
      </div>
    );
  }

  return (
    <div className="border-2 border-dashed border-muted rounded-lg p-6 bg-card">
      {/* Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-bold text-sketch-muted">
            Question {currentQuestionIndex + 1} of {questions.length}
          </span>
          <span className="text-sm text-sketch-muted">
            {Math.round(((currentQuestionIndex + 1) / questions.length) * 100)}%
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-2 border border-dashed border-muted-foreground overflow-hidden">
          <div
            className="bg-accent h-full transition-all duration-300"
            style={{
              width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Question */}
      {currentQuestion && (
      <h3 className="text-lg font-bold text-sketch mb-4">{currentQuestion.question}</h3>
      )}

      {/* Options */}
      <div className="space-y-3 mb-6">
        {currentQuestion && currentQuestion.options?.map((option) => (
          <button
            key={option}
            onClick={() => handleSelectAnswer(option)}
            disabled={state === "submitted"}
            className={`
              w-full p-3 rounded-lg border-2 border-dashed text-left transition-all
              ${
                selectedAnswer === option
                  ? state === "submitted"
                    ? isCorrect
                      ? "border-accent bg-accent bg-opacity-10 text-accent"
                      : "border-destructive bg-destructive bg-opacity-10 text-destructive"
                    : "border-primary bg-primary bg-opacity-10 text-primary"
                  : state === "submitted" &&
                    option === currentQuestion?.correctAnswer
                  ? "border-accent bg-accent bg-opacity-10 text-accent"
                  : "border-muted text-sketch hover:border-primary hover:bg-primary hover:bg-opacity-5"
              }
            `}
          >
            <div className="flex items-center gap-2">
              <div
                className={`
                  w-4 h-4 rounded-full border-2 border-current flex items-center justify-center flex-shrink-0
                  ${selectedAnswer === option ? "bg-current" : ""}
                `}
              />
              <span className="text-sm">{option}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Explanation (shown after submission) */}
      {state === "submitted" && currentQuestion && (
        <div className="mb-6 p-4 border-2 border-dashed border-muted-foreground rounded bg-muted bg-opacity-30">
          <div className="text-xs font-bold text-sketch-muted mb-2">Explanation</div>
          <p className="text-sm text-sketch-muted">{currentQuestion.explanation}</p>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        {state === "answered" && (
          <button
            onClick={handleSubmitAnswer}
            className="flex-1 btn-sketch"
          >
            Submit Answer
          </button>
        )}

        {state === "submitted" && (
          <button
            onClick={handleNext}
            className="flex-1 btn-sketch"
          >
            {currentQuestionIndex < questions.length - 1
              ? "Next Question"
              : "See Results"}
          </button>
        )}

        {state === "unanswered" && (
          <div className="flex-1 p-3 rounded-lg border-2 border-dashed border-muted-foreground text-sketch-muted text-sm text-center">
            Select an answer to continue
          </div>
        )}
      </div>
    </div>
  );
}
