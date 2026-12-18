import Latex from "react-latex-next";

import { QuestionSubtopicBadge } from "@/components/elements/QuestionSubtopicBadge";
import { SolutionCollapsible } from "@/components/elements/SolutionCollapsible";
import type { QuestionWithSubtopicRelations } from "@/types/questions";
import { QuestionSolvedCard } from "../elements/QuestionSolvedCard";
import { Button } from "@/components/ui/button";
import { markAsSolved } from "@/app/actions/questions";
import { useState } from "react";
import { Loader2 } from "lucide-react";

interface QuestionCardProps {
  question: QuestionWithSubtopicRelations;
  onSolve: (questionId: number, solvedAt: string | null) => void;
}

export function QuestionCard({ question, onSolve }: QuestionCardProps) {
  const [isSaving, setIsSaving] = useState(false);

  const isSolved = question.question_user_junction.length > 0;
  const solvedAt = question.question_user_junction[0]?.created_at ?? null;

  const formattedDate = new Date(solvedAt).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "short",
      day: "numeric",
    },
  );

  async function handleToggleSolved() {
    setIsSaving(true);

    try {
      const solvedAt = await markAsSolved(question.id, isSolved);
      onSolve(question.id, solvedAt);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <article className="surface-panel min-w-0 p-5 sm:p-7">
      <div className="flex flex-col mb-5 flex-wrap gap-4">
        <div className="flex flex-wrap justify-between gap-3 items-baseline">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <p className="meta-badge">
                {question.subject}
              </p>
              {question.year_of_question && (
                <p className="meta-badge">
                  {question.year_of_question}
                </p>
              )}
            </div>
            <div className="flex flex-wrap items-baseline gap-2">
              {question.question_subtopic_junction.map((junction) => (
                <QuestionSubtopicBadge
                  key={junction.subtopic_id}
                  subtopic={junction.Subtopics}
                />
              ))}
            </div>
          </div>

          <QuestionSolvedCard
            attemptDate={formattedDate}
            isSolved={isSolved}
          />
        </div>
      </div>

      <div className="text-2xl font-bold mb-5 whitespace-pre-line">
        {question.question_title}
      </div>

      <div className="math-content mb-5 whitespace-pre-line">
        <Latex>{question.question_content}</Latex>
      </div>

      <div className="mb-5">
        <Button variant="outline" className={"w-full bg-muted/30 dark:bg-muted/30"} onClick={() => handleToggleSolved()} disabled={isSaving}>
          {isSaving 
            ? <Loader2 className="size-4 animate-spin"/>
            : isSolved ? "Mark as unsolved" : "Mark as solved"}
        </Button>
      </div>

      {question.question_solution && (
        <SolutionCollapsible contentText={question.question_solution} />
      )}
    </article>
  );
}
