/**
 * Project-page projection of open cognitive questions.
 * Presentation cap must not hide a determinant or blocked question.
 * Importance remains Nora's cognitive judgment; Studio only orders the existing projection.
 */

export const COGNITIVE_QUESTION_PROJECTION_LIMIT = 8;

export type ProjectedCognitiveQuestion = {
  id: string;
  workId: string;
  text: string;
  status: string;
  importance: string;
  workStatus: string;
  interruptCause: string | null;
};

type WorkLike = {
  id: string;
  status: string;
  interruptCause: string | null;
  state: {
    questions: Array<{
      id: string;
      text: string;
      status: string;
      importance: string;
    }>;
  };
};

const IMPORTANCE_RANK: Record<string, number> = {
  DETERMINANT: 0,
  USEFUL: 1,
  OPTIONAL: 2,
};

function importanceRank(importance: string): number {
  return IMPORTANCE_RANK[importance] ?? 3;
}

function statusRank(status: string): number {
  return status === "BLOCKED" ? 0 : 1;
}

export function collectOpenCognitiveQuestions(
  works: WorkLike[],
): ProjectedCognitiveQuestion[] {
  return works
    .filter((work) => work.status === "OPEN" || work.status === "SUSPENDED")
    .flatMap((work) =>
      work.state.questions
        .filter((question) => question.status === "OPEN" || question.status === "BLOCKED")
        .map((question) => ({
          id: question.id,
          workId: work.id,
          text: question.text,
          status: question.status,
          importance: question.importance,
          workStatus: work.status,
          interruptCause: work.interruptCause,
        })),
    );
}

export function selectProjectedCognitiveQuestions(
  works: WorkLike[],
  limit = COGNITIVE_QUESTION_PROJECTION_LIMIT,
): ProjectedCognitiveQuestion[] {
  return collectOpenCognitiveQuestions(works)
    .map((question, index) => ({ question, index }))
    .sort((left, right) => {
      const importance =
        importanceRank(left.question.importance) - importanceRank(right.question.importance);
      if (importance !== 0) return importance;
      const status = statusRank(left.question.status) - statusRank(right.question.status);
      if (status !== 0) return status;
      return left.index - right.index;
    })
    .slice(0, Math.max(0, limit))
    .map((entry) => entry.question);
}
