"use server";

import { markAsSolved as updateSolvedStatus } from "@/lib/question-data";

export async function markAsSolved(questionId: number, isSolved: boolean) {
  return updateSolvedStatus(questionId, isSolved);
}
