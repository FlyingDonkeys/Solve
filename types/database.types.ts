export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      file_activity: {
        Row: {
          created_at: string
          event_type: string
          file_path: string
          id: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_type: string
          file_path: string
          id?: number
          user_id: string
        }
        Update: {
          created_at?: string
          event_type?: string
          file_path?: string
          id?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "file_activity_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string
          id: string
          is_restricted: boolean
          last_seen: string | null
          practice_count: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id: string
          is_restricted?: boolean
          last_seen?: string | null
          practice_count?: number
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          is_restricted?: boolean
          last_seen?: string | null
          practice_count?: number
        }
        Relationships: []
      }
      question_subtopic_junction: {
        Row: {
          created_at: string
          id: number
          question_id: number
          subtopic_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          question_id: number
          subtopic_id: number
        }
        Update: {
          created_at?: string
          id?: number
          question_id?: number
          subtopic_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "question_subtopic_junction_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "question_subtopic_junction_subtopic_id_fkey"
            columns: ["subtopic_id"]
            isOneToOne: false
            referencedRelation: "subtopics"
            referencedColumns: ["id"]
          },
        ]
      }
      question_user_junction: {
        Row: {
          created_at: string
          email: string | null
          question_id: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          question_id: number
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string | null
          question_id?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "question_user_junction_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "question_user_junction_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      questions: {
        Row: {
          created_at: string
          id: number
          question_content: string
          question_solution: string | null
          question_title: string
          subject: string
          video_id: string | null
          year_of_question: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          question_content: string
          question_solution?: string | null
          question_title: string
          subject?: string
          video_id?: string | null
          year_of_question?: number | null
        }
        Update: {
          created_at?: string
          id?: number
          question_content?: string
          question_solution?: string | null
          question_title?: string
          subject?: string
          video_id?: string | null
          year_of_question?: number | null
        }
        Relationships: []
      }
      resources: {
        Row: {
          bucket_id: string | null
          created_at: string
          id: number
          resource_difficulty:
            | Database["public"]["Enums"]["resource_dificulty"]
            | null
          resource_id: string
          resource_type: Database["public"]["Enums"]["resource_type"] | null
        }
        ComputedFields: never
        Insert: {
          bucket_id?: string | null
          created_at?: string
          id?: number
          resource_difficulty?:
            | Database["public"]["Enums"]["resource_dificulty"]
            | null
          resource_id: string
          resource_type?: Database["public"]["Enums"]["resource_type"] | null
        }
        Update: {
          bucket_id?: string | null
          created_at?: string
          id?: number
          resource_difficulty?:
            | Database["public"]["Enums"]["resource_dificulty"]
            | null
          resource_id?: string
          resource_type?: Database["public"]["Enums"]["resource_type"] | null
        }
        Relationships: []
      }
      subtopics: {
        Row: {
          created_at: string
          id: number
          related_topic_name: string | null
          subtopic_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          related_topic_name?: string | null
          subtopic_name: string
        }
        Update: {
          created_at?: string
          id?: number
          related_topic_name?: string | null
          subtopic_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "subtopics_related_topic_name_fkey"
            columns: ["related_topic_name"]
            isOneToOne: false
            referencedRelation: "topics"
            referencedColumns: ["topic_name"]
          },
        ]
      }
      topics: {
        Row: {
          created_at: string
          id: number
          topic_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          topic_name: string
        }
        Update: {
          created_at?: string
          id?: number
          topic_name?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      update_activity: { Args: Record<PropertyKey, never>; Returns: undefined }
    }
    Enums: {
      resource_dificulty: "Standard" | "Advanced" | "Further Reading"
      resource_type: "Notes" | "Practice Papers"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      resource_dificulty: ["Standard", "Advanced", "Further Reading"],
      resource_type: ["Notes", "Practice Papers"],
    },
  },
} as const
