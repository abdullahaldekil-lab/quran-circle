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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      admin_audit_log: {
        Row: {
          action_type: string
          actor_user_id: string | null
          created_at: string
          details: string | null
          id: string
          target_user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action_type: string
          actor_user_id?: string | null
          created_at?: string
          details?: string | null
          id?: string
          target_user_id?: string | null
        }
        Update: {
          action_type?: string
          actor_user_id?: string | null
          created_at?: string
          details?: string | null
          id?: string
          target_user_id?: string | null
        }
        Relationships: []
      }
      archive_batches: {
        Row: {
          academic_year_label: string | null
          created_at: string
          created_by: string | null
          cutoff_date: string
          id: string
          label: string
          restored_at: string | null
          restored_by: string | null
          stats: NonNullable<Json>
          status: string
          total_records: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          academic_year_label?: string | null
          created_at?: string
          created_by?: string | null
          cutoff_date: string
          id?: string
          label: string
          restored_at?: string | null
          restored_by?: string | null
          stats?: NonNullable<Json>
          status?: string
          total_records?: number
          updated_at?: string
        }
        Update: {
          academic_year_label?: string | null
          created_at?: string
          created_by?: string | null
          cutoff_date?: string
          id?: string
          label?: string
          restored_at?: string | null
          restored_by?: string | null
          stats?: NonNullable<Json>
          status?: string
          total_records?: number
          updated_at?: string
        }
        Relationships: []
      }
      attendance: {
        Row: {
          archived_at: string | null
          archived_batch_id: string | null
          attendance_date: string
          created_at: string
          halaqa_id: string
          id: string
          marked_at: string | null
          marked_by: string | null
          note: string | null
          status: Database["public"]["Enums"]["attendance_status"]
          student_id: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_batch_id?: string | null
          attendance_date?: string
          created_at?: string
          halaqa_id: string
          id?: string
          marked_at?: string | null
          marked_by?: string | null
          note?: string | null
          status?: Database["public"]["Enums"]["attendance_status"]
          student_id: string
        }
        Update: {
          archived_at?: string | null
          archived_batch_id?: string | null
          attendance_date?: string
          created_at?: string
          halaqa_id?: string
          id?: string
          marked_at?: string | null
          marked_by?: string | null
          note?: string | null
          status?: Database["public"]["Enums"]["attendance_status"]
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendance_archived_batch_id_fkey"
            columns: ["archived_batch_id"]
            isOneToOne: false
            referencedRelation: "archive_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      attendance_audit_log: {
        Row: {
          attendance_date: string
          attendance_id: string
          edited_at: string
          edited_by: string
          id: string
          new_status: string
          old_status: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          attendance_date: string
          attendance_id: string
          edited_at?: string
          edited_by: string
          id?: string
          new_status: string
          old_status: string
          student_id: string
        }
        Update: {
          attendance_date?: string
          attendance_id?: string
          edited_at?: string
          edited_by?: string
          id?: string
          new_status?: string
          old_status?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendance_audit_log_edited_by_fkey"
            columns: ["edited_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_audit_log_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      badges: {
        Row: {
          category: string
          created_at: string
          criteria_type: string | null
          description: string | null
          icon: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          criteria_type?: string | null
          description?: string | null
          icon?: string
          id?: string
          name: string
        }
        Update: {
          category?: string
          created_at?: string
          criteria_type?: string | null
          description?: string | null
          icon?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      bus_daily_log: {
        Row: {
          absent: boolean
          alighted_at: string | null
          boarded_at: string | null
          bus_id: string
          created_at: string
          id: string
          log_date: string
          recorded_by: string | null
          student_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          absent?: boolean
          alighted_at?: string | null
          boarded_at?: string | null
          bus_id: string
          created_at?: string
          id?: string
          log_date?: string
          recorded_by?: string | null
          student_id: string
          updated_at?: string
        }
        Update: {
          absent?: boolean
          alighted_at?: string | null
          boarded_at?: string | null
          bus_id?: string
          created_at?: string
          id?: string
          log_date?: string
          recorded_by?: string | null
          student_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "bus_daily_log_bus_id_fkey"
            columns: ["bus_id"]
            isOneToOne: false
            referencedRelation: "buses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bus_daily_log_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      buses: {
        Row: {
          active: boolean
          bus_name: string
          capacity: number
          created_at: string
          driver_name: string | null
          driver_phone: string | null
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          bus_name: string
          capacity?: number
          created_at?: string
          driver_name?: string | null
          driver_phone?: string | null
          id?: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          bus_name?: string
          capacity?: number
          created_at?: string
          driver_name?: string | null
          driver_phone?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      distinguished_students: {
        Row: {
          added_by: string | null
          date_added: string
          id: string
          is_star: boolean
          notes: string | null
          student_id: string
          track_id: string
        }
        ComputedFields: never
        Insert: {
          added_by?: string | null
          date_added?: string
          id?: string
          is_star?: boolean
          notes?: string | null
          student_id: string
          track_id: string
        }
        Update: {
          added_by?: string | null
          date_added?: string
          id?: string
          is_star?: boolean
          notes?: string | null
          student_id?: string
          track_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "distinguished_students_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "distinguished_students_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "excellence_tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      documents: {
        Row: {
          category: string
          created_at: string
          created_by: string | null
          description: string | null
          external_url: string
          file_size: number | null
          file_type: string | null
          file_url: string | null
          id: string
          title: string
          updated_at: string
          visibility: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          external_url: string
          file_size?: number | null
          file_type?: string | null
          file_url?: string | null
          id?: string
          title: string
          updated_at?: string
          visibility?: string
        }
        Update: {
          category?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          external_url?: string
          file_size?: number | null
          file_type?: string | null
          file_url?: string | null
          id?: string
          title?: string
          updated_at?: string
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "documents_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      enrollment_requests: {
        Row: {
          assigned_halaqa_id: string | null
          converted_guardian_id: string | null
          converted_student_id: string | null
          created_at: string
          form_data: Json | null
          guardian_full_name: string
          guardian_phone: string
          id: string
          ip_address: string | null
          notes: string | null
          preferred_time: string | null
          rejection_reason: string | null
          requested_halaqa_id: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: Database["public"]["Enums"]["enrollment_request_status"]
          student_birth_year: number | null
          student_full_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_halaqa_id?: string | null
          converted_guardian_id?: string | null
          converted_student_id?: string | null
          created_at?: string
          form_data?: Json | null
          guardian_full_name: string
          guardian_phone: string
          id?: string
          ip_address?: string | null
          notes?: string | null
          preferred_time?: string | null
          rejection_reason?: string | null
          requested_halaqa_id?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["enrollment_request_status"]
          student_birth_year?: number | null
          student_full_name: string
          updated_at?: string
        }
        Update: {
          assigned_halaqa_id?: string | null
          converted_guardian_id?: string | null
          converted_student_id?: string | null
          created_at?: string
          form_data?: Json | null
          guardian_full_name?: string
          guardian_phone?: string
          id?: string
          ip_address?: string | null
          notes?: string | null
          preferred_time?: string | null
          rejection_reason?: string | null
          requested_halaqa_id?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["enrollment_request_status"]
          student_birth_year?: number | null
          student_full_name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "enrollment_requests_assigned_halaqa_id_fkey"
            columns: ["assigned_halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrollment_requests_assigned_halaqa_id_fkey"
            columns: ["assigned_halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrollment_requests_assigned_halaqa_id_fkey"
            columns: ["assigned_halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrollment_requests_converted_student_id_fkey"
            columns: ["converted_student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrollment_requests_requested_halaqa_id_fkey"
            columns: ["requested_halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrollment_requests_requested_halaqa_id_fkey"
            columns: ["requested_halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrollment_requests_requested_halaqa_id_fkey"
            columns: ["requested_halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrollment_requests_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      excellence_attendance: {
        Row: {
          archived_at: string | null
          archived_batch_id: string | null
          created_at: string
          id: string
          is_present: boolean
          notes: string | null
          session_id: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_batch_id?: string | null
          created_at?: string
          id?: string
          is_present?: boolean
          notes?: string | null
          session_id: string
          student_id: string
        }
        Update: {
          archived_at?: string | null
          archived_batch_id?: string | null
          created_at?: string
          id?: string
          is_present?: boolean
          notes?: string | null
          session_id?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "excellence_attendance_archived_batch_id_fkey"
            columns: ["archived_batch_id"]
            isOneToOne: false
            referencedRelation: "archive_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "excellence_attendance_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "excellence_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      excellence_elite_students: {
        Row: {
          added_by: string | null
          created_at: string
          halaqa_id: string
          id: string
          notes: string | null
          student_id: string
        }
        ComputedFields: never
        Insert: {
          added_by?: string | null
          created_at?: string
          halaqa_id: string
          id?: string
          notes?: string | null
          student_id: string
        }
        Update: {
          added_by?: string | null
          created_at?: string
          halaqa_id?: string
          id?: string
          notes?: string | null
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "excellence_elite_students_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "excellence_elite_students_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "excellence_elite_students_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
        ]
      }
      excellence_monthly_report: {
        Row: {
          average_score: number | null
          created_at: string
          final_rank: number | null
          halaqa_id: string | null
          id: string
          month: number
          student_id: string
          total_attendance: number | null
          total_hizb: number | null
          total_pages: number | null
          total_sessions: number | null
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          average_score?: number | null
          created_at?: string
          final_rank?: number | null
          halaqa_id?: string | null
          id?: string
          month: number
          student_id: string
          total_attendance?: number | null
          total_hizb?: number | null
          total_pages?: number | null
          total_sessions?: number | null
          updated_at?: string
          year: number
        }
        Update: {
          average_score?: number | null
          created_at?: string
          final_rank?: number | null
          halaqa_id?: string | null
          id?: string
          month?: number
          student_id?: string
          total_attendance?: number | null
          total_hizb?: number | null
          total_pages?: number | null
          total_sessions?: number | null
          updated_at?: string
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "excellence_monthly_report_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "excellence_monthly_report_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "excellence_monthly_report_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
        ]
      }
      excellence_performance: {
        Row: {
          archived_at: string | null
          archived_batch_id: string | null
          created_at: string
          hizb_count: number | null
          id: string
          lahon_count: number | null
          mistakes_count: number | null
          pages_displayed: number | null
          rank_in_group: number | null
          session_id: string
          student_id: string
          total_score: number | null
          updated_at: string
          warnings_count: number | null
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_batch_id?: string | null
          created_at?: string
          hizb_count?: number | null
          id?: string
          lahon_count?: number | null
          mistakes_count?: number | null
          pages_displayed?: number | null
          rank_in_group?: number | null
          session_id: string
          student_id: string
          total_score?: number | null
          updated_at?: string
          warnings_count?: number | null
        }
        Update: {
          archived_at?: string | null
          archived_batch_id?: string | null
          created_at?: string
          hizb_count?: number | null
          id?: string
          lahon_count?: number | null
          mistakes_count?: number | null
          pages_displayed?: number | null
          rank_in_group?: number | null
          session_id?: string
          student_id?: string
          total_score?: number | null
          updated_at?: string
          warnings_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "excellence_performance_archived_batch_id_fkey"
            columns: ["archived_batch_id"]
            isOneToOne: false
            referencedRelation: "archive_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "excellence_performance_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "excellence_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      excellence_sessions: {
        Row: {
          archived_at: string | null
          archived_batch_id: string | null
          created_at: string
          created_by: string | null
          halaqa_id: string | null
          id: string
          notes: string | null
          session_date: string
          session_hijri_date: string | null
          total_hizb_in_session: number | null
          total_pages_displayed: number | null
          track_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_batch_id?: string | null
          created_at?: string
          created_by?: string | null
          halaqa_id?: string | null
          id?: string
          notes?: string | null
          session_date?: string
          session_hijri_date?: string | null
          total_hizb_in_session?: number | null
          total_pages_displayed?: number | null
          track_id?: string | null
          updated_at?: string
        }
        Update: {
          archived_at?: string | null
          archived_batch_id?: string | null
          created_at?: string
          created_by?: string | null
          halaqa_id?: string | null
          id?: string
          notes?: string | null
          session_date?: string
          session_hijri_date?: string | null
          total_hizb_in_session?: number | null
          total_pages_displayed?: number | null
          track_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "excellence_sessions_archived_batch_id_fkey"
            columns: ["archived_batch_id"]
            isOneToOne: false
            referencedRelation: "archive_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "excellence_sessions_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "excellence_sessions_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "excellence_sessions_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "excellence_sessions_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "excellence_tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      excellence_settings: {
        Row: {
          created_at: string
          deduction_per_lahn: number
          deduction_per_mistake: number
          deduction_per_warning: number
          id: string
          max_grade: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deduction_per_lahn?: number
          deduction_per_mistake?: number
          deduction_per_warning?: number
          id?: string
          max_grade?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          deduction_per_lahn?: number
          deduction_per_mistake?: number
          deduction_per_warning?: number
          id?: string
          max_grade?: number
          updated_at?: string
        }
        Relationships: []
      }
      excellence_track_settings: {
        Row: {
          auto_notify_parent: boolean | null
          auto_remove_on_failure: boolean | null
          created_at: string
          id: string
          min_attendance_rate: number | null
          min_hizb_count: number | null
          min_monthly_performance: number | null
          track_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auto_notify_parent?: boolean | null
          auto_remove_on_failure?: boolean | null
          created_at?: string
          id?: string
          min_attendance_rate?: number | null
          min_hizb_count?: number | null
          min_monthly_performance?: number | null
          track_id: string
          updated_at?: string
        }
        Update: {
          auto_notify_parent?: boolean | null
          auto_remove_on_failure?: boolean | null
          created_at?: string
          id?: string
          min_attendance_rate?: number | null
          min_hizb_count?: number | null
          min_monthly_performance?: number | null
          track_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "excellence_track_settings_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: true
            referencedRelation: "excellence_tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      excellence_tracks: {
        Row: {
          created_at: string
          created_by: string | null
          criteria: Json | null
          description: string | null
          id: string
          is_active: boolean
          track_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          criteria?: Json | null
          description?: string | null
          id?: string
          is_active?: boolean
          track_name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          criteria?: Json | null
          description?: string | null
          id?: string
          is_active?: boolean
          track_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      financial_accounts: {
        Row: {
          account_name: string
          bank_name: string | null
          created_at: string
          created_by: string | null
          iban: string | null
          id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_name: string
          bank_name?: string | null
          created_at?: string
          created_by?: string | null
          iban?: string | null
          id?: string
          status?: string
          updated_at?: string
        }
        Update: {
          account_name?: string
          bank_name?: string | null
          created_at?: string
          created_by?: string | null
          iban?: string | null
          id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "financial_accounts_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      financial_audit_log: {
        Row: {
          action: string
          details: string | null
          id: string
          performed_at: string
          performed_by: string | null
          transaction_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          details?: string | null
          id?: string
          performed_at?: string
          performed_by?: string | null
          transaction_id?: string | null
        }
        Update: {
          action?: string
          details?: string | null
          id?: string
          performed_at?: string
          performed_by?: string | null
          transaction_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "financial_audit_log_performed_by_fkey"
            columns: ["performed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financial_audit_log_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "financial_transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      financial_transactions: {
        Row: {
          account_id: string
          amount: number
          approved_at: string | null
          approved_by: string | null
          attachment_url: string | null
          category: string
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          reference_number: string | null
          status: string
          transaction_date: string
          transaction_type: Database["public"]["Enums"]["transaction_type"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_id: string
          amount: number
          approved_at?: string | null
          approved_by?: string | null
          attachment_url?: string | null
          category: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          reference_number?: string | null
          status?: string
          transaction_date?: string
          transaction_type: Database["public"]["Enums"]["transaction_type"]
          updated_at?: string
        }
        Update: {
          account_id?: string
          amount?: number
          approved_at?: string | null
          approved_by?: string | null
          attachment_url?: string | null
          category?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          reference_number?: string | null
          status?: string
          transaction_date?: string
          transaction_type?: Database["public"]["Enums"]["transaction_type"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "financial_transactions_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "financial_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financial_transactions_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financial_transactions_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      guardian_edit_log: {
        Row: {
          created_at: string
          guardian_id: string
          id: string
          new_values: NonNullable<Json>
          old_values: NonNullable<Json>
          student_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          guardian_id: string
          id?: string
          new_values?: NonNullable<Json>
          old_values?: NonNullable<Json>
          student_id: string
        }
        Update: {
          created_at?: string
          guardian_id?: string
          id?: string
          new_values?: NonNullable<Json>
          old_values?: NonNullable<Json>
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "guardian_edit_log_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      guardian_link_requests: {
        Row: {
          created_at: string
          guardian_id: string
          id: string
          matched_student_id: string | null
          rejection_reason: string | null
          relationship: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          student_name_hint: string | null
          student_national_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          guardian_id: string
          id?: string
          matched_student_id?: string | null
          rejection_reason?: string | null
          relationship?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          student_name_hint?: string | null
          student_national_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          guardian_id?: string
          id?: string
          matched_student_id?: string | null
          rejection_reason?: string | null
          relationship?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          student_name_hint?: string | null
          student_national_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "guardian_link_requests_guardian_id_fkey"
            columns: ["guardian_id"]
            isOneToOne: false
            referencedRelation: "guardian_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guardian_link_requests_matched_student_id_fkey"
            columns: ["matched_student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      guardian_messages: {
        Row: {
          body: string
          created_at: string
          guardian_id: string
          id: string
          recipient_role: string
          replied_at: string | null
          replied_by: string | null
          reply: string | null
          status: string
          student_id: string | null
          subject: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          guardian_id: string
          id?: string
          recipient_role?: string
          replied_at?: string | null
          replied_by?: string | null
          reply?: string | null
          status?: string
          student_id?: string | null
          subject: string
          updated_at?: string
        }
        Update: {
          body?: string
          created_at?: string
          guardian_id?: string
          id?: string
          recipient_role?: string
          replied_at?: string | null
          replied_by?: string | null
          reply?: string | null
          status?: string
          student_id?: string | null
          subject?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "guardian_messages_guardian_id_fkey"
            columns: ["guardian_id"]
            isOneToOne: false
            referencedRelation: "guardian_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guardian_messages_replied_by_fkey"
            columns: ["replied_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guardian_messages_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      guardian_profiles: {
        Row: {
          approval_status: string
          approved_at: string | null
          approved_by: string | null
          created_at: string
          full_name: string
          id: string
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approval_status?: string
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          full_name: string
          id: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          approval_status?: string
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          full_name?: string
          id?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      guardian_students: {
        Row: {
          active: boolean
          created_at: string
          guardian_id: string
          id: string
          relationship: string | null
          student_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          guardian_id: string
          id?: string
          relationship?: string | null
          student_id: string
        }
        Update: {
          active?: boolean
          created_at?: string
          guardian_id?: string
          id?: string
          relationship?: string | null
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "guardian_students_guardian_id_fkey"
            columns: ["guardian_id"]
            isOneToOne: false
            referencedRelation: "guardian_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guardian_students_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      halaqat: {
        Row: {
          active: boolean
          assistant_teacher_id: string | null
          capacity_max: number
          created_at: string
          id: string
          level_track_id: string | null
          location: string | null
          name: string
          schedule: string | null
          talqeen_curriculum_id: string | null
          teacher_id: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          assistant_teacher_id?: string | null
          capacity_max?: number
          created_at?: string
          id?: string
          level_track_id?: string | null
          location?: string | null
          name: string
          schedule?: string | null
          talqeen_curriculum_id?: string | null
          teacher_id?: string | null
        }
        Update: {
          active?: boolean
          assistant_teacher_id?: string | null
          capacity_max?: number
          created_at?: string
          id?: string
          level_track_id?: string | null
          location?: string | null
          name?: string
          schedule?: string | null
          talqeen_curriculum_id?: string | null
          teacher_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "halaqat_assistant_teacher_id_fkey"
            columns: ["assistant_teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "halaqat_level_track_id_fkey"
            columns: ["level_track_id"]
            isOneToOne: false
            referencedRelation: "level_tracks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "halaqat_talqeen_curriculum_id_fkey"
            columns: ["talqeen_curriculum_id"]
            isOneToOne: false
            referencedRelation: "talqeen_curricula"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "halaqat_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      himmah_assignments: {
        Row: {
          created_at: string
          day_id: string
          halaqa_id: string | null
          id: string
          participant_id: string | null
          reviewer_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          day_id: string
          halaqa_id?: string | null
          id?: string
          participant_id?: string | null
          reviewer_id: string
        }
        Update: {
          created_at?: string
          day_id?: string
          halaqa_id?: string | null
          id?: string
          participant_id?: string | null
          reviewer_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "himmah_assignments_day_id_fkey"
            columns: ["day_id"]
            isOneToOne: false
            referencedRelation: "himmah_days"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "himmah_assignments_participant_id_fkey"
            columns: ["participant_id"]
            isOneToOne: false
            referencedRelation: "himmah_participants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "himmah_assignments_reviewer_id_fkey"
            columns: ["reviewer_id"]
            isOneToOne: false
            referencedRelation: "himmah_reviewers"
            referencedColumns: ["id"]
          },
        ]
      }
      himmah_attempts: {
        Row: {
          approved_at: string | null
          attempt_no: number
          duration_seconds: number | null
          ended_at: string | null
          equivalent_errors: number | null
          error_weight: number | null
          fail_threshold: number | null
          hizb: number
          id: string
          manual_score: number | null
          melodies: number
          mistakes: number
          participant_id: string
          paused_at: string | null
          paused_seconds: number
          request_id: string
          reviewer_id: string
          score: number | null
          scoring: Json | null
          started_at: string
          status: string
          warnings: number
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          attempt_no: number
          duration_seconds?: number | null
          ended_at?: string | null
          equivalent_errors?: number | null
          error_weight?: number | null
          fail_threshold?: number | null
          hizb: number
          id?: string
          manual_score?: number | null
          melodies?: number
          mistakes?: number
          participant_id: string
          paused_at?: string | null
          paused_seconds?: number
          request_id: string
          reviewer_id: string
          score?: number | null
          scoring?: Json | null
          started_at?: string
          status?: string
          warnings?: number
        }
        Update: {
          approved_at?: string | null
          attempt_no?: number
          duration_seconds?: number | null
          ended_at?: string | null
          equivalent_errors?: number | null
          error_weight?: number | null
          fail_threshold?: number | null
          hizb?: number
          id?: string
          manual_score?: number | null
          melodies?: number
          mistakes?: number
          participant_id?: string
          paused_at?: string | null
          paused_seconds?: number
          request_id?: string
          reviewer_id?: string
          score?: number | null
          scoring?: Json | null
          started_at?: string
          status?: string
          warnings?: number
        }
        Relationships: [
          {
            foreignKeyName: "himmah_attempts_participant_id_fkey"
            columns: ["participant_id"]
            isOneToOne: false
            referencedRelation: "himmah_participants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "himmah_attempts_reviewer_id_fkey"
            columns: ["reviewer_id"]
            isOneToOne: false
            referencedRelation: "himmah_reviewers"
            referencedColumns: ["id"]
          },
        ]
      }
      himmah_audit: {
        Row: {
          action: string
          actor_id: string | null
          attempt_id: string | null
          created_at: string
          day_id: string
          id: string
          new_value: Json | null
          previous_value: Json | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          attempt_id?: string | null
          created_at?: string
          day_id: string
          id?: string
          new_value?: Json | null
          previous_value?: Json | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          attempt_id?: string | null
          created_at?: string
          day_id?: string
          id?: string
          new_value?: Json | null
          previous_value?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "himmah_audit_attempt_id_fkey"
            columns: ["attempt_id"]
            isOneToOne: false
            referencedRelation: "himmah_attempts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "himmah_audit_day_id_fkey"
            columns: ["day_id"]
            isOneToOne: false
            referencedRelation: "himmah_days"
            referencedColumns: ["id"]
          },
        ]
      }
      himmah_days: {
        Row: {
          association_logo_url: string
          certificate_note: string
          certificate_title: string
          created_at: string
          created_by: string
          day_date: string
          display_key: string
          error_weight: number
          expires_at: string
          fail_threshold: number
          grade_bounds: NonNullable<Json>
          halaqa_ids: string[]
          id: string
          invite_key: string
          logo_url: string
          manager_name: string
          melody_deduction: number
          minimum_duration_seconds: number
          mistake_deduction: number
          pass_score: number
          pause_limit_seconds: number
          ranking_mode: string
          registration_open: boolean
          session_id: string
          stamp_url: string
          time_limit_seconds: number
          title: string
          total_score: number
          warning_deduction: number
        }
        ComputedFields: never
        Insert: {
          association_logo_url?: string
          certificate_note?: string
          certificate_title?: string
          created_at?: string
          created_by: string
          day_date: string
          display_key?: string
          error_weight?: number
          expires_at?: string
          fail_threshold?: number
          grade_bounds?: NonNullable<Json>
          halaqa_ids?: string[]
          id?: string
          invite_key?: string
          logo_url?: string
          manager_name?: string
          melody_deduction?: number
          minimum_duration_seconds?: number
          mistake_deduction?: number
          pass_score?: number
          pause_limit_seconds?: number
          ranking_mode?: string
          registration_open?: boolean
          session_id: string
          stamp_url?: string
          time_limit_seconds?: number
          title: string
          total_score?: number
          warning_deduction?: number
        }
        Update: {
          association_logo_url?: string
          certificate_note?: string
          certificate_title?: string
          created_at?: string
          created_by?: string
          day_date?: string
          display_key?: string
          error_weight?: number
          expires_at?: string
          fail_threshold?: number
          grade_bounds?: NonNullable<Json>
          halaqa_ids?: string[]
          id?: string
          invite_key?: string
          logo_url?: string
          manager_name?: string
          melody_deduction?: number
          minimum_duration_seconds?: number
          mistake_deduction?: number
          pass_score?: number
          pause_limit_seconds?: number
          ranking_mode?: string
          registration_open?: boolean
          session_id?: string
          stamp_url?: string
          time_limit_seconds?: number
          title?: string
          total_score?: number
          warning_deduction?: number
        }
        Relationships: [
          {
            foreignKeyName: "himmah_days_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "narration_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      himmah_participants: {
        Row: {
          attended_at: string | null
          attended_by_name: string | null
          day_id: string
          halaqa_id: string
          halaqa_name: string
          hizbs: number[]
          id: string
          present: boolean
          student_id: string
          student_name: string
          teacher_name: string
        }
        ComputedFields: never
        Insert: {
          attended_at?: string | null
          attended_by_name?: string | null
          day_id: string
          halaqa_id: string
          halaqa_name: string
          hizbs: number[]
          id?: string
          present?: boolean
          student_id: string
          student_name: string
          teacher_name?: string
        }
        Update: {
          attended_at?: string | null
          attended_by_name?: string | null
          day_id?: string
          halaqa_id?: string
          halaqa_name?: string
          hizbs?: number[]
          id?: string
          present?: boolean
          student_id?: string
          student_name?: string
          teacher_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "himmah_participants_day_id_fkey"
            columns: ["day_id"]
            isOneToOne: false
            referencedRelation: "himmah_days"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "himmah_participants_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "himmah_participants_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "himmah_participants_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "himmah_participants_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      himmah_reopenings: {
        Row: {
          day_id: string
          hizb: number
          id: string
          participant_id: string
          reopened_at: string
          reopened_by: string | null
        }
        ComputedFields: never
        Insert: {
          day_id: string
          hizb: number
          id?: string
          participant_id: string
          reopened_at?: string
          reopened_by?: string | null
        }
        Update: {
          day_id?: string
          hizb?: number
          id?: string
          participant_id?: string
          reopened_at?: string
          reopened_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "himmah_reopenings_day_id_fkey"
            columns: ["day_id"]
            isOneToOne: false
            referencedRelation: "himmah_days"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "himmah_reopenings_participant_id_fkey"
            columns: ["participant_id"]
            isOneToOne: false
            referencedRelation: "himmah_participants"
            referencedColumns: ["id"]
          },
        ]
      }
      himmah_reviewers: {
        Row: {
          active: boolean
          code_hash: string | null
          code_issued_at: string | null
          created_at: string
          day_id: string
          full_name: string
          id: string
          phone: string
          status: string
          token_hash: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code_hash?: string | null
          code_issued_at?: string | null
          created_at?: string
          day_id: string
          full_name: string
          id?: string
          phone?: string
          status?: string
          token_hash?: string | null
          user_id?: string | null
        }
        Update: {
          active?: boolean
          code_hash?: string | null
          code_issued_at?: string | null
          created_at?: string
          day_id?: string
          full_name?: string
          id?: string
          phone?: string
          status?: string
          token_hash?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "himmah_reviewers_day_id_fkey"
            columns: ["day_id"]
            isOneToOne: false
            referencedRelation: "himmah_days"
            referencedColumns: ["id"]
          },
        ]
      }
      holidays: {
        Row: {
          created_at: string
          created_by: string | null
          end_date: string
          holiday_type: string
          id: string
          start_date: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          end_date: string
          holiday_type?: string
          id?: string
          start_date: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          end_date?: string
          holiday_type?: string
          id?: string
          start_date?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "holidays_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      instructions: {
        Row: {
          body: string | null
          created_at: string
          from_manager_id: string
          id: string
          priority: string | null
          status: Database["public"]["Enums"]["instruction_status"]
          teacher_comment: string | null
          title: string
          to_teacher_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          from_manager_id: string
          id?: string
          priority?: string | null
          status?: Database["public"]["Enums"]["instruction_status"]
          teacher_comment?: string | null
          title: string
          to_teacher_id?: string | null
          updated_at?: string
        }
        Update: {
          body?: string | null
          created_at?: string
          from_manager_id?: string
          id?: string
          priority?: string | null
          status?: Database["public"]["Enums"]["instruction_status"]
          teacher_comment?: string | null
          title?: string
          to_teacher_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "instructions_from_manager_id_fkey"
            columns: ["from_manager_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "instructions_to_teacher_id_fkey"
            columns: ["to_teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      internal_request_replies: {
        Row: {
          body: string
          created_at: string
          from_user_id: string
          id: string
          request_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          from_user_id: string
          id?: string
          request_id: string
        }
        Update: {
          body?: string
          created_at?: string
          from_user_id?: string
          id?: string
          request_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "internal_request_replies_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "internal_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      internal_requests: {
        Row: {
          body: string | null
          created_at: string
          due_date: string | null
          from_user_id: string
          id: string
          priority: Database["public"]["Enums"]["request_priority"]
          request_type: Database["public"]["Enums"]["request_type"]
          status: Database["public"]["Enums"]["request_status"]
          title: string
          to_role: string | null
          to_user_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          due_date?: string | null
          from_user_id: string
          id?: string
          priority?: Database["public"]["Enums"]["request_priority"]
          request_type?: Database["public"]["Enums"]["request_type"]
          status?: Database["public"]["Enums"]["request_status"]
          title: string
          to_role?: string | null
          to_user_id?: string | null
          updated_at?: string
        }
        Update: {
          body?: string | null
          created_at?: string
          due_date?: string | null
          from_user_id?: string
          id?: string
          priority?: Database["public"]["Enums"]["request_priority"]
          request_type?: Database["public"]["Enums"]["request_type"]
          status?: Database["public"]["Enums"]["request_status"]
          title?: string
          to_role?: string | null
          to_user_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      level_branches: {
        Row: {
          branch_number: number
          created_at: string
          description: string | null
          id: string
          level_track_id: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          branch_number: number
          created_at?: string
          description?: string | null
          id?: string
          level_track_id: string
          sort_order?: number
        }
        Update: {
          branch_number?: number
          created_at?: string
          description?: string | null
          id?: string
          level_track_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "level_branches_level_track_id_fkey"
            columns: ["level_track_id"]
            isOneToOne: false
            referencedRelation: "level_tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      level_parts: {
        Row: {
          branch_id: string
          created_at: string
          id: string
          level_track_id: string
          part_number: number
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          branch_id: string
          created_at?: string
          id?: string
          level_track_id: string
          part_number: number
          sort_order?: number
        }
        Update: {
          branch_id?: string
          created_at?: string
          id?: string
          level_track_id?: string
          part_number?: number
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "level_parts_branch_id_fkey"
            columns: ["branch_id"]
            isOneToOne: false
            referencedRelation: "level_branches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "level_parts_level_track_id_fkey"
            columns: ["level_track_id"]
            isOneToOne: false
            referencedRelation: "level_tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      level_tracks: {
        Row: {
          active: boolean
          branches_count: number
          created_at: string
          description: string | null
          id: string
          level_number: number
          name: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          branches_count?: number
          created_at?: string
          description?: string | null
          id?: string
          level_number: number
          name: string
          sort_order?: number
        }
        Update: {
          active?: boolean
          branches_count?: number
          created_at?: string
          description?: string | null
          id?: string
          level_number?: number
          name?: string
          sort_order?: number
        }
        Relationships: []
      }
      madarij_daily_progress: {
        Row: {
          archived_at: string | null
          archived_batch_id: string | null
          created_at: string
          enrollment_id: string
          execution: string | null
          grade: number | null
          id: string
          linking: string | null
          listening: number | null
          memorization: string | null
          mistakes_count: number | null
          progress_date: string
          repetition_after: number | null
          repetition_before: number | null
          review: string | null
          student_id: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_batch_id?: string | null
          created_at?: string
          enrollment_id: string
          execution?: string | null
          grade?: number | null
          id?: string
          linking?: string | null
          listening?: number | null
          memorization?: string | null
          mistakes_count?: number | null
          progress_date?: string
          repetition_after?: number | null
          repetition_before?: number | null
          review?: string | null
          student_id: string
        }
        Update: {
          archived_at?: string | null
          archived_batch_id?: string | null
          created_at?: string
          enrollment_id?: string
          execution?: string | null
          grade?: number | null
          id?: string
          linking?: string | null
          listening?: number | null
          memorization?: string | null
          mistakes_count?: number | null
          progress_date?: string
          repetition_after?: number | null
          repetition_before?: number | null
          review?: string | null
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "madarij_daily_progress_archived_batch_id_fkey"
            columns: ["archived_batch_id"]
            isOneToOne: false
            referencedRelation: "archive_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "madarij_daily_progress_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "madarij_enrollments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "madarij_daily_progress_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      madarij_enrollments: {
        Row: {
          branch_id: string | null
          created_at: string
          daily_pace: number
          days_planned: number | null
          end_date: string | null
          failed_attempts: number
          hizb_number: number
          id: string
          level_downgraded: boolean
          level_part_id: string | null
          level_track_id: string | null
          pace_notes: string | null
          part_number: number
          previous_track_id: string | null
          start_date: string
          status: string
          student_id: string
          track_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          branch_id?: string | null
          created_at?: string
          daily_pace?: number
          days_planned?: number | null
          end_date?: string | null
          failed_attempts?: number
          hizb_number?: number
          id?: string
          level_downgraded?: boolean
          level_part_id?: string | null
          level_track_id?: string | null
          pace_notes?: string | null
          part_number?: number
          previous_track_id?: string | null
          start_date?: string
          status?: string
          student_id: string
          track_id: string
          updated_at?: string
        }
        Update: {
          branch_id?: string | null
          created_at?: string
          daily_pace?: number
          days_planned?: number | null
          end_date?: string | null
          failed_attempts?: number
          hizb_number?: number
          id?: string
          level_downgraded?: boolean
          level_part_id?: string | null
          level_track_id?: string | null
          pace_notes?: string | null
          part_number?: number
          previous_track_id?: string | null
          start_date?: string
          status?: string
          student_id?: string
          track_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "madarij_enrollments_branch_id_fkey"
            columns: ["branch_id"]
            isOneToOne: false
            referencedRelation: "level_branches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "madarij_enrollments_level_part_id_fkey"
            columns: ["level_part_id"]
            isOneToOne: false
            referencedRelation: "level_parts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "madarij_enrollments_level_track_id_fkey"
            columns: ["level_track_id"]
            isOneToOne: false
            referencedRelation: "level_tracks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "madarij_enrollments_previous_track_id_fkey"
            columns: ["previous_track_id"]
            isOneToOne: false
            referencedRelation: "madarij_tracks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "madarij_enrollments_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "madarij_enrollments_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "madarij_tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      madarij_hizb_exams: {
        Row: {
          archived_at: string | null
          archived_batch_id: string | null
          attempt_number: number
          created_at: string
          enrollment_id: string
          exam_type: string
          examiner_name: string | null
          extra_points: number | null
          failed_reason: string | null
          final_grade: number | null
          id: string
          memorization_grade: number | null
          pass_date: string | null
          passed: boolean | null
          review_total: number | null
          segment1_errors: number | null
          segment1_grade: number | null
          segment1_warnings: number | null
          segment2_errors: number | null
          segment2_grade: number | null
          segment2_warnings: number | null
          segment3_errors: number | null
          segment3_grade: number | null
          segment3_warnings: number | null
          segment4_errors: number | null
          segment4_grade: number | null
          segment4_warnings: number | null
          segment5_errors: number | null
          segment5_grade: number | null
          segment5_warnings: number | null
          student_id: string
          supervisor_approval: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_batch_id?: string | null
          attempt_number?: number
          created_at?: string
          enrollment_id: string
          exam_type?: string
          examiner_name?: string | null
          extra_points?: number | null
          failed_reason?: string | null
          final_grade?: number | null
          id?: string
          memorization_grade?: number | null
          pass_date?: string | null
          passed?: boolean | null
          review_total?: number | null
          segment1_errors?: number | null
          segment1_grade?: number | null
          segment1_warnings?: number | null
          segment2_errors?: number | null
          segment2_grade?: number | null
          segment2_warnings?: number | null
          segment3_errors?: number | null
          segment3_grade?: number | null
          segment3_warnings?: number | null
          segment4_errors?: number | null
          segment4_grade?: number | null
          segment4_warnings?: number | null
          segment5_errors?: number | null
          segment5_grade?: number | null
          segment5_warnings?: number | null
          student_id: string
          supervisor_approval?: string | null
          updated_at?: string
        }
        Update: {
          archived_at?: string | null
          archived_batch_id?: string | null
          attempt_number?: number
          created_at?: string
          enrollment_id?: string
          exam_type?: string
          examiner_name?: string | null
          extra_points?: number | null
          failed_reason?: string | null
          final_grade?: number | null
          id?: string
          memorization_grade?: number | null
          pass_date?: string | null
          passed?: boolean | null
          review_total?: number | null
          segment1_errors?: number | null
          segment1_grade?: number | null
          segment1_warnings?: number | null
          segment2_errors?: number | null
          segment2_grade?: number | null
          segment2_warnings?: number | null
          segment3_errors?: number | null
          segment3_grade?: number | null
          segment3_warnings?: number | null
          segment4_errors?: number | null
          segment4_grade?: number | null
          segment4_warnings?: number | null
          segment5_errors?: number | null
          segment5_grade?: number | null
          segment5_warnings?: number | null
          student_id?: string
          supervisor_approval?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "madarij_hizb_exams_archived_batch_id_fkey"
            columns: ["archived_batch_id"]
            isOneToOne: false
            referencedRelation: "archive_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "madarij_hizb_exams_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "madarij_enrollments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "madarij_hizb_exams_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      madarij_level_changes: {
        Row: {
          changed_by: string | null
          created_at: string | null
          enrollment_id: string | null
          id: string
          new_track_id: string | null
          old_track_id: string | null
          reason: string | null
          student_id: string
        }
        ComputedFields: never
        Insert: {
          changed_by?: string | null
          created_at?: string | null
          enrollment_id?: string | null
          id?: string
          new_track_id?: string | null
          old_track_id?: string | null
          reason?: string | null
          student_id: string
        }
        Update: {
          changed_by?: string | null
          created_at?: string | null
          enrollment_id?: string | null
          id?: string
          new_track_id?: string | null
          old_track_id?: string | null
          reason?: string | null
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "madarij_level_changes_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "madarij_enrollments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "madarij_level_changes_new_track_id_fkey"
            columns: ["new_track_id"]
            isOneToOne: false
            referencedRelation: "madarij_tracks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "madarij_level_changes_old_track_id_fkey"
            columns: ["old_track_id"]
            isOneToOne: false
            referencedRelation: "madarij_tracks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "madarij_level_changes_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      madarij_mistakes: {
        Row: {
          ayah: string | null
          created_at: string
          enrollment_id: string
          id: string
          mistake_text: string
          student_id: string
          surah: string | null
        }
        ComputedFields: never
        Insert: {
          ayah?: string | null
          created_at?: string
          enrollment_id: string
          id?: string
          mistake_text: string
          student_id: string
          surah?: string | null
        }
        Update: {
          ayah?: string | null
          created_at?: string
          enrollment_id?: string
          id?: string
          mistake_text?: string
          student_id?: string
          surah?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "madarij_mistakes_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "madarij_enrollments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "madarij_mistakes_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      madarij_tracks: {
        Row: {
          active: boolean
          created_at: string
          days_required: number
          description: string | null
          id: string
          name: string
          repetition_rules: Json | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          days_required?: number
          description?: string | null
          id?: string
          name: string
          repetition_rules?: Json | null
        }
        Update: {
          active?: boolean
          created_at?: string
          days_required?: number
          description?: string | null
          id?: string
          name?: string
          repetition_rules?: Json | null
        }
        Relationships: []
      }
      memorization_levels: {
        Row: {
          active: boolean
          created_at: string
          daily_target: string | null
          description: string | null
          id: string
          madarij_track_id: string | null
          name: string
          review_requirement: string | null
          sort_order: number
          suitable_for: string | null
          target_memorization: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          daily_target?: string | null
          description?: string | null
          id?: string
          madarij_track_id?: string | null
          name: string
          review_requirement?: string | null
          sort_order?: number
          suitable_for?: string | null
          target_memorization?: string | null
        }
        Update: {
          active?: boolean
          created_at?: string
          daily_target?: string | null
          description?: string | null
          id?: string
          madarij_track_id?: string | null
          name?: string
          review_requirement?: string | null
          sort_order?: number
          suitable_for?: string | null
          target_memorization?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "memorization_levels_madarij_track_id_fkey"
            columns: ["madarij_track_id"]
            isOneToOne: false
            referencedRelation: "madarij_tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      narration_attempts: {
        Row: {
          created_at: string
          grade: number
          id: string
          lahn_count: number
          manual_entry: boolean
          mistakes_count: number
          narration_type: string
          notes: string | null
          reviewer_id: string | null
          session_id: string
          status: string
          student_id: string
          total_hizb_count: number
          total_pages_approx: number
          updated_at: string
          warnings_count: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          grade?: number
          id?: string
          lahn_count?: number
          manual_entry?: boolean
          mistakes_count?: number
          narration_type?: string
          notes?: string | null
          reviewer_id?: string | null
          session_id: string
          status?: string
          student_id: string
          total_hizb_count?: number
          total_pages_approx?: number
          updated_at?: string
          warnings_count?: number
        }
        Update: {
          created_at?: string
          grade?: number
          id?: string
          lahn_count?: number
          manual_entry?: boolean
          mistakes_count?: number
          narration_type?: string
          notes?: string | null
          reviewer_id?: string | null
          session_id?: string
          status?: string
          student_id?: string
          total_hizb_count?: number
          total_pages_approx?: number
          updated_at?: string
          warnings_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "narration_attempts_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "narration_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "narration_attempts_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      narration_external_tokens: {
        Row: {
          created_at: string | null
          created_by: string | null
          expires_at: string
          id: string
          reviewer_name: string | null
          reviewer_phone: string | null
          session_id: string | null
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          created_by?: string | null
          expires_at?: string
          id?: string
          reviewer_name?: string | null
          reviewer_phone?: string | null
          session_id?: string | null
          token?: string
          used_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          expires_at?: string
          id?: string
          reviewer_name?: string | null
          reviewer_phone?: string | null
          session_id?: string | null
          token?: string
          used_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "narration_external_tokens_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "narration_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      narration_goals: {
        Row: {
          created_at: string
          created_by: string | null
          end_date: string | null
          halaqa_id: string
          id: string
          notes: string | null
          semester: string
          start_date: string
          target_hizb_count: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          end_date?: string | null
          halaqa_id: string
          id?: string
          notes?: string | null
          semester?: string
          start_date?: string
          target_hizb_count?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          end_date?: string | null
          halaqa_id?: string
          id?: string
          notes?: string | null
          semester?: string
          start_date?: string
          target_hizb_count?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "narration_goals_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "narration_goals_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "narration_goals_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "narration_goals_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
        ]
      }
      narration_ranges: {
        Row: {
          attempt_id: string
          created_at: string
          from_hizb: number
          hizb_count: number
          id: string
          section: string
          to_hizb: number
        }
        ComputedFields: never
        Insert: {
          attempt_id: string
          created_at?: string
          from_hizb?: number
          hizb_count?: number
          id?: string
          section?: string
          to_hizb?: number
        }
        Update: {
          attempt_id?: string
          created_at?: string
          from_hizb?: number
          hizb_count?: number
          id?: string
          section?: string
          to_hizb?: number
        }
        Relationships: [
          {
            foreignKeyName: "narration_ranges_attempt_id_fkey"
            columns: ["attempt_id"]
            isOneToOne: false
            referencedRelation: "narration_attempts"
            referencedColumns: ["id"]
          },
        ]
      }
      narration_results: {
        Row: {
          archived_at: string | null
          archived_batch_id: string | null
          created_at: string
          grade: number
          hizb_from: number
          hizb_to: number
          id: string
          is_partial: boolean | null
          lahn_count: number
          manual_entry: boolean
          mistakes_count: number
          notes: string | null
          recitation_duration_seconds: number | null
          reviewer_id: string | null
          reviewer_name_manual: string | null
          segment_label: string | null
          session_id: string
          status: string
          student_id: string
          total_hizbat: number
          updated_at: string
          warnings_count: number
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_batch_id?: string | null
          created_at?: string
          grade?: number
          hizb_from?: number
          hizb_to?: number
          id?: string
          is_partial?: boolean | null
          lahn_count?: number
          manual_entry?: boolean
          mistakes_count?: number
          notes?: string | null
          recitation_duration_seconds?: number | null
          reviewer_id?: string | null
          reviewer_name_manual?: string | null
          segment_label?: string | null
          session_id: string
          status?: string
          student_id: string
          total_hizbat?: number
          updated_at?: string
          warnings_count?: number
        }
        Update: {
          archived_at?: string | null
          archived_batch_id?: string | null
          created_at?: string
          grade?: number
          hizb_from?: number
          hizb_to?: number
          id?: string
          is_partial?: boolean | null
          lahn_count?: number
          manual_entry?: boolean
          mistakes_count?: number
          notes?: string | null
          recitation_duration_seconds?: number | null
          reviewer_id?: string | null
          reviewer_name_manual?: string | null
          segment_label?: string | null
          session_id?: string
          status?: string
          student_id?: string
          total_hizbat?: number
          updated_at?: string
          warnings_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "narration_results_archived_batch_id_fkey"
            columns: ["archived_batch_id"]
            isOneToOne: false
            referencedRelation: "archive_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "narration_results_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "narration_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "narration_results_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      narration_sessions: {
        Row: {
          archived_at: string | null
          archived_batch_id: string | null
          created_at: string
          created_by: string | null
          external_teacher_name: string | null
          external_teacher_phone: string | null
          halaqa_id: string | null
          hizb_from: number | null
          hizb_to: number | null
          id: string
          notes: string | null
          session_date: string
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_batch_id?: string | null
          created_at?: string
          created_by?: string | null
          external_teacher_name?: string | null
          external_teacher_phone?: string | null
          halaqa_id?: string | null
          hizb_from?: number | null
          hizb_to?: number | null
          id?: string
          notes?: string | null
          session_date?: string
          title?: string | null
          updated_at?: string
        }
        Update: {
          archived_at?: string | null
          archived_batch_id?: string | null
          created_at?: string
          created_by?: string | null
          external_teacher_name?: string | null
          external_teacher_phone?: string | null
          halaqa_id?: string | null
          hizb_from?: number | null
          hizb_to?: number | null
          id?: string
          notes?: string | null
          session_date?: string
          title?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "narration_sessions_archived_batch_id_fkey"
            columns: ["archived_batch_id"]
            isOneToOne: false
            referencedRelation: "archive_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "narration_sessions_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "narration_sessions_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "narration_sessions_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
        ]
      }
      narration_settings: {
        Row: {
          created_at: string
          deduction_per_lahn: number
          deduction_per_mistake: number
          deduction_per_warning: number
          id: string
          mastery_weight: number
          max_grade: number
          memorization_weight: number
          min_grade: number
          min_hizb_required: number
          min_pages_required: number
          pages_per_hizb: number
          performance_weight: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deduction_per_lahn?: number
          deduction_per_mistake?: number
          deduction_per_warning?: number
          id?: string
          mastery_weight?: number
          max_grade?: number
          memorization_weight?: number
          min_grade?: number
          min_hizb_required?: number
          min_pages_required?: number
          pages_per_hizb?: number
          performance_weight?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          deduction_per_lahn?: number
          deduction_per_mistake?: number
          deduction_per_warning?: number
          id?: string
          mastery_weight?: number
          max_grade?: number
          memorization_weight?: number
          min_grade?: number
          min_hizb_required?: number
          min_pages_required?: number
          pages_per_hizb?: number
          performance_weight?: number
          updated_at?: string
        }
        Relationships: []
      }
      narration_test_results: {
        Row: {
          attempt_number: number
          created_at: string
          created_by: string | null
          halaqa_id: string
          hizb_number: number | null
          id: string
          lahn: number
          mistakes: number
          narration_score: number
          notes: string | null
          passed: boolean
          sections: Json | null
          student_id: string
          test_date: string
          test_type: string
          total_score: number
          warnings: number
        }
        ComputedFields: never
        Insert: {
          attempt_number?: number
          created_at?: string
          created_by?: string | null
          halaqa_id: string
          hizb_number?: number | null
          id?: string
          lahn?: number
          mistakes?: number
          narration_score?: number
          notes?: string | null
          passed?: boolean
          sections?: Json | null
          student_id: string
          test_date?: string
          test_type?: string
          total_score?: number
          warnings?: number
        }
        Update: {
          attempt_number?: number
          created_at?: string
          created_by?: string | null
          halaqa_id?: string
          hizb_number?: number | null
          id?: string
          lahn?: number
          mistakes?: number
          narration_score?: number
          notes?: string | null
          passed?: boolean
          sections?: Json | null
          student_id?: string
          test_date?: string
          test_type?: string
          total_score?: number
          warnings?: number
        }
        Relationships: [
          {
            foreignKeyName: "narration_test_results_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "narration_test_results_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "narration_test_results_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "narration_test_results_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      narration_test_settings: {
        Row: {
          attendance_score: number
          error_deduction: number
          id: string
          lahn_deduction: number
          narration_max: number
          pass_threshold: number
          updated_at: string
          updated_by: string | null
          warning_deduction: number
        }
        ComputedFields: never
        Insert: {
          attendance_score?: number
          error_deduction?: number
          id?: string
          lahn_deduction?: number
          narration_max?: number
          pass_threshold?: number
          updated_at?: string
          updated_by?: string | null
          warning_deduction?: number
        }
        Update: {
          attendance_score?: number
          error_deduction?: number
          id?: string
          lahn_deduction?: number
          narration_max?: number
          pass_threshold?: number
          updated_at?: string
          updated_by?: string | null
          warning_deduction?: number
        }
        Relationships: []
      }
      notification_templates: {
        Row: {
          body: string
          category: string
          code: string
          created_at: string
          default_channels: string[]
          id: string
          is_active: boolean
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body: string
          category?: string
          code: string
          created_at?: string
          default_channels?: string[]
          id?: string
          is_active?: boolean
          title: string
          updated_at?: string
        }
        Update: {
          body?: string
          category?: string
          code?: string
          created_at?: string
          default_channels?: string[]
          id?: string
          is_active?: boolean
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body: string
          channel: string
          created_at: string
          id: string
          meta_data: Json | null
          read_at: string | null
          sent_at: string | null
          status: string
          template_id: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          channel?: string
          created_at?: string
          id?: string
          meta_data?: Json | null
          read_at?: string | null
          sent_at?: string | null
          status?: string
          template_id?: string | null
          title: string
          user_id: string
        }
        Update: {
          body?: string
          channel?: string
          created_at?: string
          id?: string
          meta_data?: Json | null
          read_at?: string | null
          sent_at?: string | null
          status?: string
          template_id?: string | null
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "notification_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      permissions: {
        Row: {
          category: string
          created_at: string
          description: string | null
          id: string
          name: string
          name_ar: string
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          description?: string | null
          id?: string
          name: string
          name_ar: string
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          name_ar?: string
        }
        Relationships: []
      }
      permissions_sync_log: {
        Row: {
          added_permissions: NonNullable<Json>
          created_at: string
          errors: NonNullable<Json>
          id: string
          links_created: number
          performed_by: string | null
          performed_by_name: string | null
          trigger_source: string
          updated_permissions: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          added_permissions?: NonNullable<Json>
          created_at?: string
          errors?: NonNullable<Json>
          id?: string
          links_created?: number
          performed_by?: string | null
          performed_by_name?: string | null
          trigger_source?: string
          updated_permissions?: NonNullable<Json>
        }
        Update: {
          added_permissions?: NonNullable<Json>
          created_at?: string
          errors?: NonNullable<Json>
          id?: string
          links_created?: number
          performed_by?: string | null
          performed_by_name?: string | null
          trigger_source?: string
          updated_permissions?: NonNullable<Json>
        }
        Relationships: []
      }
      prayer_times_cache: {
        Row: {
          asr: string | null
          date: string | null
          dhuhr: string | null
          fajr: string | null
          fetched_at: string
          hijri_date: string | null
          isha: string | null
          maghrib: string | null
          prayer_date: string
        }
        ComputedFields: never
        Insert: {
          asr?: string | null
          date?: string | null
          dhuhr?: string | null
          fajr?: string | null
          fetched_at?: string
          hijri_date?: string | null
          isha?: string | null
          maghrib?: string | null
          prayer_date: string
        }
        Update: {
          asr?: string | null
          date?: string | null
          dhuhr?: string | null
          fajr?: string | null
          fetched_at?: string
          hijri_date?: string | null
          isha?: string | null
          maghrib?: string | null
          prayer_date?: string
        }
        Relationships: []
      }
      pre_registrations: {
        Row: {
          converted_student_id: string | null
          created_at: string
          created_by: string | null
          guardian_full_name: string
          guardian_phone: string | null
          id: string
          relationship: string | null
          requested_halaqa: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: Database["public"]["Enums"]["pre_registration_status"]
          student_full_name: string
          student_notes: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          converted_student_id?: string | null
          created_at?: string
          created_by?: string | null
          guardian_full_name: string
          guardian_phone?: string | null
          id?: string
          relationship?: string | null
          requested_halaqa?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["pre_registration_status"]
          student_full_name: string
          student_notes?: string | null
          updated_at?: string
        }
        Update: {
          converted_student_id?: string | null
          created_at?: string
          created_by?: string | null
          guardian_full_name?: string
          guardian_phone?: string | null
          id?: string
          relationship?: string | null
          requested_halaqa?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["pre_registration_status"]
          student_full_name?: string
          student_notes?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pre_registrations_converted_student_id_fkey"
            columns: ["converted_student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pre_registrations_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pre_registrations_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      preparation_config: {
        Row: {
          absent_minutes: number | null
          auto_sync_asr: boolean | null
          base_prayer: string
          duration_minutes: number
          id: string
          late_tolerance_minutes: number | null
          offset_minutes: number
          tardiness_minutes: number | null
          teacher_window_close_minutes: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          absent_minutes?: number | null
          auto_sync_asr?: boolean | null
          base_prayer?: string
          duration_minutes?: number
          id?: string
          late_tolerance_minutes?: number | null
          offset_minutes?: number
          tardiness_minutes?: number | null
          teacher_window_close_minutes?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          absent_minutes?: number | null
          auto_sync_asr?: boolean | null
          base_prayer?: string
          duration_minutes?: number
          id?: string
          late_tolerance_minutes?: number | null
          offset_minutes?: number
          tardiness_minutes?: number | null
          teacher_window_close_minutes?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "preparation_config_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          active: boolean
          assigned_assistant_halaqa_id: string | null
          assigned_halaqa_id: string | null
          avatar_url: string | null
          created_at: string
          department: string | null
          full_name: string
          id: string
          is_reserve: boolean
          is_staff: boolean
          job_title: string | null
          last_login_at: string | null
          phone: string | null
          position_title: string | null
          role: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          assigned_assistant_halaqa_id?: string | null
          assigned_halaqa_id?: string | null
          avatar_url?: string | null
          created_at?: string
          department?: string | null
          full_name: string
          id: string
          is_reserve?: boolean
          is_staff?: boolean
          job_title?: string | null
          last_login_at?: string | null
          phone?: string | null
          position_title?: string | null
          role?: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          assigned_assistant_halaqa_id?: string | null
          assigned_halaqa_id?: string | null
          avatar_url?: string | null
          created_at?: string
          department?: string | null
          full_name?: string
          id?: string
          is_reserve?: boolean
          is_staff?: boolean
          job_title?: string | null
          last_login_at?: string | null
          phone?: string | null
          position_title?: string | null
          role?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_assigned_assistant_halaqa_id_fkey"
            columns: ["assigned_assistant_halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_assigned_assistant_halaqa_id_fkey"
            columns: ["assigned_assistant_halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_assigned_assistant_halaqa_id_fkey"
            columns: ["assigned_assistant_halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_assigned_halaqa_id_fkey"
            columns: ["assigned_halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_assigned_halaqa_id_fkey"
            columns: ["assigned_halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_assigned_halaqa_id_fkey"
            columns: ["assigned_halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
        ]
      }
      program_material_assignments: {
        Row: {
          assigned_by: string | null
          created_at: string
          halaqa_id: string | null
          id: string
          material_id: string
          tarbawi_program_id: string | null
          teacher_id: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_by?: string | null
          created_at?: string
          halaqa_id?: string | null
          id?: string
          material_id: string
          tarbawi_program_id?: string | null
          teacher_id?: string | null
        }
        Update: {
          assigned_by?: string | null
          created_at?: string
          halaqa_id?: string | null
          id?: string
          material_id?: string
          tarbawi_program_id?: string | null
          teacher_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "program_material_assignments_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_material_assignments_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_material_assignments_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_material_assignments_material_id_fkey"
            columns: ["material_id"]
            isOneToOne: false
            referencedRelation: "program_materials"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_material_assignments_tarbawi_program_id_fkey"
            columns: ["tarbawi_program_id"]
            isOneToOne: false
            referencedRelation: "tarbawi_programs"
            referencedColumns: ["id"]
          },
        ]
      }
      program_material_views: {
        Row: {
          completion_percent: number
          created_at: string
          event_type: string
          id: string
          material_id: string
          seconds_watched: number
          student_code: string | null
          student_id: string | null
          updated_at: string
          user_id: string | null
          viewed_at: string
        }
        ComputedFields: never
        Insert: {
          completion_percent?: number
          created_at?: string
          event_type?: string
          id?: string
          material_id: string
          seconds_watched?: number
          student_code?: string | null
          student_id?: string | null
          updated_at?: string
          user_id?: string | null
          viewed_at?: string
        }
        Update: {
          completion_percent?: number
          created_at?: string
          event_type?: string
          id?: string
          material_id?: string
          seconds_watched?: number
          student_code?: string | null
          student_id?: string | null
          updated_at?: string
          user_id?: string | null
          viewed_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "program_material_views_material_id_fkey"
            columns: ["material_id"]
            isOneToOne: false
            referencedRelation: "program_materials"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_material_views_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      program_materials: {
        Row: {
          active: boolean | null
          audience: string
          created_at: string
          created_by: string | null
          description: string | null
          file_path: string | null
          file_size_bytes: number | null
          id: string
          material_type: string
          mime_type: string | null
          order_index: number | null
          program_id: string | null
          program_key: string | null
          segment_order: string | null
          suggested_minutes: number | null
          title: string
          updated_at: string
          url: string | null
          usage_notes: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          audience?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          file_path?: string | null
          file_size_bytes?: number | null
          id?: string
          material_type?: string
          mime_type?: string | null
          order_index?: number | null
          program_id?: string | null
          program_key?: string | null
          segment_order?: string | null
          suggested_minutes?: number | null
          title: string
          updated_at?: string
          url?: string | null
          usage_notes?: string | null
        }
        Update: {
          active?: boolean | null
          audience?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          file_path?: string | null
          file_size_bytes?: number | null
          id?: string
          material_type?: string
          mime_type?: string | null
          order_index?: number | null
          program_id?: string | null
          program_key?: string | null
          segment_order?: string | null
          suggested_minutes?: number | null
          title?: string
          updated_at?: string
          url?: string | null
          usage_notes?: string | null
        }
        Relationships: []
      }
      program_quiz_results: {
        Row: {
          answers: Json | null
          id: string
          program_score: number | null
          quiz_id: string | null
          student_id: string | null
          submitted_at: string | null
        }
        ComputedFields: never
        Insert: {
          answers?: Json | null
          id?: string
          program_score?: number | null
          quiz_id?: string | null
          student_id?: string | null
          submitted_at?: string | null
        }
        Update: {
          answers?: Json | null
          id?: string
          program_score?: number | null
          quiz_id?: string | null
          student_id?: string | null
          submitted_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "program_quiz_results_quiz_id_fkey"
            columns: ["quiz_id"]
            isOneToOne: false
            referencedRelation: "program_quizzes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_quiz_results_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      program_quizzes: {
        Row: {
          created_at: string | null
          curriculum_id: string | null
          generated_by: string | null
          halaqa_id: string | null
          id: string
          lesson_id: string | null
          questions: NonNullable<Json>
          quiz_type: string | null
          scores_separate: boolean | null
          status: string | null
          week_number: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          curriculum_id?: string | null
          generated_by?: string | null
          halaqa_id?: string | null
          id?: string
          lesson_id?: string | null
          questions?: NonNullable<Json>
          quiz_type?: string | null
          scores_separate?: boolean | null
          status?: string | null
          week_number?: number | null
        }
        Update: {
          created_at?: string | null
          curriculum_id?: string | null
          generated_by?: string | null
          halaqa_id?: string | null
          id?: string
          lesson_id?: string | null
          questions?: NonNullable<Json>
          quiz_type?: string | null
          scores_separate?: boolean | null
          status?: string | null
          week_number?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "program_quizzes_curriculum_id_fkey"
            columns: ["curriculum_id"]
            isOneToOne: false
            referencedRelation: "talqeen_curricula"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_quizzes_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_quizzes_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_quizzes_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_quizzes_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "talqeen_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      quiz_questions: {
        Row: {
          created_at: string
          expected_answer: string | null
          id: string
          is_correct: boolean | null
          question_number: number
          question_text: string
          question_type: string
          quiz_id: string
          student_answer: string | null
          teacher_note: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expected_answer?: string | null
          id?: string
          is_correct?: boolean | null
          question_number: number
          question_text: string
          question_type: string
          quiz_id: string
          student_answer?: string | null
          teacher_note?: string | null
        }
        Update: {
          created_at?: string
          expected_answer?: string | null
          id?: string
          is_correct?: boolean | null
          question_number?: number
          question_text?: string
          question_type?: string
          quiz_id?: string
          student_answer?: string | null
          teacher_note?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "quiz_questions_quiz_id_fkey"
            columns: ["quiz_id"]
            isOneToOne: false
            referencedRelation: "student_quizzes"
            referencedColumns: ["id"]
          },
        ]
      }
      recitation_records: {
        Row: {
          archived_at: string | null
          archived_batch_id: string | null
          audio_url: string | null
          created_at: string
          halaqa_id: string
          id: string
          linking_from: string | null
          linking_to: string | null
          memorization_quality: number | null
          memorized_from: string | null
          memorized_to: string | null
          mistakes_breakdown: Json | null
          mistakes_count: number | null
          notes: string | null
          record_date: string
          review_from: string | null
          review_to: string | null
          student_id: string
          tajweed_score: number | null
          teacher_id: string | null
          total_score: number | null
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_batch_id?: string | null
          audio_url?: string | null
          created_at?: string
          halaqa_id: string
          id?: string
          linking_from?: string | null
          linking_to?: string | null
          memorization_quality?: number | null
          memorized_from?: string | null
          memorized_to?: string | null
          mistakes_breakdown?: Json | null
          mistakes_count?: number | null
          notes?: string | null
          record_date?: string
          review_from?: string | null
          review_to?: string | null
          student_id: string
          tajweed_score?: number | null
          teacher_id?: string | null
          total_score?: number | null
        }
        Update: {
          archived_at?: string | null
          archived_batch_id?: string | null
          audio_url?: string | null
          created_at?: string
          halaqa_id?: string
          id?: string
          linking_from?: string | null
          linking_to?: string | null
          memorization_quality?: number | null
          memorized_from?: string | null
          memorized_to?: string | null
          mistakes_breakdown?: Json | null
          mistakes_count?: number | null
          notes?: string | null
          record_date?: string
          review_from?: string | null
          review_to?: string | null
          student_id?: string
          tajweed_score?: number | null
          teacher_id?: string | null
          total_score?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "recitation_records_archived_batch_id_fkey"
            columns: ["archived_batch_id"]
            isOneToOne: false
            referencedRelation: "archive_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recitation_records_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recitation_records_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recitation_records_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recitation_records_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recitation_records_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      reward_nominations: {
        Row: {
          approved_by: string | null
          created_at: string
          id: string
          nominated_by: string
          note: string | null
          reward_id: string
          status: string
          student_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_by?: string | null
          created_at?: string
          id?: string
          nominated_by: string
          note?: string | null
          reward_id: string
          status?: string
          student_id: string
          updated_at?: string
        }
        Update: {
          approved_by?: string | null
          created_at?: string
          id?: string
          nominated_by?: string
          note?: string | null
          reward_id?: string
          status?: string
          student_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "reward_nominations_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reward_nominations_nominated_by_fkey"
            columns: ["nominated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reward_nominations_reward_id_fkey"
            columns: ["reward_id"]
            isOneToOne: false
            referencedRelation: "rewards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reward_nominations_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      rewards: {
        Row: {
          active: boolean
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          name: string
          points_required: number | null
          reward_type: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          name: string
          points_required?: number | null
          reward_type?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          name?: string
          points_required?: number | null
          reward_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "rewards_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      role_permissions: {
        Row: {
          id: string
          permission_id: string
          role_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          permission_id: string
          role_id: string
        }
        Update: {
          id?: string
          permission_id?: string
          role_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "role_permissions_permission_id_fkey"
            columns: ["permission_id"]
            isOneToOne: false
            referencedRelation: "permissions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "role_permissions_role_id_fkey"
            columns: ["role_id"]
            isOneToOne: false
            referencedRelation: "roles"
            referencedColumns: ["id"]
          },
        ]
      }
      roles: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_system: boolean
          name: string
          name_ar: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_system?: boolean
          name: string
          name_ar: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_system?: boolean
          name?: string
          name_ar?: string
        }
        Relationships: []
      }
      staff_attendance: {
        Row: {
          archived_at: string | null
          archived_batch_id: string | null
          attendance_date: string
          check_in_time: string | null
          check_out_time: string | null
          created_at: string
          early_leave_minutes: number
          id: string
          late_minutes: number
          latitude: number | null
          longitude: number | null
          notes: string | null
          qr_code: string | null
          shift_id: string | null
          source: string | null
          staff_id: string
          status: string
          total_work_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_batch_id?: string | null
          attendance_date?: string
          check_in_time?: string | null
          check_out_time?: string | null
          created_at?: string
          early_leave_minutes?: number
          id?: string
          late_minutes?: number
          latitude?: number | null
          longitude?: number | null
          notes?: string | null
          qr_code?: string | null
          shift_id?: string | null
          source?: string | null
          staff_id: string
          status?: string
          total_work_minutes?: number
          updated_at?: string
        }
        Update: {
          archived_at?: string | null
          archived_batch_id?: string | null
          attendance_date?: string
          check_in_time?: string | null
          check_out_time?: string | null
          created_at?: string
          early_leave_minutes?: number
          id?: string
          late_minutes?: number
          latitude?: number | null
          longitude?: number | null
          notes?: string | null
          qr_code?: string | null
          shift_id?: string | null
          source?: string | null
          staff_id?: string
          status?: string
          total_work_minutes?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "staff_attendance_archived_batch_id_fkey"
            columns: ["archived_batch_id"]
            isOneToOne: false
            referencedRelation: "archive_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "staff_attendance_shift_id_fkey"
            columns: ["shift_id"]
            isOneToOne: false
            referencedRelation: "staff_attendance_shifts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "staff_attendance_staff_id_fkey"
            columns: ["staff_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      staff_attendance_shifts: {
        Row: {
          active: boolean
          created_at: string
          end_time: string
          grace_in_minutes: number
          grace_out_minutes: number
          id: string
          name: string
          start_time: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          end_time: string
          grace_in_minutes?: number
          grace_out_minutes?: number
          id?: string
          name: string
          start_time: string
        }
        Update: {
          active?: boolean
          created_at?: string
          end_time?: string
          grace_in_minutes?: number
          grace_out_minutes?: number
          id?: string
          name?: string
          start_time?: string
        }
        Relationships: []
      }
      staff_checkin_qr: {
        Row: {
          active: boolean | null
          code: string
          created_at: string
          id: string
          label: string | null
          latitude: number | null
          longitude: number | null
          radius_meters: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          code: string
          created_at?: string
          id?: string
          label?: string | null
          latitude?: number | null
          longitude?: number | null
          radius_meters?: number | null
          updated_at?: string
        }
        Update: {
          active?: boolean | null
          code?: string
          created_at?: string
          id?: string
          label?: string | null
          latitude?: number | null
          longitude?: number | null
          radius_meters?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      staff_task_comments: {
        Row: {
          body: string
          created_at: string | null
          from_user_id: string
          id: string
          task_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string | null
          from_user_id: string
          id?: string
          task_id: string
        }
        Update: {
          body?: string
          created_at?: string | null
          from_user_id?: string
          id?: string
          task_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "staff_task_comments_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "staff_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      staff_tasks: {
        Row: {
          actual_minutes: number | null
          assigned_by: string | null
          assigned_to: string | null
          assigned_to_role: string | null
          attachments: Json | null
          category: string
          completed_at: string | null
          completion_note: string | null
          created_at: string | null
          description: string | null
          due_date: string | null
          due_time: string | null
          estimated_minutes: number | null
          id: string
          overdue_notified_at: string | null
          priority: string
          recurrence: string | null
          reminder_at: string | null
          reminder_sent: boolean | null
          started_at: string | null
          status: string
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          actual_minutes?: number | null
          assigned_by?: string | null
          assigned_to?: string | null
          assigned_to_role?: string | null
          attachments?: Json | null
          category?: string
          completed_at?: string | null
          completion_note?: string | null
          created_at?: string | null
          description?: string | null
          due_date?: string | null
          due_time?: string | null
          estimated_minutes?: number | null
          id?: string
          overdue_notified_at?: string | null
          priority?: string
          recurrence?: string | null
          reminder_at?: string | null
          reminder_sent?: boolean | null
          started_at?: string | null
          status?: string
          title: string
          updated_at?: string | null
        }
        Update: {
          actual_minutes?: number | null
          assigned_by?: string | null
          assigned_to?: string | null
          assigned_to_role?: string | null
          attachments?: Json | null
          category?: string
          completed_at?: string | null
          completion_note?: string | null
          created_at?: string | null
          description?: string | null
          due_date?: string | null
          due_time?: string | null
          estimated_minutes?: number | null
          id?: string
          overdue_notified_at?: string | null
          priority?: string
          recurrence?: string | null
          reminder_at?: string | null
          reminder_sent?: boolean | null
          started_at?: string | null
          status?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      strategic_change_log: {
        Row: {
          action: string
          details: string | null
          entity_id: string
          entity_type: string
          id: string
          performed_at: string
          performed_by: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          details?: string | null
          entity_id: string
          entity_type: string
          id?: string
          performed_at?: string
          performed_by?: string | null
        }
        Update: {
          action?: string
          details?: string | null
          entity_id?: string
          entity_type?: string
          id?: string
          performed_at?: string
          performed_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "strategic_change_log_performed_by_fkey"
            columns: ["performed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      strategic_goals: {
        Row: {
          axis: string
          created_at: string
          created_by: string | null
          description: string | null
          end_date: string
          id: string
          is_activated: boolean
          progress_percentage: number
          start_date: string
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          axis?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          end_date?: string
          id?: string
          is_activated?: boolean
          progress_percentage?: number
          start_date?: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          axis?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          end_date?: string
          id?: string
          is_activated?: boolean
          progress_percentage?: number
          start_date?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "strategic_goals_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      strategic_objectives: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          end_date: string
          goal_id: string
          id: string
          progress_percentage: number
          start_date: string
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          end_date: string
          goal_id: string
          id?: string
          progress_percentage?: number
          start_date?: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          end_date?: string
          goal_id?: string
          id?: string
          progress_percentage?: number
          start_date?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "strategic_objectives_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "strategic_objectives_goal_id_fkey"
            columns: ["goal_id"]
            isOneToOne: false
            referencedRelation: "strategic_goals"
            referencedColumns: ["id"]
          },
        ]
      }
      strategic_tasks: {
        Row: {
          assigned_to: string | null
          completed_at: string | null
          created_at: string
          created_by: string | null
          description: string | null
          end_date: string
          id: string
          notes: string | null
          objective_id: string
          priority: string
          responsible_role: string
          start_date: string
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          end_date: string
          id?: string
          notes?: string | null
          objective_id: string
          priority?: string
          responsible_role?: string
          start_date?: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          end_date?: string
          id?: string
          notes?: string | null
          objective_id?: string
          priority?: string
          responsible_role?: string
          start_date?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "strategic_tasks_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "strategic_tasks_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "strategic_tasks_objective_id_fkey"
            columns: ["objective_id"]
            isOneToOne: false
            referencedRelation: "strategic_objectives"
            referencedColumns: ["id"]
          },
        ]
      }
      student_annual_plans: {
        Row: {
          academic_year: string
          created_at: string
          created_by: string | null
          daily_linking_pages: number | null
          daily_memorization_pages: number | null
          daily_review_pages: number | null
          daily_target_pages: number
          end_date: string | null
          halaqa_id: string
          id: string
          plan_type: string
          previous_memorized_from: string | null
          previous_memorized_pages: number | null
          previous_memorized_ranges: NonNullable<Json>
          previous_memorized_to: string | null
          start_date: string
          status: string
          student_id: string
          term: string
          total_target_pages: number
          updated_at: string
          working_days_per_week: number
        }
        ComputedFields: never
        Insert: {
          academic_year?: string
          created_at?: string
          created_by?: string | null
          daily_linking_pages?: number | null
          daily_memorization_pages?: number | null
          daily_review_pages?: number | null
          daily_target_pages?: number
          end_date?: string | null
          halaqa_id: string
          id?: string
          plan_type?: string
          previous_memorized_from?: string | null
          previous_memorized_pages?: number | null
          previous_memorized_ranges?: NonNullable<Json>
          previous_memorized_to?: string | null
          start_date?: string
          status?: string
          student_id: string
          term?: string
          total_target_pages?: number
          updated_at?: string
          working_days_per_week?: number
        }
        Update: {
          academic_year?: string
          created_at?: string
          created_by?: string | null
          daily_linking_pages?: number | null
          daily_memorization_pages?: number | null
          daily_review_pages?: number | null
          daily_target_pages?: number
          end_date?: string | null
          halaqa_id?: string
          id?: string
          plan_type?: string
          previous_memorized_from?: string | null
          previous_memorized_pages?: number | null
          previous_memorized_ranges?: NonNullable<Json>
          previous_memorized_to?: string | null
          start_date?: string
          status?: string
          student_id?: string
          term?: string
          total_target_pages?: number
          updated_at?: string
          working_days_per_week?: number
        }
        Relationships: [
          {
            foreignKeyName: "student_annual_plans_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_annual_plans_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_annual_plans_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_annual_plans_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      student_badges: {
        Row: {
          awarded_at: string
          awarded_by: string | null
          badge_id: string
          id: string
          note: string | null
          source_detail: string | null
          student_id: string
        }
        ComputedFields: never
        Insert: {
          awarded_at?: string
          awarded_by?: string | null
          badge_id: string
          id?: string
          note?: string | null
          source_detail?: string | null
          student_id: string
        }
        Update: {
          awarded_at?: string
          awarded_by?: string | null
          badge_id?: string
          id?: string
          note?: string | null
          source_detail?: string | null
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_badges_awarded_by_fkey"
            columns: ["awarded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_badges_badge_id_fkey"
            columns: ["badge_id"]
            isOneToOne: false
            referencedRelation: "badges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_badges_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      student_behavior: {
        Row: {
          category: string
          created_at: string
          created_by: string | null
          eval_date: string
          halaqa_id: string | null
          id: string
          note: string | null
          points: number
          student_id: string
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          created_by?: string | null
          eval_date?: string
          halaqa_id?: string | null
          id?: string
          note?: string | null
          points?: number
          student_id: string
        }
        Update: {
          category?: string
          created_at?: string
          created_by?: string | null
          eval_date?: string
          halaqa_id?: string | null
          id?: string
          note?: string | null
          points?: number
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_behavior_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_behavior_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_behavior_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_behavior_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      student_bus_assignments: {
        Row: {
          active: boolean
          bus_id: string
          created_at: string
          guardian_phone_override: string | null
          id: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          bus_id: string
          created_at?: string
          guardian_phone_override?: string | null
          id?: string
          student_id: string
        }
        Update: {
          active?: boolean
          bus_id?: string
          created_at?: string
          guardian_phone_override?: string | null
          id?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_bus_assignments_bus_id_fkey"
            columns: ["bus_id"]
            isOneToOne: false
            referencedRelation: "buses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_bus_assignments_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      student_excuse_requests: {
        Row: {
          created_at: string
          date_from: string
          date_to: string
          guardian_id: string
          id: string
          reason: string
          review_note: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          student_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date_from: string
          date_to: string
          guardian_id: string
          id?: string
          reason: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          student_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          date_from?: string
          date_to?: string
          guardian_id?: string
          id?: string
          reason?: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          student_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_excuse_requests_guardian_id_fkey"
            columns: ["guardian_id"]
            isOneToOne: false
            referencedRelation: "guardian_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_excuse_requests_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_excuse_requests_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      student_levels: {
        Row: {
          academic_year: string | null
          branch_id: string | null
          completion_date: string | null
          created_at: string
          end_date: string | null
          id: string
          level_track_id: string
          notes: string | null
          part_number: number
          progress_percentage: number
          start_date: string
          status: string
          student_id: string
          suspend_reason: string | null
          track_kind: string
          updated_at: string
          updated_by_manager: boolean
        }
        ComputedFields: never
        Insert: {
          academic_year?: string | null
          branch_id?: string | null
          completion_date?: string | null
          created_at?: string
          end_date?: string | null
          id?: string
          level_track_id: string
          notes?: string | null
          part_number?: number
          progress_percentage?: number
          start_date?: string
          status?: string
          student_id: string
          suspend_reason?: string | null
          track_kind?: string
          updated_at?: string
          updated_by_manager?: boolean
        }
        Update: {
          academic_year?: string | null
          branch_id?: string | null
          completion_date?: string | null
          created_at?: string
          end_date?: string | null
          id?: string
          level_track_id?: string
          notes?: string | null
          part_number?: number
          progress_percentage?: number
          start_date?: string
          status?: string
          student_id?: string
          suspend_reason?: string | null
          track_kind?: string
          updated_at?: string
          updated_by_manager?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "student_levels_branch_id_fkey"
            columns: ["branch_id"]
            isOneToOne: false
            referencedRelation: "level_branches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_levels_level_track_id_fkey"
            columns: ["level_track_id"]
            isOneToOne: false
            referencedRelation: "level_tracks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_levels_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      student_memorization_ranges: {
        Row: {
          active: boolean
          created_at: string
          created_by: string | null
          end_ayah: number
          from_label: string
          id: string
          start_ayah: number
          student_id: string
          superseded_at: string | null
          to_label: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          created_by?: string | null
          end_ayah: number
          from_label: string
          id?: string
          start_ayah: number
          student_id: string
          superseded_at?: string | null
          to_label: string
        }
        Update: {
          active?: boolean
          created_at?: string
          created_by?: string | null
          end_ayah?: number
          from_label?: string
          id?: string
          start_ayah?: number
          student_id?: string
          superseded_at?: string | null
          to_label?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_memorization_ranges_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      student_plan_change_log: {
        Row: {
          action: string
          changed_by: string | null
          changed_by_name: string | null
          created_at: string
          field_name: string | null
          id: string
          new_value: string | null
          old_value: string | null
          plan_id: string | null
          student_id: string
        }
        ComputedFields: never
        Insert: {
          action?: string
          changed_by?: string | null
          changed_by_name?: string | null
          created_at?: string
          field_name?: string | null
          id?: string
          new_value?: string | null
          old_value?: string | null
          plan_id?: string | null
          student_id: string
        }
        Update: {
          action?: string
          changed_by?: string | null
          changed_by_name?: string | null
          created_at?: string
          field_name?: string | null
          id?: string
          new_value?: string | null
          old_value?: string | null
          plan_id?: string | null
          student_id?: string
        }
        Relationships: []
      }
      student_plan_progress: {
        Row: {
          actual_linking: number | null
          actual_memorization: number | null
          actual_pages: number
          actual_review: number | null
          attendance_days: number
          commitment_percentage: number
          created_at: string
          id: string
          month_number: number
          notes: string | null
          plan_id: string
          status: string
          student_id: string
          target_pages: number
          updated_at: string
          week_number: number
        }
        ComputedFields: never
        Insert: {
          actual_linking?: number | null
          actual_memorization?: number | null
          actual_pages?: number
          actual_review?: number | null
          attendance_days?: number
          commitment_percentage?: number
          created_at?: string
          id?: string
          month_number?: number
          notes?: string | null
          plan_id: string
          status?: string
          student_id: string
          target_pages?: number
          updated_at?: string
          week_number?: number
        }
        Update: {
          actual_linking?: number | null
          actual_memorization?: number | null
          actual_pages?: number
          actual_review?: number | null
          attendance_days?: number
          commitment_percentage?: number
          created_at?: string
          id?: string
          month_number?: number
          notes?: string | null
          plan_id?: string
          status?: string
          student_id?: string
          target_pages?: number
          updated_at?: string
          week_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "student_plan_progress_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "student_annual_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_plan_progress_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      student_points: {
        Row: {
          created_at: string
          id: string
          points: number
          reason: string
          source_id: string | null
          source_type: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          points: number
          reason: string
          source_id?: string | null
          source_type?: string
          student_id: string
        }
        Update: {
          created_at?: string
          id?: string
          points?: number
          reason?: string
          source_id?: string | null
          source_type?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_points_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      student_quizzes: {
        Row: {
          correct_answers: number | null
          created_at: string
          difficulty: string
          grade_label: string | null
          halaqa_id: string | null
          id: string
          memorized_content: string | null
          notes: string | null
          quiz_date: string
          score: number | null
          status: string
          student_id: string
          teacher_id: string | null
          total_questions: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          correct_answers?: number | null
          created_at?: string
          difficulty?: string
          grade_label?: string | null
          halaqa_id?: string | null
          id?: string
          memorized_content?: string | null
          notes?: string | null
          quiz_date?: string
          score?: number | null
          status?: string
          student_id: string
          teacher_id?: string | null
          total_questions?: number
          updated_at?: string
        }
        Update: {
          correct_answers?: number | null
          created_at?: string
          difficulty?: string
          grade_label?: string | null
          halaqa_id?: string | null
          id?: string
          memorized_content?: string | null
          notes?: string | null
          quiz_date?: string
          score?: number | null
          status?: string
          student_id?: string
          teacher_id?: string | null
          total_questions?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_quizzes_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_quizzes_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_quizzes_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_quizzes_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_quizzes_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      student_status_log: {
        Row: {
          changed_by: string | null
          changed_by_name: string | null
          created_at: string
          id: string
          is_system: boolean
          new_status: string
          old_status: string | null
          reason_category: string
          reason_detail: string | null
          student_id: string
          transfer_destination: string | null
        }
        ComputedFields: never
        Insert: {
          changed_by?: string | null
          changed_by_name?: string | null
          created_at?: string
          id?: string
          is_system?: boolean
          new_status: string
          old_status?: string | null
          reason_category?: string
          reason_detail?: string | null
          student_id: string
          transfer_destination?: string | null
        }
        Update: {
          changed_by?: string | null
          changed_by_name?: string | null
          created_at?: string
          id?: string
          is_system?: boolean
          new_status?: string
          old_status?: string | null
          reason_category?: string
          reason_detail?: string | null
          student_id?: string
          transfer_destination?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "student_status_log_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      students: {
        Row: {
          accompanied_by: string | null
          birth_date_gregorian: string | null
          birth_date_hijri: string | null
          created_at: string
          current_level: string | null
          father_alive: boolean | null
          full_name: string
          grade: string | null
          guardian_name: string | null
          guardian_national_id: string | null
          guardian_phone: string | null
          guardian_phone_alt: string | null
          guardian_relation: string | null
          guardian_work: string | null
          halaqa_id: string | null
          has_anemia: boolean | null
          has_asthma: boolean | null
          has_chest_sensitivity: boolean | null
          has_diabetes: boolean | null
          has_epilepsy: boolean | null
          has_frequent_urination: boolean | null
          has_hearing_impairment: boolean | null
          has_hypertension: boolean | null
          has_vision_impairment: boolean | null
          id: string
          inactivation_date: string | null
          inactivation_reason: string | null
          join_date: string
          lives_with: string | null
          lives_with_other: string | null
          memorization_amount: string | null
          mother_alive: boolean | null
          national_id: string | null
          nationality: string | null
          notes: string | null
          other_health_conditions: string | null
          previously_enrolled: boolean | null
          registration_date_hijri: string | null
          residence_location: string | null
          school_name: string | null
          status: Database["public"]["Enums"]["student_status"]
          student_code: string | null
          student_phone: string | null
          total_memorized_pages: number | null
          transfer_destination: string | null
          updated_at: string
          warning_level: number | null
        }
        ComputedFields: never
        Insert: {
          accompanied_by?: string | null
          birth_date_gregorian?: string | null
          birth_date_hijri?: string | null
          created_at?: string
          current_level?: string | null
          father_alive?: boolean | null
          full_name: string
          grade?: string | null
          guardian_name?: string | null
          guardian_national_id?: string | null
          guardian_phone?: string | null
          guardian_phone_alt?: string | null
          guardian_relation?: string | null
          guardian_work?: string | null
          halaqa_id?: string | null
          has_anemia?: boolean | null
          has_asthma?: boolean | null
          has_chest_sensitivity?: boolean | null
          has_diabetes?: boolean | null
          has_epilepsy?: boolean | null
          has_frequent_urination?: boolean | null
          has_hearing_impairment?: boolean | null
          has_hypertension?: boolean | null
          has_vision_impairment?: boolean | null
          id?: string
          inactivation_date?: string | null
          inactivation_reason?: string | null
          join_date?: string
          lives_with?: string | null
          lives_with_other?: string | null
          memorization_amount?: string | null
          mother_alive?: boolean | null
          national_id?: string | null
          nationality?: string | null
          notes?: string | null
          other_health_conditions?: string | null
          previously_enrolled?: boolean | null
          registration_date_hijri?: string | null
          residence_location?: string | null
          school_name?: string | null
          status?: Database["public"]["Enums"]["student_status"]
          student_code?: string | null
          student_phone?: string | null
          total_memorized_pages?: number | null
          transfer_destination?: string | null
          updated_at?: string
          warning_level?: number | null
        }
        Update: {
          accompanied_by?: string | null
          birth_date_gregorian?: string | null
          birth_date_hijri?: string | null
          created_at?: string
          current_level?: string | null
          father_alive?: boolean | null
          full_name?: string
          grade?: string | null
          guardian_name?: string | null
          guardian_national_id?: string | null
          guardian_phone?: string | null
          guardian_phone_alt?: string | null
          guardian_relation?: string | null
          guardian_work?: string | null
          halaqa_id?: string | null
          has_anemia?: boolean | null
          has_asthma?: boolean | null
          has_chest_sensitivity?: boolean | null
          has_diabetes?: boolean | null
          has_epilepsy?: boolean | null
          has_frequent_urination?: boolean | null
          has_hearing_impairment?: boolean | null
          has_hypertension?: boolean | null
          has_vision_impairment?: boolean | null
          id?: string
          inactivation_date?: string | null
          inactivation_reason?: string | null
          join_date?: string
          lives_with?: string | null
          lives_with_other?: string | null
          memorization_amount?: string | null
          mother_alive?: boolean | null
          national_id?: string | null
          nationality?: string | null
          notes?: string | null
          other_health_conditions?: string | null
          previously_enrolled?: boolean | null
          registration_date_hijri?: string | null
          residence_location?: string | null
          school_name?: string | null
          status?: Database["public"]["Enums"]["student_status"]
          student_code?: string | null
          student_phone?: string | null
          total_memorized_pages?: number | null
          transfer_destination?: string | null
          updated_at?: string
          warning_level?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "students_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "students_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "students_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
        ]
      }
      summer_attendance: {
        Row: {
          archived_at: string | null
          archived_batch_id: string | null
          attendance_date: string
          created_at: string
          id: string
          notes: string | null
          recorded_by: string | null
          status: string
          summer_student_id: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_batch_id?: string | null
          attendance_date: string
          created_at?: string
          id?: string
          notes?: string | null
          recorded_by?: string | null
          status?: string
          summer_student_id: string
        }
        Update: {
          archived_at?: string | null
          archived_batch_id?: string | null
          attendance_date?: string
          created_at?: string
          id?: string
          notes?: string | null
          recorded_by?: string | null
          status?: string
          summer_student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "summer_attendance_archived_batch_id_fkey"
            columns: ["archived_batch_id"]
            isOneToOne: false
            referencedRelation: "archive_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "summer_attendance_summer_student_id_fkey"
            columns: ["summer_student_id"]
            isOneToOne: false
            referencedRelation: "summer_students"
            referencedColumns: ["id"]
          },
        ]
      }
      summer_daily_records: {
        Row: {
          amyal_score: number
          archived_at: string | null
          archived_batch_id: string | null
          created_at: string
          created_by: string | null
          id: string
          link_from: string | null
          link_mistakes_lahn: number
          link_notifications: number
          link_pages_count: number
          link_passed: boolean
          link_peer_name: string | null
          link_peer_score: number
          link_reciter: string | null
          link_score: number
          link_time_per_page: string | null
          link_to: string | null
          listening_count: number
          listening_score: number
          new_from: string | null
          new_listening_done: boolean
          new_mistakes_lahn: number
          new_notifications: number
          new_passed: boolean
          new_repetitions_done: boolean
          new_score: number
          new_test_score: number
          new_to: string | null
          notes: string | null
          reading_minutes: number | null
          record_date: string
          repetition_score: number
          repetitions_count: number
          summer_student_id: string
          total_score: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amyal_score?: number
          archived_at?: string | null
          archived_batch_id?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          link_from?: string | null
          link_mistakes_lahn?: number
          link_notifications?: number
          link_pages_count?: number
          link_passed?: boolean
          link_peer_name?: string | null
          link_peer_score?: number
          link_reciter?: string | null
          link_score?: number
          link_time_per_page?: string | null
          link_to?: string | null
          listening_count?: number
          listening_score?: number
          new_from?: string | null
          new_listening_done?: boolean
          new_mistakes_lahn?: number
          new_notifications?: number
          new_passed?: boolean
          new_repetitions_done?: boolean
          new_score?: number
          new_test_score?: number
          new_to?: string | null
          notes?: string | null
          reading_minutes?: number | null
          record_date?: string
          repetition_score?: number
          repetitions_count?: number
          summer_student_id: string
          total_score?: number
          updated_at?: string
        }
        Update: {
          amyal_score?: number
          archived_at?: string | null
          archived_batch_id?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          link_from?: string | null
          link_mistakes_lahn?: number
          link_notifications?: number
          link_pages_count?: number
          link_passed?: boolean
          link_peer_name?: string | null
          link_peer_score?: number
          link_reciter?: string | null
          link_score?: number
          link_time_per_page?: string | null
          link_to?: string | null
          listening_count?: number
          listening_score?: number
          new_from?: string | null
          new_listening_done?: boolean
          new_mistakes_lahn?: number
          new_notifications?: number
          new_passed?: boolean
          new_repetitions_done?: boolean
          new_score?: number
          new_test_score?: number
          new_to?: string | null
          notes?: string | null
          reading_minutes?: number | null
          record_date?: string
          repetition_score?: number
          repetitions_count?: number
          summer_student_id?: string
          total_score?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "summer_daily_records_archived_batch_id_fkey"
            columns: ["archived_batch_id"]
            isOneToOne: false
            referencedRelation: "archive_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "summer_daily_records_summer_student_id_fkey"
            columns: ["summer_student_id"]
            isOneToOne: false
            referencedRelation: "summer_students"
            referencedColumns: ["id"]
          },
        ]
      }
      summer_maqare: {
        Row: {
          created_at: string
          id: string
          location: string | null
          maqra_type: string
          name: string
          plan_category: string | null
          program_id: string
          teacher_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          location?: string | null
          maqra_type?: string
          name: string
          plan_category?: string | null
          program_id: string
          teacher_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          location?: string | null
          maqra_type?: string
          name?: string
          plan_category?: string | null
          program_id?: string
          teacher_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "summer_maqare_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "summer_programs"
            referencedColumns: ["id"]
          },
        ]
      }
      summer_plan_change_log: {
        Row: {
          changed_by: string | null
          changed_by_name: string | null
          created_at: string
          id: string
          new_assigned_reciter: string | null
          new_plan_goal: string | null
          new_plan_track: string | null
          new_plan_type: string | null
          old_assigned_reciter: string | null
          old_plan_goal: string | null
          old_plan_track: string | null
          old_plan_type: string | null
          summer_student_id: string
        }
        ComputedFields: never
        Insert: {
          changed_by?: string | null
          changed_by_name?: string | null
          created_at?: string
          id?: string
          new_assigned_reciter?: string | null
          new_plan_goal?: string | null
          new_plan_track?: string | null
          new_plan_type?: string | null
          old_assigned_reciter?: string | null
          old_plan_goal?: string | null
          old_plan_track?: string | null
          old_plan_type?: string | null
          summer_student_id: string
        }
        Update: {
          changed_by?: string | null
          changed_by_name?: string | null
          created_at?: string
          id?: string
          new_assigned_reciter?: string | null
          new_plan_goal?: string | null
          new_plan_track?: string | null
          new_plan_type?: string | null
          old_assigned_reciter?: string | null
          old_plan_goal?: string | null
          old_plan_track?: string | null
          old_plan_type?: string | null
          summer_student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "summer_plan_change_log_summer_student_id_fkey"
            columns: ["summer_student_id"]
            isOneToOne: false
            referencedRelation: "summer_students"
            referencedColumns: ["id"]
          },
        ]
      }
      summer_programs: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          end_date: string
          id: string
          name: string
          start_date: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          end_date: string
          id?: string
          name: string
          start_date: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          end_date?: string
          id?: string
          name?: string
          start_date?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      summer_rooted_mistakes: {
        Row: {
          ayah_number: string | null
          correction: string | null
          created_at: string
          created_by: string | null
          id: string
          mistake_type: string
          resolved: boolean
          summer_student_id: string
          surah: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ayah_number?: string | null
          correction?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          mistake_type?: string
          resolved?: boolean
          summer_student_id: string
          surah: string
          updated_at?: string
        }
        Update: {
          ayah_number?: string | null
          correction?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          mistake_type?: string
          resolved?: boolean
          summer_student_id?: string
          surah?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "summer_rooted_mistakes_summer_student_id_fkey"
            columns: ["summer_student_id"]
            isOneToOne: false
            referencedRelation: "summer_students"
            referencedColumns: ["id"]
          },
        ]
      }
      summer_students: {
        Row: {
          active: boolean | null
          assigned_reciter: string | null
          created_at: string
          daily_pages: number
          id: string
          joined_at: string
          juz_from: number | null
          juz_to: number | null
          maqra_id: string
          mastered_juz: number[]
          pages_target: number
          plan_end_date: string | null
          plan_goal: string | null
          plan_start_date: string | null
          plan_track: string | null
          plan_type: string | null
          source_halaqa_id: string | null
          student_id: string
          working_days: number | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          assigned_reciter?: string | null
          created_at?: string
          daily_pages?: number
          id?: string
          joined_at?: string
          juz_from?: number | null
          juz_to?: number | null
          maqra_id: string
          mastered_juz?: number[]
          pages_target?: number
          plan_end_date?: string | null
          plan_goal?: string | null
          plan_start_date?: string | null
          plan_track?: string | null
          plan_type?: string | null
          source_halaqa_id?: string | null
          student_id: string
          working_days?: number | null
        }
        Update: {
          active?: boolean | null
          assigned_reciter?: string | null
          created_at?: string
          daily_pages?: number
          id?: string
          joined_at?: string
          juz_from?: number | null
          juz_to?: number | null
          maqra_id?: string
          mastered_juz?: number[]
          pages_target?: number
          plan_end_date?: string | null
          plan_goal?: string | null
          plan_start_date?: string | null
          plan_track?: string | null
          plan_type?: string | null
          source_halaqa_id?: string | null
          student_id?: string
          working_days?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "summer_students_maqra_id_fkey"
            columns: ["maqra_id"]
            isOneToOne: false
            referencedRelation: "summer_maqare"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "summer_students_source_halaqa_id_fkey"
            columns: ["source_halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "summer_students_source_halaqa_id_fkey"
            columns: ["source_halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "summer_students_source_halaqa_id_fkey"
            columns: ["source_halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "summer_students_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      talqeen_chapters: {
        Row: {
          chapter_number: number
          created_at: string | null
          curriculum_id: string | null
          description: string | null
          grade_group: string
          id: string
          sort_order: number | null
          title: string
        }
        ComputedFields: never
        Insert: {
          chapter_number: number
          created_at?: string | null
          curriculum_id?: string | null
          description?: string | null
          grade_group: string
          id?: string
          sort_order?: number | null
          title: string
        }
        Update: {
          chapter_number?: number
          created_at?: string | null
          curriculum_id?: string | null
          description?: string | null
          grade_group?: string
          id?: string
          sort_order?: number | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "talqeen_chapters_curriculum_id_fkey"
            columns: ["curriculum_id"]
            isOneToOne: false
            referencedRelation: "talqeen_curricula"
            referencedColumns: ["id"]
          },
        ]
      }
      talqeen_curricula: {
        Row: {
          active: boolean
          code: string
          created_at: string
          description: string | null
          id: string
          name: string
          notes: string | null
          total_weeks: number
          updated_at: string
          year_hijri: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          description?: string | null
          id?: string
          name: string
          notes?: string | null
          total_weeks?: number
          updated_at?: string
          year_hijri?: string | null
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          notes?: string | null
          total_weeks?: number
          updated_at?: string
          year_hijri?: string | null
        }
        Relationships: []
      }
      talqeen_curriculum_change_log: {
        Row: {
          affected_students_count: number
          changed_by: string | null
          created_at: string
          halaqa_id: string
          id: string
          new_curriculum_id: string | null
          old_curriculum_id: string | null
          reverted: boolean
          reverted_at: string | null
          reverted_by: string | null
        }
        ComputedFields: never
        Insert: {
          affected_students_count?: number
          changed_by?: string | null
          created_at?: string
          halaqa_id: string
          id?: string
          new_curriculum_id?: string | null
          old_curriculum_id?: string | null
          reverted?: boolean
          reverted_at?: string | null
          reverted_by?: string | null
        }
        Update: {
          affected_students_count?: number
          changed_by?: string | null
          created_at?: string
          halaqa_id?: string
          id?: string
          new_curriculum_id?: string | null
          old_curriculum_id?: string | null
          reverted?: boolean
          reverted_at?: string | null
          reverted_by?: string | null
        }
        Relationships: []
      }
      talqeen_curriculum_days: {
        Row: {
          created_at: string
          day_name: string
          day_order: number
          educational: string | null
          id: string
          lesson: string | null
          notes: string | null
          quran_homework: string | null
          reading_at_home: string | null
          reading_in_class: string | null
          week_id: string
          written_homework: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          day_name: string
          day_order: number
          educational?: string | null
          id?: string
          lesson?: string | null
          notes?: string | null
          quran_homework?: string | null
          reading_at_home?: string | null
          reading_in_class?: string | null
          week_id: string
          written_homework?: string | null
        }
        Update: {
          created_at?: string
          day_name?: string
          day_order?: number
          educational?: string | null
          id?: string
          lesson?: string | null
          notes?: string | null
          quran_homework?: string | null
          reading_at_home?: string | null
          reading_in_class?: string | null
          week_id?: string
          written_homework?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "talqeen_curriculum_days_week_id_fkey"
            columns: ["week_id"]
            isOneToOne: false
            referencedRelation: "talqeen_curriculum_weeks"
            referencedColumns: ["id"]
          },
        ]
      }
      talqeen_curriculum_weeks: {
        Row: {
          created_at: string
          curriculum_id: string
          id: string
          lesson_topic: string | null
          title: string | null
          updated_at: string
          week_number: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          curriculum_id: string
          id?: string
          lesson_topic?: string | null
          title?: string | null
          updated_at?: string
          week_number: number
        }
        Update: {
          created_at?: string
          curriculum_id?: string
          id?: string
          lesson_topic?: string | null
          title?: string | null
          updated_at?: string
          week_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "talqeen_curriculum_weeks_curriculum_id_fkey"
            columns: ["curriculum_id"]
            isOneToOne: false
            referencedRelation: "talqeen_curricula"
            referencedColumns: ["id"]
          },
        ]
      }
      talqeen_lessons: {
        Row: {
          audio_url: string | null
          chapter_id: string | null
          content: string | null
          created_at: string | null
          created_by: string | null
          estimated_duration_minutes: number | null
          id: string
          is_active: boolean | null
          lesson_number: number
          lesson_type: string | null
          notes: string | null
          pdf_storage_path: string | null
          pdf_url: string | null
          title: string
          updated_at: string | null
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          audio_url?: string | null
          chapter_id?: string | null
          content?: string | null
          created_at?: string | null
          created_by?: string | null
          estimated_duration_minutes?: number | null
          id?: string
          is_active?: boolean | null
          lesson_number: number
          lesson_type?: string | null
          notes?: string | null
          pdf_storage_path?: string | null
          pdf_url?: string | null
          title: string
          updated_at?: string | null
          video_url?: string | null
        }
        Update: {
          audio_url?: string | null
          chapter_id?: string | null
          content?: string | null
          created_at?: string | null
          created_by?: string | null
          estimated_duration_minutes?: number | null
          id?: string
          is_active?: boolean | null
          lesson_number?: number
          lesson_type?: string | null
          notes?: string | null
          pdf_storage_path?: string | null
          pdf_url?: string | null
          title?: string
          updated_at?: string | null
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "talqeen_lessons_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "talqeen_chapters"
            referencedColumns: ["id"]
          },
        ]
      }
      talqeen_program_assignments: {
        Row: {
          assigned_at: string | null
          assigned_by: string | null
          curriculum_id: string | null
          halaqa_id: string | null
          id: string
          is_active: boolean | null
          notes: string | null
          start_date: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string | null
          assigned_by?: string | null
          curriculum_id?: string | null
          halaqa_id?: string | null
          id?: string
          is_active?: boolean | null
          notes?: string | null
          start_date?: string | null
        }
        Update: {
          assigned_at?: string | null
          assigned_by?: string | null
          curriculum_id?: string | null
          halaqa_id?: string | null
          id?: string
          is_active?: boolean | null
          notes?: string | null
          start_date?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "talqeen_program_assignments_curriculum_id_fkey"
            columns: ["curriculum_id"]
            isOneToOne: false
            referencedRelation: "talqeen_curricula"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "talqeen_program_assignments_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "talqeen_program_assignments_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "talqeen_program_assignments_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
        ]
      }
      talqeen_program_progress: {
        Row: {
          assignment_id: string | null
          completed_at: string | null
          created_at: string | null
          halaqa_id: string | null
          id: string
          lesson_id: string | null
          status: string | null
          teacher_notes: string | null
        }
        ComputedFields: never
        Insert: {
          assignment_id?: string | null
          completed_at?: string | null
          created_at?: string | null
          halaqa_id?: string | null
          id?: string
          lesson_id?: string | null
          status?: string | null
          teacher_notes?: string | null
        }
        Update: {
          assignment_id?: string | null
          completed_at?: string | null
          created_at?: string | null
          halaqa_id?: string | null
          id?: string
          lesson_id?: string | null
          status?: string | null
          teacher_notes?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "talqeen_program_progress_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "talqeen_program_assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "talqeen_program_progress_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "talqeen_program_progress_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "talqeen_program_progress_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "talqeen_program_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "talqeen_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      talqeen_session_attendance: {
        Row: {
          archived_at: string | null
          archived_batch_id: string | null
          created_at: string
          homework_status: string
          id: string
          notes: string | null
          session_id: string
          status: string
          student_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_batch_id?: string | null
          created_at?: string
          homework_status?: string
          id?: string
          notes?: string | null
          session_id: string
          status?: string
          student_id: string
          updated_at?: string
        }
        Update: {
          archived_at?: string | null
          archived_batch_id?: string | null
          created_at?: string
          homework_status?: string
          id?: string
          notes?: string | null
          session_id?: string
          status?: string
          student_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "talqeen_session_attendance_archived_batch_id_fkey"
            columns: ["archived_batch_id"]
            isOneToOne: false
            referencedRelation: "archive_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "talqeen_session_attendance_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "talqeen_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "talqeen_session_attendance_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      talqeen_sessions: {
        Row: {
          archived_at: string | null
          archived_batch_id: string | null
          attendance_done: boolean | null
          attendance_done_at: string | null
          created_at: string | null
          educational_program_details: string | null
          educational_program_title: string | null
          executed: boolean
          executed_at: string | null
          execution_notes: string | null
          from_ayah: number | null
          halaqa_id: string
          homework: string | null
          homework_checked: boolean | null
          homework_checked_at: string | null
          homework_due_date: string | null
          id: string
          lesson_done: boolean | null
          lesson_done_at: string | null
          notes: string | null
          session_date: string
          status: string | null
          surah: string
          tarbia_done: boolean | null
          tarbia_done_at: string | null
          teacher_id: string | null
          to_ayah: number | null
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_batch_id?: string | null
          attendance_done?: boolean | null
          attendance_done_at?: string | null
          created_at?: string | null
          educational_program_details?: string | null
          educational_program_title?: string | null
          executed?: boolean
          executed_at?: string | null
          execution_notes?: string | null
          from_ayah?: number | null
          halaqa_id: string
          homework?: string | null
          homework_checked?: boolean | null
          homework_checked_at?: string | null
          homework_due_date?: string | null
          id?: string
          lesson_done?: boolean | null
          lesson_done_at?: string | null
          notes?: string | null
          session_date?: string
          status?: string | null
          surah: string
          tarbia_done?: boolean | null
          tarbia_done_at?: string | null
          teacher_id?: string | null
          to_ayah?: number | null
        }
        Update: {
          archived_at?: string | null
          archived_batch_id?: string | null
          attendance_done?: boolean | null
          attendance_done_at?: string | null
          created_at?: string | null
          educational_program_details?: string | null
          educational_program_title?: string | null
          executed?: boolean
          executed_at?: string | null
          execution_notes?: string | null
          from_ayah?: number | null
          halaqa_id?: string
          homework?: string | null
          homework_checked?: boolean | null
          homework_checked_at?: string | null
          homework_due_date?: string | null
          id?: string
          lesson_done?: boolean | null
          lesson_done_at?: string | null
          notes?: string | null
          session_date?: string
          status?: string | null
          surah?: string
          tarbia_done?: boolean | null
          tarbia_done_at?: string | null
          teacher_id?: string | null
          to_ayah?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "talqeen_sessions_archived_batch_id_fkey"
            columns: ["archived_batch_id"]
            isOneToOne: false
            referencedRelation: "archive_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "talqeen_sessions_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "talqeen_sessions_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "talqeen_sessions_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
        ]
      }
      talqeen_student_curricula: {
        Row: {
          active: boolean
          created_at: string
          curriculum_id: string
          halaqa_id: string | null
          id: string
          notes: string | null
          start_date: string | null
          student_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          curriculum_id: string
          halaqa_id?: string | null
          id?: string
          notes?: string | null
          start_date?: string | null
          student_id: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          curriculum_id?: string
          halaqa_id?: string | null
          id?: string
          notes?: string | null
          start_date?: string | null
          student_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "talqeen_student_curricula_curriculum_id_fkey"
            columns: ["curriculum_id"]
            isOneToOne: false
            referencedRelation: "talqeen_curricula"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "talqeen_student_curricula_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "talqeen_student_curricula_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "talqeen_student_curricula_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "talqeen_student_curricula_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      talqeen_student_tests: {
        Row: {
          attendance_max: number | null
          attendance_score: number | null
          certificate_issued_at: string | null
          certificate_number: string | null
          created_at: string
          created_by: string | null
          curriculum_id: string | null
          homework_max: number | null
          homework_score: number | null
          id: string
          max_score: number | null
          notes: string | null
          score: number | null
          status: string
          student_id: string
          test_date: string
          test_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attendance_max?: number | null
          attendance_score?: number | null
          certificate_issued_at?: string | null
          certificate_number?: string | null
          created_at?: string
          created_by?: string | null
          curriculum_id?: string | null
          homework_max?: number | null
          homework_score?: number | null
          id?: string
          max_score?: number | null
          notes?: string | null
          score?: number | null
          status?: string
          student_id: string
          test_date?: string
          test_type: string
          updated_at?: string
        }
        Update: {
          attendance_max?: number | null
          attendance_score?: number | null
          certificate_issued_at?: string | null
          certificate_number?: string | null
          created_at?: string
          created_by?: string | null
          curriculum_id?: string | null
          homework_max?: number | null
          homework_score?: number | null
          id?: string
          max_score?: number | null
          notes?: string | null
          score?: number | null
          status?: string
          student_id?: string
          test_date?: string
          test_type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "talqeen_student_tests_curriculum_id_fkey"
            columns: ["curriculum_id"]
            isOneToOne: false
            referencedRelation: "talqeen_curricula"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "talqeen_student_tests_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      tarbawi_events: {
        Row: {
          archived_at: string | null
          archived_batch_id: string | null
          created_at: string
          created_by: string | null
          description: string | null
          event_date: string
          event_time: string | null
          event_type: string
          id: string
          location: string | null
          program_id: string | null
          title: string
          updated_at: string
          visible_to_guardians: boolean
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_batch_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          event_date: string
          event_time?: string | null
          event_type?: string
          id?: string
          location?: string | null
          program_id?: string | null
          title: string
          updated_at?: string
          visible_to_guardians?: boolean
        }
        Update: {
          archived_at?: string | null
          archived_batch_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          event_date?: string
          event_time?: string | null
          event_type?: string
          id?: string
          location?: string | null
          program_id?: string | null
          title?: string
          updated_at?: string
          visible_to_guardians?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "tarbawi_events_archived_batch_id_fkey"
            columns: ["archived_batch_id"]
            isOneToOne: false
            referencedRelation: "archive_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarbawi_events_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "tarbawi_programs"
            referencedColumns: ["id"]
          },
        ]
      }
      tarbawi_exam_scores: {
        Row: {
          created_at: string
          exam_id: string
          id: string
          notes: string | null
          recorded_by: string | null
          score: number | null
          student_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          exam_id: string
          id?: string
          notes?: string | null
          recorded_by?: string | null
          score?: number | null
          student_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          exam_id?: string
          id?: string
          notes?: string | null
          recorded_by?: string | null
          score?: number | null
          student_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tarbawi_exam_scores_exam_id_fkey"
            columns: ["exam_id"]
            isOneToOne: false
            referencedRelation: "tarbawi_exams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarbawi_exam_scores_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      tarbawi_exams: {
        Row: {
          created_at: string
          created_by: string | null
          exam_date: string
          exam_type: string
          halaqa_id: string | null
          id: string
          max_score: number
          notes: string | null
          program_id: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          exam_date?: string
          exam_type?: string
          halaqa_id?: string | null
          id?: string
          max_score?: number
          notes?: string | null
          program_id?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          exam_date?: string
          exam_type?: string
          halaqa_id?: string | null
          id?: string
          max_score?: number
          notes?: string | null
          program_id?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tarbawi_exams_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarbawi_exams_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarbawi_exams_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarbawi_exams_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "tarbawi_programs"
            referencedColumns: ["id"]
          },
        ]
      }
      tarbawi_practice_attempts: {
        Row: {
          answers: NonNullable<Json>
          created_at: string
          id: string
          quiz_id: string
          score: number | null
          student_id: string
          submitted_at: string
          total_questions: number | null
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          created_at?: string
          id?: string
          quiz_id: string
          score?: number | null
          student_id: string
          submitted_at?: string
          total_questions?: number | null
        }
        Update: {
          answers?: NonNullable<Json>
          created_at?: string
          id?: string
          quiz_id?: string
          score?: number | null
          student_id?: string
          submitted_at?: string
          total_questions?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "tarbawi_practice_attempts_quiz_id_fkey"
            columns: ["quiz_id"]
            isOneToOne: false
            referencedRelation: "tarbawi_practice_quizzes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarbawi_practice_attempts_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      tarbawi_practice_quizzes: {
        Row: {
          active: boolean
          created_at: string
          created_by: string | null
          difficulty: string
          halaqa_id: string | null
          id: string
          material_id: string | null
          program_id: string | null
          question_type: string
          questions: NonNullable<Json>
          title: string
          topic: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          created_by?: string | null
          difficulty?: string
          halaqa_id?: string | null
          id?: string
          material_id?: string | null
          program_id?: string | null
          question_type?: string
          questions?: NonNullable<Json>
          title: string
          topic?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          created_by?: string | null
          difficulty?: string
          halaqa_id?: string | null
          id?: string
          material_id?: string | null
          program_id?: string | null
          question_type?: string
          questions?: NonNullable<Json>
          title?: string
          topic?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tarbawi_practice_quizzes_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarbawi_practice_quizzes_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarbawi_practice_quizzes_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarbawi_practice_quizzes_material_id_fkey"
            columns: ["material_id"]
            isOneToOne: false
            referencedRelation: "program_materials"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarbawi_practice_quizzes_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "tarbawi_programs"
            referencedColumns: ["id"]
          },
        ]
      }
      tarbawi_program_halaqat: {
        Row: {
          created_at: string
          halaqa_id: string
          id: string
          notified_at: string | null
          program_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          halaqa_id: string
          id?: string
          notified_at?: string | null
          program_id: string
        }
        Update: {
          created_at?: string
          halaqa_id?: string
          id?: string
          notified_at?: string | null
          program_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tarbawi_program_halaqat_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarbawi_program_halaqat_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarbawi_program_halaqat_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarbawi_program_halaqat_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "tarbawi_programs"
            referencedColumns: ["id"]
          },
        ]
      }
      tarbawi_programs: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          end_date: string | null
          goal: string | null
          id: string
          name: string
          session_weekday: number | null
          start_date: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          end_date?: string | null
          goal?: string | null
          id?: string
          name: string
          session_weekday?: number | null
          start_date?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          end_date?: string | null
          goal?: string | null
          id?: string
          name?: string
          session_weekday?: number | null
          start_date?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      tarbawi_survey_invites: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          respondent_type: string
          student_id: string | null
          survey_id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string
          id?: string
          respondent_type?: string
          student_id?: string | null
          survey_id: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          respondent_type?: string
          student_id?: string | null
          survey_id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tarbawi_survey_invites_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarbawi_survey_invites_survey_id_fkey"
            columns: ["survey_id"]
            isOneToOne: false
            referencedRelation: "tarbawi_surveys"
            referencedColumns: ["id"]
          },
        ]
      }
      tarbawi_survey_questions: {
        Row: {
          created_at: string
          id: string
          options: NonNullable<Json>
          order_index: number
          question_text: string
          question_type: string
          required: boolean
          survey_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          options?: NonNullable<Json>
          order_index?: number
          question_text: string
          question_type?: string
          required?: boolean
          survey_id: string
        }
        Update: {
          created_at?: string
          id?: string
          options?: NonNullable<Json>
          order_index?: number
          question_text?: string
          question_type?: string
          required?: boolean
          survey_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tarbawi_survey_questions_survey_id_fkey"
            columns: ["survey_id"]
            isOneToOne: false
            referencedRelation: "tarbawi_surveys"
            referencedColumns: ["id"]
          },
        ]
      }
      tarbawi_survey_responses: {
        Row: {
          answers: NonNullable<Json>
          id: string
          invite_id: string | null
          respondent_type: string
          student_id: string | null
          submitted_at: string
          survey_id: string
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          id?: string
          invite_id?: string | null
          respondent_type?: string
          student_id?: string | null
          submitted_at?: string
          survey_id: string
        }
        Update: {
          answers?: NonNullable<Json>
          id?: string
          invite_id?: string | null
          respondent_type?: string
          student_id?: string | null
          submitted_at?: string
          survey_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tarbawi_survey_responses_invite_id_fkey"
            columns: ["invite_id"]
            isOneToOne: false
            referencedRelation: "tarbawi_survey_invites"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarbawi_survey_responses_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarbawi_survey_responses_survey_id_fkey"
            columns: ["survey_id"]
            isOneToOne: false
            referencedRelation: "tarbawi_surveys"
            referencedColumns: ["id"]
          },
        ]
      }
      tarbawi_surveys: {
        Row: {
          audience: string
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          phase: string
          program_id: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audience?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          phase?: string
          program_id?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          audience?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          phase?: string
          program_id?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tarbawi_surveys_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "tarbawi_programs"
            referencedColumns: ["id"]
          },
        ]
      }
      tarbawi_weekly_records: {
        Row: {
          archived_at: string | null
          archived_batch_id: string | null
          created_at: string
          halaqa_id: string | null
          id: string
          listening_done: boolean | null
          listening_minutes: number | null
          memorization_amount: string | null
          memorization_done: boolean | null
          notes: string | null
          program_id: string
          reading_done: boolean | null
          reading_pages: number | null
          recorded_by: string | null
          session_attendance: string | null
          student_id: string
          updated_at: string
          week_start: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_batch_id?: string | null
          created_at?: string
          halaqa_id?: string | null
          id?: string
          listening_done?: boolean | null
          listening_minutes?: number | null
          memorization_amount?: string | null
          memorization_done?: boolean | null
          notes?: string | null
          program_id: string
          reading_done?: boolean | null
          reading_pages?: number | null
          recorded_by?: string | null
          session_attendance?: string | null
          student_id: string
          updated_at?: string
          week_start: string
        }
        Update: {
          archived_at?: string | null
          archived_batch_id?: string | null
          created_at?: string
          halaqa_id?: string | null
          id?: string
          listening_done?: boolean | null
          listening_minutes?: number | null
          memorization_amount?: string | null
          memorization_done?: boolean | null
          notes?: string | null
          program_id?: string
          reading_done?: boolean | null
          reading_pages?: number | null
          recorded_by?: string | null
          session_attendance?: string | null
          student_id?: string
          updated_at?: string
          week_start?: string
        }
        Relationships: [
          {
            foreignKeyName: "tarbawi_weekly_records_archived_batch_id_fkey"
            columns: ["archived_batch_id"]
            isOneToOne: false
            referencedRelation: "archive_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarbawi_weekly_records_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarbawi_weekly_records_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarbawi_weekly_records_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarbawi_weekly_records_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "tarbawi_programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarbawi_weekly_records_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      teacher_evaluations: {
        Row: {
          comment: string | null
          created_at: string
          guardian_id: string
          id: string
          rating_commitment: number
          rating_communication: number
          rating_development: number
          rating_performance: number
          rating_treatment: number
          student_id: string | null
          teacher_id: string
          term: string
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          created_at?: string
          guardian_id: string
          id?: string
          rating_commitment: number
          rating_communication: number
          rating_development: number
          rating_performance: number
          rating_treatment: number
          student_id?: string | null
          teacher_id: string
          term?: string
        }
        Update: {
          comment?: string | null
          created_at?: string
          guardian_id?: string
          id?: string
          rating_commitment?: number
          rating_communication?: number
          rating_development?: number
          rating_performance?: number
          rating_treatment?: number
          student_id?: string | null
          teacher_id?: string
          term?: string
        }
        Relationships: [
          {
            foreignKeyName: "teacher_evaluations_guardian_id_fkey"
            columns: ["guardian_id"]
            isOneToOne: false
            referencedRelation: "guardian_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "teacher_evaluations_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "teacher_evaluations_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      temporary_access_overrides: {
        Row: {
          created_at: string
          end_date: string
          granted_by: string
          halaqa_id: string
          id: string
          reason: string | null
          start_date: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          end_date: string
          granted_by: string
          halaqa_id: string
          id?: string
          reason?: string | null
          start_date?: string
          user_id: string
        }
        Update: {
          created_at?: string
          end_date?: string
          granted_by?: string
          halaqa_id?: string
          id?: string
          reason?: string | null
          start_date?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "temporary_access_overrides_granted_by_fkey"
            columns: ["granted_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "temporary_access_overrides_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "temporary_access_overrides_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "temporary_access_overrides_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "temporary_access_overrides_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      trip_attendance: {
        Row: {
          created_at: string
          id: string
          note: string | null
          status: string
          student_id: string
          trip_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          note?: string | null
          status?: string
          student_id: string
          trip_id: string
        }
        Update: {
          created_at?: string
          id?: string
          note?: string | null
          status?: string
          student_id?: string
          trip_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trip_attendance_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trip_attendance_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      trip_halaqat: {
        Row: {
          created_at: string
          halaqa_id: string
          id: string
          trip_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          halaqa_id: string
          id?: string
          trip_id: string
        }
        Update: {
          created_at?: string
          halaqa_id?: string
          id?: string
          trip_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trip_halaqat_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trip_halaqat_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trip_halaqat_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trip_halaqat_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      trip_status_log: {
        Row: {
          changed_at: string
          changed_by: string | null
          id: string
          new_status: string
          note: string | null
          old_status: string | null
          trip_id: string
        }
        ComputedFields: never
        Insert: {
          changed_at?: string
          changed_by?: string | null
          id?: string
          new_status: string
          note?: string | null
          old_status?: string | null
          trip_id: string
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          id?: string
          new_status?: string
          note?: string | null
          old_status?: string | null
          trip_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trip_status_log_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trip_status_log_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      trips: {
        Row: {
          archived_at: string | null
          archived_batch_id: string | null
          capacity: number | null
          created_at: string
          created_by: string | null
          description: string | null
          end_time: string | null
          estimated_return_time: string | null
          halaqa_id: string | null
          id: string
          location: string | null
          start_time: string | null
          status: string
          supervising_teacher_id: string | null
          title: string
          trip_date: string
          trip_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_batch_id?: string | null
          capacity?: number | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          end_time?: string | null
          estimated_return_time?: string | null
          halaqa_id?: string | null
          id?: string
          location?: string | null
          start_time?: string | null
          status?: string
          supervising_teacher_id?: string | null
          title: string
          trip_date: string
          trip_type?: string
          updated_at?: string
        }
        Update: {
          archived_at?: string | null
          archived_batch_id?: string | null
          capacity?: number | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          end_time?: string | null
          estimated_return_time?: string | null
          halaqa_id?: string | null
          id?: string
          location?: string | null
          start_time?: string | null
          status?: string
          supervising_teacher_id?: string | null
          title?: string
          trip_date?: string
          trip_type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "trips_archived_batch_id_fkey"
            columns: ["archived_batch_id"]
            isOneToOne: false
            referencedRelation: "archive_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trips_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trips_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trips_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_tahfeez"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trips_halaqa_id_fkey"
            columns: ["halaqa_id"]
            isOneToOne: false
            referencedRelation: "halaqat_talqeen_only"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trips_supervising_teacher_id_fkey"
            columns: ["supervising_teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_notification_preferences: {
        Row: {
          academic_notifications: boolean
          attendance_notifications: boolean
          created_at: string
          enable_email: boolean
          enable_in_app: boolean
          enable_whatsapp: boolean
          id: string
          rewards_notifications: boolean
          system_notifications: boolean
          updated_at: string
          user_id: string
          whatsapp_phone: string | null
        }
        ComputedFields: never
        Insert: {
          academic_notifications?: boolean
          attendance_notifications?: boolean
          created_at?: string
          enable_email?: boolean
          enable_in_app?: boolean
          enable_whatsapp?: boolean
          id?: string
          rewards_notifications?: boolean
          system_notifications?: boolean
          updated_at?: string
          user_id: string
          whatsapp_phone?: string | null
        }
        Update: {
          academic_notifications?: boolean
          attendance_notifications?: boolean
          created_at?: string
          enable_email?: boolean
          enable_in_app?: boolean
          enable_whatsapp?: boolean
          id?: string
          rewards_notifications?: boolean
          system_notifications?: boolean
          updated_at?: string
          user_id?: string
          whatsapp_phone?: string | null
        }
        Relationships: []
      }
      user_permissions: {
        Row: {
          created_at: string
          granted: boolean
          id: string
          permission_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          granted?: boolean
          id?: string
          permission_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          granted?: boolean
          id?: string
          permission_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_permissions_permission_id_fkey"
            columns: ["permission_id"]
            isOneToOne: false
            referencedRelation: "permissions"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      halaqat_tahfeez: {
        Row: {
          active: boolean | null
          assistant_teacher_id: string | null
          capacity_max: number | null
          created_at: string | null
          id: string | null
          level_track_id: string | null
          location: string | null
          name: string | null
          schedule: string | null
          talqeen_curriculum_id: string | null
          teacher_id: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          assistant_teacher_id?: string | null
          capacity_max?: number | null
          created_at?: string | null
          id?: string | null
          level_track_id?: string | null
          location?: string | null
          name?: string | null
          schedule?: string | null
          talqeen_curriculum_id?: string | null
          teacher_id?: string | null
        }
        Update: {
          active?: boolean | null
          assistant_teacher_id?: string | null
          capacity_max?: number | null
          created_at?: string | null
          id?: string | null
          level_track_id?: string | null
          location?: string | null
          name?: string | null
          schedule?: string | null
          talqeen_curriculum_id?: string | null
          teacher_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "halaqat_assistant_teacher_id_fkey"
            columns: ["assistant_teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "halaqat_level_track_id_fkey"
            columns: ["level_track_id"]
            isOneToOne: false
            referencedRelation: "level_tracks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "halaqat_talqeen_curriculum_id_fkey"
            columns: ["talqeen_curriculum_id"]
            isOneToOne: false
            referencedRelation: "talqeen_curricula"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "halaqat_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      halaqat_talqeen_only: {
        Row: {
          active: boolean | null
          assistant_teacher_id: string | null
          capacity_max: number | null
          created_at: string | null
          id: string | null
          level_track_id: string | null
          location: string | null
          name: string | null
          schedule: string | null
          talqeen_curriculum_id: string | null
          teacher_id: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          assistant_teacher_id?: string | null
          capacity_max?: number | null
          created_at?: string | null
          id?: string | null
          level_track_id?: string | null
          location?: string | null
          name?: string | null
          schedule?: string | null
          talqeen_curriculum_id?: string | null
          teacher_id?: string | null
        }
        Update: {
          active?: boolean | null
          assistant_teacher_id?: string | null
          capacity_max?: number | null
          created_at?: string | null
          id?: string | null
          level_track_id?: string | null
          location?: string | null
          name?: string | null
          schedule?: string | null
          talqeen_curriculum_id?: string | null
          teacher_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "halaqat_assistant_teacher_id_fkey"
            columns: ["assistant_teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "halaqat_level_track_id_fkey"
            columns: ["level_track_id"]
            isOneToOne: false
            referencedRelation: "level_tracks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "halaqat_talqeen_curriculum_id_fkey"
            columns: ["talqeen_curriculum_id"]
            isOneToOne: false
            referencedRelation: "talqeen_curricula"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "halaqat_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      archive_targets: {
        Args: Record<PropertyKey, never>
        Returns: {
          date_expr: string
          label_ar: string
          tbl: string
        }[]
      }
      can_purge_students: { Args: Record<PropertyKey, never>; Returns: boolean }
      check_enrollment_status: {
        Args: { phone_number: string }
        Returns: {
          created_at: string
          rejection_reason: string
          status: string
          student_full_name: string
        }[]
      }
      delete_narration_session: {
        Args: { _session_id: string }
        Returns: string
      }
      delete_student_permanently: {
        Args: { _student_id: string }
        Returns: Json
      }
      get_external_narration_token: { Args: { _token: string }; Returns: Json }
      get_staff_role: { Args: { _user_id: string }; Returns: string }
      get_student_pending_surveys: { Args: { _code: string }; Returns: Json }
      get_student_portal_data: { Args: { _code: string }; Returns: Json }
      get_student_practice_quizzes: { Args: { _code: string }; Returns: Json }
      get_tarbawi_survey_by_token: { Args: { _token: string }; Returns: Json }
      guardian_trip_ids: { Args: { _uid: string }; Returns: string[] }
      guardian_update_student: {
        Args: { _fields: Json; _student_id: string }
        Returns: boolean
      }
      has_permission: {
        Args: { _permission_name: string; _user_id: string }
        Returns: boolean
      }
      himmah_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      himmah_assign: {
        Args: { _halaqat: string[]; _participants: string[]; _reviewer: string }
        Returns: number
      }
      himmah_attempt: {
        Args: {
          _action: string
          _attempt?: string
          _day: string
          _hizb?: number
          _mistakes?: number
          _participant?: string
          _request?: string
          _token?: string
          _warnings?: number
        }
        Returns: Json
      }
      himmah_attempt_v2: {
        Args: {
          _action: string
          _attempt?: string
          _day: string
          _hizb?: number
          _melodies?: number
          _mistakes?: number
          _participant?: string
          _request?: string
          _token?: string
          _warnings?: number
        }
        Returns: Json
      }
      himmah_attendance: {
        Args: {
          _day: string
          _participant: string
          _present: boolean
          _token?: string
        }
        Returns: Json
      }
      himmah_attendance_bulk: {
        Args: {
          _day: string
          _participant_ids: string[]
          _present: boolean
          _token?: string
        }
        Returns: Json
      }
      himmah_branding: { Args: { _day: string }; Returns: Json }
      himmah_cancel_attempt: {
        Args: {
          _attempt: string
          _day: string
          _reason?: string
          _token?: string
        }
        Returns: Json
      }
      himmah_code_reviewer: {
        Args: { _code: string; _day: string }
        Returns: string
      }
      himmah_correct: {
        Args: {
          _attempt: string
          _mistakes: number
          _reason: string
          _warnings: number
        }
        Returns: Json
      }
      himmah_correct_v2: {
        Args: {
          _attempt: string
          _melodies: number
          _mistakes: number
          _reason: string
          _warnings: number
        }
        Returns: Json
      }
      himmah_dashboard: {
        Args: { _day: string; _token?: string }
        Returns: Json
      }
      himmah_dashboard_internal: {
        Args: { _day: string; _token?: string }
        Returns: Json
      }
      himmah_day_list: { Args: Record<PropertyKey, never>; Returns: Json }
      himmah_delete_result: {
        Args: { _attempt: string; _reason: string }
        Returns: Json
      }
      himmah_edit_result: {
        Args: {
          _attempt: string
          _melodies: number
          _mistakes: number
          _reason: string
          _score?: number
          _warnings: number
        }
        Returns: Json
      }
      himmah_elapsed: {
        Args: {
          _a: Omit<
            Database["public"]["Tables"]["himmah_attempts"]["Row"],
            Database["public"]["Tables"]["himmah_attempts"]["ComputedFields"]
          >
          _limit: number
          _pause_limit: number
        }
        Returns: number
      }
      himmah_eligible_students: {
        Args: { _day: string; _halaqa_ids: string[] }
        Returns: Json
      }
      himmah_in_scope: {
        Args: { _participant: string; _reviewer: string }
        Returns: boolean
      }
      himmah_issue_code: { Args: { _reviewer: string }; Returns: string }
      himmah_manage: {
        Args: { _action: string; _data?: Json; _day?: string }
        Returns: string
      }
      himmah_pause_credit: {
        Args: {
          _a: Omit<
            Database["public"]["Tables"]["himmah_attempts"]["Row"],
            Database["public"]["Tables"]["himmah_attempts"]["ComputedFields"]
          >
          _pause_limit: number
        }
        Returns: number
      }
      himmah_plan_hizbs: {
        Args: { _hizbs: Json; _previous?: number[]; _student: string }
        Returns: number[]
      }
      himmah_public_branding: {
        Args: { _day: string; _key: string }
        Returns: Json
      }
      himmah_public_display: {
        Args: { _day: string; _key: string }
        Returns: Json
      }
      himmah_register: {
        Args: {
          _invite: string
          _name: string
          _phone: string
          _token?: string
        }
        Returns: Json
      }
      himmah_reopen_hizb: {
        Args: { _day: string; _hizb: number; _participant: string }
        Returns: Json
      }
      himmah_save_plan: {
        Args: {
          _day: string
          _halaqa_ids: string[]
          _plan: Json
          _remove?: string[]
        }
        Returns: Json
      }
      himmah_score: {
        Args: { _cfg: Json; _m: number; _w: number }
        Returns: number
      }
      himmah_score_v2: {
        Args: { _cfg: Json; _l: number; _m: number; _w: number }
        Returns: number
      }
      himmah_validated_hizbs: {
        Args: { _hizbs: Json; _student: string }
        Returns: number[]
      }
      himmah_view_halaqa: { Args: { _halaqa: string }; Returns: boolean }
      is_app_member: { Args: { _uid: string }; Returns: boolean }
      is_guardian_of: { Args: { _student_id: string }; Returns: boolean }
      is_halaqa_teacher: { Args: { _halaqa_id: string }; Returns: boolean }
      is_limited_teacher: { Args: { _uid: string }; Returns: boolean }
      is_staff: { Args: { _user_id: string }; Returns: boolean }
      log_material_view: {
        Args: {
          _event_type: string
          _material_id: string
          _percent?: number
          _seconds?: number
          _student_code?: string
        }
        Returns: boolean
      }
      mark_overdue_staff_tasks: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      mem_ayah: { Args: { _raw: string }; Returns: number }
      mem_completed: { Args: { _student: string }; Returns: number[] }
      mem_hizb_starts: { Args: Record<PropertyKey, never>; Returns: number[] }
      mem_norm: { Args: { _raw: string }; Returns: string }
      mem_page: { Args: { _raw: string }; Returns: number }
      mem_page_starts: { Args: Record<PropertyKey, never>; Returns: number[] }
      mem_segment: {
        Args: { _from: string; _to: string }
        Returns: Record<string, unknown>
      }
      mem_segments: {
        Args: { _student: string }
        Returns: {
          end_ayah: number
          recorded_at: string
          source: string
          source_label: string
          start_ayah: number
        }[]
      }
      mem_surah_starts: { Args: Record<PropertyKey, never>; Returns: number[] }
      plan_range_name: { Args: { _raw: string }; Returns: string }
      plan_range_norm: { Args: { _raw: string }; Returns: string }
      plan_range_num: { Args: { _raw: string }; Returns: number }
      preview_archive: { Args: { _cutoff: string }; Returns: Json }
      preview_student_purge: { Args: { _student_id?: string }; Returns: Json }
      purge_student_records: {
        Args: { _student_id?: string; _tables?: string[] }
        Returns: Json
      }
      restore_archive: { Args: { _batch_id: string }; Returns: Json }
      run_archive: {
        Args: {
          _cutoff: string
          _label: string
          _tables?: string[]
          _year_label?: string
        }
        Returns: Json
      }
      student_himmah_history: { Args: { _student: string }; Returns: Json }
      student_memorization_data: {
        Args: { _student_ids: string[] }
        Returns: Json
      }
      student_purge_targets: {
        Args: Record<PropertyKey, never>
        Returns: {
          col: string
          label_ar: string
          tbl: string
        }[]
      }
      student_save_memorization_ranges: {
        Args: { _ranges: Json; _student: string }
        Returns: Json
      }
      submit_external_narration_review: {
        Args: {
          _reviewer_name: string
          _reviewer_phone: string
          _token: string
        }
        Returns: boolean
      }
      submit_student_practice_attempt: {
        Args: {
          _answers: Json
          _code: string
          _quiz_id: string
          _score: number
          _total: number
        }
        Returns: boolean
      }
      submit_tarbawi_survey: {
        Args: { _answers: Json; _token: string }
        Returns: boolean
      }
    }
    Enums: {
      attendance_status:
        | "present"
        | "absent"
        | "late"
        | "excused"
        | "late_excused"
      enrollment_request_status:
        | "pending"
        | "approved"
        | "rejected"
        | "waiting_list"
      instruction_status: "new" | "in_progress" | "completed"
      pre_registration_status:
        | "new"
        | "under_review"
        | "approved"
        | "rejected"
        | "waiting_list"
      request_priority: "عاجل" | "عادي" | "منخفض"
      request_status: "new" | "in_progress" | "done" | "rejected"
      request_type:
        | "إجازة"
        | "مستلزمات"
        | "صيانة"
        | "استفسار"
        | "أخرى"
        | "أمر عمل"
      staff_role:
        | "manager"
        | "secretary"
        | "supervisor"
        | "assistant_supervisor"
        | "admin_staff"
        | "teacher"
        | "assistant_teacher"
      student_status: "active" | "inactive" | "graduated" | "suspended"
      transaction_type: "income" | "expense"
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
      attendance_status: [
        "present",
        "absent",
        "late",
        "excused",
        "late_excused",
      ],
      enrollment_request_status: [
        "pending",
        "approved",
        "rejected",
        "waiting_list",
      ],
      instruction_status: ["new", "in_progress", "completed"],
      pre_registration_status: [
        "new",
        "under_review",
        "approved",
        "rejected",
        "waiting_list",
      ],
      request_priority: ["عاجل", "عادي", "منخفض"],
      request_status: ["new", "in_progress", "done", "rejected"],
      request_type: [
        "إجازة",
        "مستلزمات",
        "صيانة",
        "استفسار",
        "أخرى",
        "أمر عمل",
      ],
      staff_role: [
        "manager",
        "secretary",
        "supervisor",
        "assistant_supervisor",
        "admin_staff",
        "teacher",
        "assistant_teacher",
      ],
      student_status: ["active", "inactive", "graduated", "suspended"],
      transaction_type: ["income", "expense"],
    },
  },
} as const
