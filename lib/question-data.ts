import "server-only";

import { adminClient } from "@/lib/supabase/client";
import { createClient } from "@/lib/supabase/server";
import { QUESTION_BATCH_SIZE } from "@/lib/questions";
import type { QuestionWithSubtopicRelations } from "@/types/questions";

export async function fetchQuestions(
  offset = 0,
): Promise<QuestionWithSubtopicRelations[]> {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new Error("Unauthorised");
  }

  const { data, error } = await adminClient
    .from("questions")
    .select(`
      *,
      question_subtopic_junction (
        subtopic_id,
        Subtopics: subtopics (*)
      ),
      question_user_junction (
        created_at
      )
    `)
    .eq("question_user_junction.user_id", user.id)
    .order("created_at", { ascending: false })
    .range(offset, offset + QUESTION_BATCH_SIZE - 1);

  if (error) {
    throw new Error(`Question fetch failed: ${error.message}`);
  }

  return (data as QuestionWithSubtopicRelations[]) ?? [];
}

export async function markAsSolved(questionId: number, isSolved: boolean) {
  if (!Number.isSafeInteger(questionId) || questionId <= 0 || typeof isSolved !== "boolean") {
    throw new Error("Invalid solved-status input");
  }

  // User must be authenticated to access this route
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser()

  if (error || !data.user) {
    throw new Error("Unauthorised")
  }

  const userId = data.user.id
  const email = data.user.email
  const { data: profile, error: profileError } = await adminClient
    .from("profiles")
    .select("is_restricted")
    .eq("id", userId)
    .single();

  if (profileError || !profile || profile.is_restricted) {
    throw new Error("Access denied");
  }

  // Check if question is solved
  if (isSolved) {
    const { error } = await adminClient
      .from('question_user_junction')
      .delete()
      .eq("question_id", questionId)
      .eq("user_id", userId)
    
      if (error) {
        throw error
      }
      return null
  } else {
    const { data, error } = await adminClient
      .from('question_user_junction')
      .insert([
        { "question_id": questionId, 
          "user_id": userId,
          "email": email
        },
      ])
      .select("created_at")
      .single()
    
    if (error || data === null) {
      throw error;
    }
    return data.created_at
  }
}
