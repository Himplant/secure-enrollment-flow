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
          action: string
          admin_email: string | null
          admin_user_id: string | null
          created_at: string
          id: string
          resource_id: string | null
          resource_summary: Json | null
          resource_type: string
        }
        ComputedFields: never
        Insert: {
          action: string
          admin_email?: string | null
          admin_user_id?: string | null
          created_at?: string
          id?: string
          resource_id?: string | null
          resource_summary?: Json | null
          resource_type: string
        }
        Update: {
          action?: string
          admin_email?: string | null
          admin_user_id?: string | null
          created_at?: string
          id?: string
          resource_id?: string | null
          resource_summary?: Json | null
          resource_type?: string
        }
        Relationships: []
      }
      admin_users: {
        Row: {
          accepted_at: string | null
          created_at: string
          email: string
          id: string
          invited_at: string
          invited_by: string | null
          mfa_method: string | null
          role: Database["public"]["Enums"]["admin_role"]
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          created_at?: string
          email: string
          id?: string
          invited_at?: string
          invited_by?: string | null
          mfa_method?: string | null
          role?: Database["public"]["Enums"]["admin_role"]
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          accepted_at?: string | null
          created_at?: string
          email?: string
          id?: string
          invited_at?: string
          invited_by?: string | null
          mfa_method?: string | null
          role?: Database["public"]["Enums"]["admin_role"]
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      app_feature_flags: {
        Row: {
          created_at: string
          description: string | null
          enabled: boolean
          key: string
          scope: NonNullable<Json>
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          enabled?: boolean
          key: string
          scope?: NonNullable<Json>
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          enabled?: boolean
          key?: string
          scope?: NonNullable<Json>
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      consultation_events: {
        Row: {
          actor_email: string | null
          actor_id: string | null
          actor_type: string
          consultation_id: string
          created_at: string
          event_data: Json | null
          event_type: string
          id: string
        }
        ComputedFields: never
        Insert: {
          actor_email?: string | null
          actor_id?: string | null
          actor_type?: string
          consultation_id: string
          created_at?: string
          event_data?: Json | null
          event_type: string
          id?: string
        }
        Update: {
          actor_email?: string | null
          actor_id?: string | null
          actor_type?: string
          consultation_id?: string
          created_at?: string
          event_data?: Json | null
          event_type?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "consultation_events_consultation_id_fkey"
            columns: ["consultation_id"]
            isOneToOne: false
            referencedRelation: "consultations"
            referencedColumns: ["id"]
          },
        ]
      }
      consultation_messages: {
        Row: {
          actor_email: string | null
          actor_type: string
          attempt_count: number
          bounced_at: string | null
          channel: string
          consultation_id: string
          created_at: string
          delivered_at: string | null
          error: string | null
          failed_at: string | null
          id: string
          language: string
          message_type: string
          provider_message_id: string | null
          recipient: string
          sent_at: string | null
          status: string
          template_version: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actor_email?: string | null
          actor_type?: string
          attempt_count?: number
          bounced_at?: string | null
          channel?: string
          consultation_id: string
          created_at?: string
          delivered_at?: string | null
          error?: string | null
          failed_at?: string | null
          id?: string
          language?: string
          message_type: string
          provider_message_id?: string | null
          recipient: string
          sent_at?: string | null
          status?: string
          template_version?: string
          updated_at?: string
        }
        Update: {
          actor_email?: string | null
          actor_type?: string
          attempt_count?: number
          bounced_at?: string | null
          channel?: string
          consultation_id?: string
          created_at?: string
          delivered_at?: string | null
          error?: string | null
          failed_at?: string | null
          id?: string
          language?: string
          message_type?: string
          provider_message_id?: string | null
          recipient?: string
          sent_at?: string | null
          status?: string
          template_version?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "consultation_messages_consultation_id_fkey"
            columns: ["consultation_id"]
            isOneToOne: false
            referencedRelation: "consultations"
            referencedColumns: ["id"]
          },
        ]
      }
      consultation_patients: {
        Row: {
          country: Database["public"]["Enums"]["intl_country"]
          created_at: string
          created_by_admin_id: string | null
          email: string | null
          full_name: string
          id: string
          notes: string | null
          phone: string | null
          preferred_language: string
          updated_at: string
          zoho_record_id: string | null
        }
        ComputedFields: never
        Insert: {
          country: Database["public"]["Enums"]["intl_country"]
          created_at?: string
          created_by_admin_id?: string | null
          email?: string | null
          full_name: string
          id?: string
          notes?: string | null
          phone?: string | null
          preferred_language?: string
          updated_at?: string
          zoho_record_id?: string | null
        }
        Update: {
          country?: Database["public"]["Enums"]["intl_country"]
          created_at?: string
          created_by_admin_id?: string | null
          email?: string | null
          full_name?: string
          id?: string
          notes?: string | null
          phone?: string | null
          preferred_language?: string
          updated_at?: string
          zoho_record_id?: string | null
        }
        Relationships: []
      }
      consultation_payment_attempts: {
        Row: {
          amount_minor: number
          checkout_url: string | null
          consultation_id: string
          created_at: string
          currency: string
          failure_reason: string | null
          id: string
          provider: Database["public"]["Enums"]["payment_provider"]
          provider_order_id: string | null
          provider_payment_id: string | null
          raw_provider_payload: Json | null
          reconciled_at: string | null
          status: Database["public"]["Enums"]["intl_payment_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_minor: number
          checkout_url?: string | null
          consultation_id: string
          created_at?: string
          currency: string
          failure_reason?: string | null
          id?: string
          provider: Database["public"]["Enums"]["payment_provider"]
          provider_order_id?: string | null
          provider_payment_id?: string | null
          raw_provider_payload?: Json | null
          reconciled_at?: string | null
          status?: Database["public"]["Enums"]["intl_payment_status"]
          updated_at?: string
        }
        Update: {
          amount_minor?: number
          checkout_url?: string | null
          consultation_id?: string
          created_at?: string
          currency?: string
          failure_reason?: string | null
          id?: string
          provider?: Database["public"]["Enums"]["payment_provider"]
          provider_order_id?: string | null
          provider_payment_id?: string | null
          raw_provider_payload?: Json | null
          reconciled_at?: string | null
          status?: Database["public"]["Enums"]["intl_payment_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "consultation_payment_attempts_consultation_id_fkey"
            columns: ["consultation_id"]
            isOneToOne: false
            referencedRelation: "consultations"
            referencedColumns: ["id"]
          },
        ]
      }
      consultation_policy_snapshots: {
        Row: {
          amount_minor: number
          cancellation_policy: string | null
          consultation_id: string
          content_sha256: string
          country: Database["public"]["Enums"]["intl_country"]
          created_at: string
          currency: string
          id: string
          language: string
          no_show_policy: string | null
          policy_id: string | null
          policy_version: string
          privacy_text: string | null
          privacy_url: string | null
          provider: Database["public"]["Enums"]["payment_provider"]
          refund_exceptions: string | null
          resolution_rule: string
          surgeon_id: string
          terms_text: string
          terms_url: string | null
        }
        ComputedFields: never
        Insert: {
          amount_minor: number
          cancellation_policy?: string | null
          consultation_id: string
          content_sha256: string
          country: Database["public"]["Enums"]["intl_country"]
          created_at?: string
          currency: string
          id?: string
          language: string
          no_show_policy?: string | null
          policy_id?: string | null
          policy_version: string
          privacy_text?: string | null
          privacy_url?: string | null
          provider: Database["public"]["Enums"]["payment_provider"]
          refund_exceptions?: string | null
          resolution_rule: string
          surgeon_id: string
          terms_text: string
          terms_url?: string | null
        }
        Update: {
          amount_minor?: number
          cancellation_policy?: string | null
          consultation_id?: string
          content_sha256?: string
          country?: Database["public"]["Enums"]["intl_country"]
          created_at?: string
          currency?: string
          id?: string
          language?: string
          no_show_policy?: string | null
          policy_id?: string | null
          policy_version?: string
          privacy_text?: string | null
          privacy_url?: string | null
          provider?: Database["public"]["Enums"]["payment_provider"]
          refund_exceptions?: string | null
          resolution_rule?: string
          surgeon_id?: string
          terms_text?: string
          terms_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "consultation_policy_snapshots_consultation_id_fkey"
            columns: ["consultation_id"]
            isOneToOne: false
            referencedRelation: "consultations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consultation_policy_snapshots_policy_id_fkey"
            columns: ["policy_id"]
            isOneToOne: false
            referencedRelation: "international_policies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consultation_policy_snapshots_surgeon_id_fkey"
            columns: ["surgeon_id"]
            isOneToOne: false
            referencedRelation: "surgeons"
            referencedColumns: ["id"]
          },
        ]
      }
      consultation_tasks: {
        Row: {
          completed_at: string | null
          completed_by: string | null
          consultation_id: string
          created_at: string
          due_at: string | null
          id: string
          surgeon_id: string
          task_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          completed_by?: string | null
          consultation_id: string
          created_at?: string
          due_at?: string | null
          id?: string
          surgeon_id: string
          task_type: string
          updated_at?: string
        }
        Update: {
          completed_at?: string | null
          completed_by?: string | null
          consultation_id?: string
          created_at?: string
          due_at?: string | null
          id?: string
          surgeon_id?: string
          task_type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "consultation_tasks_consultation_id_fkey"
            columns: ["consultation_id"]
            isOneToOne: false
            referencedRelation: "consultations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consultation_tasks_surgeon_id_fkey"
            columns: ["surgeon_id"]
            isOneToOne: false
            referencedRelation: "surgeons"
            referencedColumns: ["id"]
          },
        ]
      }
      consultations: {
        Row: {
          agent_email: string | null
          agent_zoho_id: string | null
          amount_minor: number
          closed_at: string | null
          consultation_status: Database["public"]["Enums"]["intl_consultation_status"]
          consulted_at: string | null
          country: Database["public"]["Enums"]["intl_country"]
          created_at: string
          created_by_admin_user_id: string | null
          currency: string
          disputed_at: string | null
          distributor_id: string | null
          expired_at: string | null
          expires_at: string
          failed_at: string | null
          first_contact_at: string | null
          id: string
          last_reminder_at: string | null
          no_show_at: string | null
          notes: string | null
          opened_at: string | null
          outcome_notes: string | null
          paid_at: string | null
          patient_id: string
          payment_status: Database["public"]["Enums"]["intl_payment_status"]
          policy_id: string | null
          policy_snapshot_id: string | null
          preferred_language: string
          provider: Database["public"]["Enums"]["payment_provider"]
          provider_account_id: string | null
          provider_checkout_url: string | null
          provider_order_id: string | null
          provider_payment_id: string | null
          recipient_external_merchant_id: string | null
          refunded_at: string | null
          reminder_count: number
          rescheduled_count: number
          scheduled_at: string | null
          sent_at: string | null
          signature_data: string | null
          surgeon_id: string
          surgery_completed_at: string | null
          surgery_recommended_at: string | null
          surgery_scheduled_at: string | null
          surgery_status: Database["public"]["Enums"]["intl_surgery_status"]
          terms_accept_ip: string | null
          terms_accept_user_agent: string | null
          terms_accepted_at: string | null
          terms_sha256: string | null
          terms_version: string | null
          token_hash: string
          token_last4: string
          updated_at: string
          zoho_module: string | null
          zoho_record_id: string | null
        }
        ComputedFields: never
        Insert: {
          agent_email?: string | null
          agent_zoho_id?: string | null
          amount_minor: number
          closed_at?: string | null
          consultation_status?: Database["public"]["Enums"]["intl_consultation_status"]
          consulted_at?: string | null
          country: Database["public"]["Enums"]["intl_country"]
          created_at?: string
          created_by_admin_user_id?: string | null
          currency: string
          disputed_at?: string | null
          distributor_id?: string | null
          expired_at?: string | null
          expires_at: string
          failed_at?: string | null
          first_contact_at?: string | null
          id?: string
          last_reminder_at?: string | null
          no_show_at?: string | null
          notes?: string | null
          opened_at?: string | null
          outcome_notes?: string | null
          paid_at?: string | null
          patient_id: string
          payment_status?: Database["public"]["Enums"]["intl_payment_status"]
          policy_id?: string | null
          policy_snapshot_id?: string | null
          preferred_language?: string
          provider: Database["public"]["Enums"]["payment_provider"]
          provider_account_id?: string | null
          provider_checkout_url?: string | null
          provider_order_id?: string | null
          provider_payment_id?: string | null
          recipient_external_merchant_id?: string | null
          refunded_at?: string | null
          reminder_count?: number
          rescheduled_count?: number
          scheduled_at?: string | null
          sent_at?: string | null
          signature_data?: string | null
          surgeon_id: string
          surgery_completed_at?: string | null
          surgery_recommended_at?: string | null
          surgery_scheduled_at?: string | null
          surgery_status?: Database["public"]["Enums"]["intl_surgery_status"]
          terms_accept_ip?: string | null
          terms_accept_user_agent?: string | null
          terms_accepted_at?: string | null
          terms_sha256?: string | null
          terms_version?: string | null
          token_hash: string
          token_last4: string
          updated_at?: string
          zoho_module?: string | null
          zoho_record_id?: string | null
        }
        Update: {
          agent_email?: string | null
          agent_zoho_id?: string | null
          amount_minor?: number
          closed_at?: string | null
          consultation_status?: Database["public"]["Enums"]["intl_consultation_status"]
          consulted_at?: string | null
          country?: Database["public"]["Enums"]["intl_country"]
          created_at?: string
          created_by_admin_user_id?: string | null
          currency?: string
          disputed_at?: string | null
          distributor_id?: string | null
          expired_at?: string | null
          expires_at?: string
          failed_at?: string | null
          first_contact_at?: string | null
          id?: string
          last_reminder_at?: string | null
          no_show_at?: string | null
          notes?: string | null
          opened_at?: string | null
          outcome_notes?: string | null
          paid_at?: string | null
          patient_id?: string
          payment_status?: Database["public"]["Enums"]["intl_payment_status"]
          policy_id?: string | null
          policy_snapshot_id?: string | null
          preferred_language?: string
          provider?: Database["public"]["Enums"]["payment_provider"]
          provider_account_id?: string | null
          provider_checkout_url?: string | null
          provider_order_id?: string | null
          provider_payment_id?: string | null
          recipient_external_merchant_id?: string | null
          refunded_at?: string | null
          reminder_count?: number
          rescheduled_count?: number
          scheduled_at?: string | null
          sent_at?: string | null
          signature_data?: string | null
          surgeon_id?: string
          surgery_completed_at?: string | null
          surgery_recommended_at?: string | null
          surgery_scheduled_at?: string | null
          surgery_status?: Database["public"]["Enums"]["intl_surgery_status"]
          terms_accept_ip?: string | null
          terms_accept_user_agent?: string | null
          terms_accepted_at?: string | null
          terms_sha256?: string | null
          terms_version?: string | null
          token_hash?: string
          token_last4?: string
          updated_at?: string
          zoho_module?: string | null
          zoho_record_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "consultations_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "distributors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consultations_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "consultation_patients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consultations_policy_id_fkey"
            columns: ["policy_id"]
            isOneToOne: false
            referencedRelation: "international_policies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consultations_policy_snapshot_id_fkey"
            columns: ["policy_snapshot_id"]
            isOneToOne: false
            referencedRelation: "consultation_policy_snapshots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consultations_provider_account_id_fkey"
            columns: ["provider_account_id"]
            isOneToOne: false
            referencedRelation: "provider_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consultations_surgeon_id_fkey"
            columns: ["surgeon_id"]
            isOneToOne: false
            referencedRelation: "surgeons"
            referencedColumns: ["id"]
          },
        ]
      }
      distributor_surgeons: {
        Row: {
          created_at: string
          distributor_id: string
          id: string
          is_override: boolean
          surgeon_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          distributor_id: string
          id?: string
          is_override?: boolean
          surgeon_id: string
        }
        Update: {
          created_at?: string
          distributor_id?: string
          id?: string
          is_override?: boolean
          surgeon_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "distributor_surgeons_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "distributors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "distributor_surgeons_surgeon_id_fkey"
            columns: ["surgeon_id"]
            isOneToOne: false
            referencedRelation: "surgeons"
            referencedColumns: ["id"]
          },
        ]
      }
      distributors: {
        Row: {
          countries: string[]
          created_at: string
          id: string
          is_active: boolean
          legal_name: string | null
          name: string
          primary_contact_email: string | null
          primary_contact_phone: string | null
          updated_at: string
          zoho_id: string | null
        }
        ComputedFields: never
        Insert: {
          countries?: string[]
          created_at?: string
          id?: string
          is_active?: boolean
          legal_name?: string | null
          name: string
          primary_contact_email?: string | null
          primary_contact_phone?: string | null
          updated_at?: string
          zoho_id?: string | null
        }
        Update: {
          countries?: string[]
          created_at?: string
          id?: string
          is_active?: boolean
          legal_name?: string | null
          name?: string
          primary_contact_email?: string | null
          primary_contact_phone?: string | null
          updated_at?: string
          zoho_id?: string | null
        }
        Relationships: []
      }
      enrollment_events: {
        Row: {
          created_at: string | null
          enrollment_id: string
          event_data: Json | null
          event_type: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          enrollment_id: string
          event_data?: Json | null
          event_type: string
          id?: string
        }
        Update: {
          created_at?: string | null
          enrollment_id?: string
          event_data?: Json | null
          event_type?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "enrollment_events_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "enrollments"
            referencedColumns: ["id"]
          },
        ]
      }
      enrollments: {
        Row: {
          amount_cents: number
          consent_pdf_path: string | null
          created_at: string | null
          currency: string | null
          expired_at: string | null
          expires_at: string
          failed_at: string | null
          id: string
          opened_at: string | null
          owner_email: string | null
          owner_name: string | null
          owner_zoho_id: string | null
          paid_at: string | null
          patient_email: string | null
          patient_id: string | null
          patient_name: string | null
          patient_phone: string | null
          payment_method_type:
            | Database["public"]["Enums"]["payment_method_type"]
            | null
          policy_id: string | null
          privacy_url: string
          processing_at: string | null
          refunded_at: string | null
          signature_data: string | null
          status: Database["public"]["Enums"]["enrollment_status"]
          stripe_customer_id: string | null
          stripe_payment_intent_id: string | null
          stripe_session_id: string | null
          terms_accept_ip: string | null
          terms_accept_user_agent: string | null
          terms_accepted_at: string | null
          terms_sha256: string
          terms_url: string
          terms_version: string
          token_hash: string
          token_last4: string
          updated_at: string | null
          zoho_module: string
          zoho_record_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          consent_pdf_path?: string | null
          created_at?: string | null
          currency?: string | null
          expired_at?: string | null
          expires_at: string
          failed_at?: string | null
          id?: string
          opened_at?: string | null
          owner_email?: string | null
          owner_name?: string | null
          owner_zoho_id?: string | null
          paid_at?: string | null
          patient_email?: string | null
          patient_id?: string | null
          patient_name?: string | null
          patient_phone?: string | null
          payment_method_type?:
            | Database["public"]["Enums"]["payment_method_type"]
            | null
          policy_id?: string | null
          privacy_url: string
          processing_at?: string | null
          refunded_at?: string | null
          signature_data?: string | null
          status?: Database["public"]["Enums"]["enrollment_status"]
          stripe_customer_id?: string | null
          stripe_payment_intent_id?: string | null
          stripe_session_id?: string | null
          terms_accept_ip?: string | null
          terms_accept_user_agent?: string | null
          terms_accepted_at?: string | null
          terms_sha256: string
          terms_url: string
          terms_version: string
          token_hash: string
          token_last4: string
          updated_at?: string | null
          zoho_module: string
          zoho_record_id: string
        }
        Update: {
          amount_cents?: number
          consent_pdf_path?: string | null
          created_at?: string | null
          currency?: string | null
          expired_at?: string | null
          expires_at?: string
          failed_at?: string | null
          id?: string
          opened_at?: string | null
          owner_email?: string | null
          owner_name?: string | null
          owner_zoho_id?: string | null
          paid_at?: string | null
          patient_email?: string | null
          patient_id?: string | null
          patient_name?: string | null
          patient_phone?: string | null
          payment_method_type?:
            | Database["public"]["Enums"]["payment_method_type"]
            | null
          policy_id?: string | null
          privacy_url?: string
          processing_at?: string | null
          refunded_at?: string | null
          signature_data?: string | null
          status?: Database["public"]["Enums"]["enrollment_status"]
          stripe_customer_id?: string | null
          stripe_payment_intent_id?: string | null
          stripe_session_id?: string | null
          terms_accept_ip?: string | null
          terms_accept_user_agent?: string | null
          terms_accepted_at?: string | null
          terms_sha256?: string
          terms_url?: string
          terms_version?: string
          token_hash?: string
          token_last4?: string
          updated_at?: string | null
          zoho_module?: string
          zoho_record_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "enrollments_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrollments_policy_id_fkey"
            columns: ["policy_id"]
            isOneToOne: false
            referencedRelation: "policies"
            referencedColumns: ["id"]
          },
        ]
      }
      integration_audit_logs: {
        Row: {
          actor_id: string | null
          attempt: number
          created_at: string
          direction: string
          entity_id: string | null
          entity_type: string | null
          error: string | null
          id: string
          integration: string
          request_summary: Json | null
          response_status: number | null
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          attempt?: number
          created_at?: string
          direction: string
          entity_id?: string | null
          entity_type?: string | null
          error?: string | null
          id?: string
          integration: string
          request_summary?: Json | null
          response_status?: number | null
        }
        Update: {
          actor_id?: string | null
          attempt?: number
          created_at?: string
          direction?: string
          entity_id?: string | null
          entity_type?: string | null
          error?: string | null
          id?: string
          integration?: string
          request_summary?: Json | null
          response_status?: number | null
        }
        Relationships: []
      }
      international_country_settings: {
        Row: {
          allow_patient_provider_choice: boolean
          allowed_providers: Database["public"]["Enums"]["payment_provider"][]
          country: Database["public"]["Enums"]["intl_country"]
          created_at: string
          default_currency: string
          default_language: string
          is_enabled: boolean
          link_expiry_hours: number
          max_fee_minor: number | null
          max_reminders: number
          min_fee_minor: number
          reminder_hours_after_create: number
          reminder_hours_before_expiry: number
          reminders_enabled: boolean
          sla_first_contact_hours: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          allow_patient_provider_choice?: boolean
          allowed_providers?: Database["public"]["Enums"]["payment_provider"][]
          country: Database["public"]["Enums"]["intl_country"]
          created_at?: string
          default_currency: string
          default_language?: string
          is_enabled?: boolean
          link_expiry_hours?: number
          max_fee_minor?: number | null
          max_reminders?: number
          min_fee_minor?: number
          reminder_hours_after_create?: number
          reminder_hours_before_expiry?: number
          reminders_enabled?: boolean
          sla_first_contact_hours?: number
          updated_at?: string
        }
        Update: {
          allow_patient_provider_choice?: boolean
          allowed_providers?: Database["public"]["Enums"]["payment_provider"][]
          country?: Database["public"]["Enums"]["intl_country"]
          created_at?: string
          default_currency?: string
          default_language?: string
          is_enabled?: boolean
          link_expiry_hours?: number
          max_fee_minor?: number | null
          max_reminders?: number
          min_fee_minor?: number
          reminder_hours_after_create?: number
          reminder_hours_before_expiry?: number
          reminders_enabled?: boolean
          sla_first_contact_hours?: number
          updated_at?: string
        }
        Relationships: []
      }
      international_policies: {
        Row: {
          cancellation_policy: string | null
          content_sha256: string
          country: Database["public"]["Enums"]["intl_country"]
          created_at: string
          effective_at: string
          id: string
          is_active: boolean
          is_country_default: boolean
          language: string
          no_show_policy: string | null
          privacy_url: string | null
          provider: Database["public"]["Enums"]["payment_provider"] | null
          published_at: string | null
          refund_exceptions: string | null
          retired_at: string | null
          surgeon_id: string | null
          terms_text: string
          terms_url: string | null
          updated_at: string
          version: string
        }
        ComputedFields: never
        Insert: {
          cancellation_policy?: string | null
          content_sha256: string
          country: Database["public"]["Enums"]["intl_country"]
          created_at?: string
          effective_at?: string
          id?: string
          is_active?: boolean
          is_country_default?: boolean
          language?: string
          no_show_policy?: string | null
          privacy_url?: string | null
          provider?: Database["public"]["Enums"]["payment_provider"] | null
          published_at?: string | null
          refund_exceptions?: string | null
          retired_at?: string | null
          surgeon_id?: string | null
          terms_text: string
          terms_url?: string | null
          updated_at?: string
          version: string
        }
        Update: {
          cancellation_policy?: string | null
          content_sha256?: string
          country?: Database["public"]["Enums"]["intl_country"]
          created_at?: string
          effective_at?: string
          id?: string
          is_active?: boolean
          is_country_default?: boolean
          language?: string
          no_show_policy?: string | null
          privacy_url?: string | null
          provider?: Database["public"]["Enums"]["payment_provider"] | null
          published_at?: string | null
          refund_exceptions?: string | null
          retired_at?: string | null
          surgeon_id?: string | null
          terms_text?: string
          terms_url?: string | null
          updated_at?: string
          version?: string
        }
        Relationships: [
          {
            foreignKeyName: "international_policies_surgeon_id_fkey"
            columns: ["surgeon_id"]
            isOneToOne: false
            referencedRelation: "surgeons"
            referencedColumns: ["id"]
          },
        ]
      }
      intl_qa_fixture_records: {
        Row: {
          created_at: string
          fixture_set_id: string
          id: string
          record_id: string
          table_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          fixture_set_id: string
          id?: string
          record_id: string
          table_name: string
        }
        Update: {
          created_at?: string
          fixture_set_id?: string
          id?: string
          record_id?: string
          table_name?: string
        }
        Relationships: []
      }
      intl_zoho_outbox: {
        Row: {
          attempts: number
          consultation_id: string | null
          created_at: string
          id: string
          last_error: string | null
          next_attempt_at: string
          operation: string
          payload: NonNullable<Json>
          status: Database["public"]["Enums"]["intl_outbox_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          consultation_id?: string | null
          created_at?: string
          id?: string
          last_error?: string | null
          next_attempt_at?: string
          operation: string
          payload: NonNullable<Json>
          status?: Database["public"]["Enums"]["intl_outbox_status"]
          updated_at?: string
        }
        Update: {
          attempts?: number
          consultation_id?: string | null
          created_at?: string
          id?: string
          last_error?: string | null
          next_attempt_at?: string
          operation?: string
          payload?: NonNullable<Json>
          status?: Database["public"]["Enums"]["intl_outbox_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "intl_zoho_outbox_consultation_id_fkey"
            columns: ["consultation_id"]
            isOneToOne: false
            referencedRelation: "consultations"
            referencedColumns: ["id"]
          },
        ]
      }
      mfa_email_codes: {
        Row: {
          code: string
          created_at: string
          expires_at: string
          id: string
          used_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          expires_at: string
          id?: string
          used_at?: string | null
          user_id: string
        }
        Update: {
          code?: string
          created_at?: string
          expires_at?: string
          id?: string
          used_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      patients: {
        Row: {
          created_at: string
          email: string | null
          id: string
          name: string
          notes: string | null
          phone: string | null
          surgeon_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          name: string
          notes?: string | null
          phone?: string | null
          surgeon_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          notes?: string | null
          phone?: string | null
          surgeon_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "patients_surgeon_id_fkey"
            columns: ["surgeon_id"]
            isOneToOne: false
            referencedRelation: "surgeons"
            referencedColumns: ["id"]
          },
        ]
      }
      policies: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          is_default: boolean
          name: string
          privacy_text: string | null
          privacy_url: string
          terms_content_sha256: string
          terms_text: string | null
          terms_url: string
          updated_at: string
          version: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          is_default?: boolean
          name: string
          privacy_text?: string | null
          privacy_url: string
          terms_content_sha256: string
          terms_text?: string | null
          terms_url: string
          updated_at?: string
          version: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          is_default?: boolean
          name?: string
          privacy_text?: string | null
          privacy_url?: string
          terms_content_sha256?: string
          terms_text?: string | null
          terms_url?: string
          updated_at?: string
          version?: string
        }
        Relationships: []
      }
      portal_memberships: {
        Row: {
          created_at: string
          distributor_id: string | null
          granted_at: string
          granted_by: string | null
          id: string
          is_active: boolean
          org_type: Database["public"]["Enums"]["portal_org_type"]
          portal_user_id: string
          revoked_at: string | null
          role: Database["public"]["Enums"]["portal_role"]
          surgeon_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          distributor_id?: string | null
          granted_at?: string
          granted_by?: string | null
          id?: string
          is_active?: boolean
          org_type: Database["public"]["Enums"]["portal_org_type"]
          portal_user_id: string
          revoked_at?: string | null
          role: Database["public"]["Enums"]["portal_role"]
          surgeon_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          distributor_id?: string | null
          granted_at?: string
          granted_by?: string | null
          id?: string
          is_active?: boolean
          org_type?: Database["public"]["Enums"]["portal_org_type"]
          portal_user_id?: string
          revoked_at?: string | null
          role?: Database["public"]["Enums"]["portal_role"]
          surgeon_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_memberships_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "distributors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_memberships_portal_user_id_fkey"
            columns: ["portal_user_id"]
            isOneToOne: false
            referencedRelation: "portal_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_memberships_surgeon_id_fkey"
            columns: ["surgeon_id"]
            isOneToOne: false
            referencedRelation: "surgeons"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_users: {
        Row: {
          accepted_at: string | null
          created_at: string
          email: string
          full_name: string | null
          id: string
          invited_at: string
          invited_by: string | null
          is_active: boolean
          last_login_at: string | null
          mfa_required: boolean
          phone: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          created_at?: string
          email: string
          full_name?: string | null
          id?: string
          invited_at?: string
          invited_by?: string | null
          is_active?: boolean
          last_login_at?: string | null
          mfa_required?: boolean
          phone?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          accepted_at?: string | null
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
          invited_at?: string
          invited_by?: string | null
          is_active?: boolean
          last_login_at?: string | null
          mfa_required?: boolean
          phone?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      processed_provider_events: {
        Row: {
          attempts: number
          consultation_id: string | null
          error: string | null
          external_event_id: string
          last_error: string | null
          next_attempt_at: string | null
          processing_status: string
          provider: Database["public"]["Enums"]["payment_provider"]
          raw_payload: Json | null
          received_at: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          consultation_id?: string | null
          error?: string | null
          external_event_id: string
          last_error?: string | null
          next_attempt_at?: string | null
          processing_status?: string
          provider: Database["public"]["Enums"]["payment_provider"]
          raw_payload?: Json | null
          received_at?: string
          updated_at?: string
        }
        Update: {
          attempts?: number
          consultation_id?: string | null
          error?: string | null
          external_event_id?: string
          last_error?: string | null
          next_attempt_at?: string | null
          processing_status?: string
          provider?: Database["public"]["Enums"]["payment_provider"]
          raw_payload?: Json | null
          received_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      processed_stripe_events: {
        Row: {
          processed_at: string | null
          stripe_event_id: string
        }
        ComputedFields: never
        Insert: {
          processed_at?: string | null
          stripe_event_id: string
        }
        Update: {
          processed_at?: string | null
          stripe_event_id?: string
        }
        Relationships: []
      }
      provider_accounts: {
        Row: {
          capabilities: NonNullable<Json>
          connected_at: string | null
          connected_by: string | null
          connection_error: string | null
          connection_method: Database["public"]["Enums"]["provider_connection_method"]
          country: Database["public"]["Enums"]["intl_country"]
          created_at: string
          credential_masks: NonNullable<Json>
          currency: string
          disconnected_at: string | null
          environment: string
          external_merchant_id: string | null
          id: string
          is_active: boolean
          last_tested_at: string | null
          last_verified_at: string | null
          live_mode: boolean
          onboarding_status: string | null
          onboarding_url: string | null
          platform_config_id: string | null
          provider: Database["public"]["Enums"]["payment_provider"]
          scopes: string | null
          status: Database["public"]["Enums"]["provider_account_status"]
          surgeon_id: string
          token_expires_at: string | null
          updated_at: string
          webhook_status: string | null
        }
        ComputedFields: never
        Insert: {
          capabilities?: NonNullable<Json>
          connected_at?: string | null
          connected_by?: string | null
          connection_error?: string | null
          connection_method?: Database["public"]["Enums"]["provider_connection_method"]
          country: Database["public"]["Enums"]["intl_country"]
          created_at?: string
          credential_masks?: NonNullable<Json>
          currency: string
          disconnected_at?: string | null
          environment?: string
          external_merchant_id?: string | null
          id?: string
          is_active?: boolean
          last_tested_at?: string | null
          last_verified_at?: string | null
          live_mode?: boolean
          onboarding_status?: string | null
          onboarding_url?: string | null
          platform_config_id?: string | null
          provider: Database["public"]["Enums"]["payment_provider"]
          scopes?: string | null
          status?: Database["public"]["Enums"]["provider_account_status"]
          surgeon_id: string
          token_expires_at?: string | null
          updated_at?: string
          webhook_status?: string | null
        }
        Update: {
          capabilities?: NonNullable<Json>
          connected_at?: string | null
          connected_by?: string | null
          connection_error?: string | null
          connection_method?: Database["public"]["Enums"]["provider_connection_method"]
          country?: Database["public"]["Enums"]["intl_country"]
          created_at?: string
          credential_masks?: NonNullable<Json>
          currency?: string
          disconnected_at?: string | null
          environment?: string
          external_merchant_id?: string | null
          id?: string
          is_active?: boolean
          last_tested_at?: string | null
          last_verified_at?: string | null
          live_mode?: boolean
          onboarding_status?: string | null
          onboarding_url?: string | null
          platform_config_id?: string | null
          provider?: Database["public"]["Enums"]["payment_provider"]
          scopes?: string | null
          status?: Database["public"]["Enums"]["provider_account_status"]
          surgeon_id?: string
          token_expires_at?: string | null
          updated_at?: string
          webhook_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "provider_accounts_platform_config_id_fkey"
            columns: ["platform_config_id"]
            isOneToOne: false
            referencedRelation: "provider_platform_configs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_accounts_surgeon_id_fkey"
            columns: ["surgeon_id"]
            isOneToOne: false
            referencedRelation: "surgeons"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_platform_configs: {
        Row: {
          callback_url: string | null
          capabilities: NonNullable<Json>
          country: Database["public"]["Enums"]["intl_country"] | null
          created_at: string
          created_by: string | null
          credential_masks: NonNullable<Json>
          environment: string
          id: string
          is_complete: boolean
          last_test_error: string | null
          last_verified_at: string | null
          missing_fields: string[]
          provider: Database["public"]["Enums"]["payment_provider"]
          return_url: string | null
          status: string
          updated_at: string
          updated_by: string | null
          webhook_url: string | null
        }
        ComputedFields: never
        Insert: {
          callback_url?: string | null
          capabilities?: NonNullable<Json>
          country?: Database["public"]["Enums"]["intl_country"] | null
          created_at?: string
          created_by?: string | null
          credential_masks?: NonNullable<Json>
          environment?: string
          id?: string
          is_complete?: boolean
          last_test_error?: string | null
          last_verified_at?: string | null
          missing_fields?: string[]
          provider: Database["public"]["Enums"]["payment_provider"]
          return_url?: string | null
          status?: string
          updated_at?: string
          updated_by?: string | null
          webhook_url?: string | null
        }
        Update: {
          callback_url?: string | null
          capabilities?: NonNullable<Json>
          country?: Database["public"]["Enums"]["intl_country"] | null
          created_at?: string
          created_by?: string | null
          credential_masks?: NonNullable<Json>
          environment?: string
          id?: string
          is_complete?: boolean
          last_test_error?: string | null
          last_verified_at?: string | null
          missing_fields?: string[]
          provider?: Database["public"]["Enums"]["payment_provider"]
          return_url?: string | null
          status?: string
          updated_at?: string
          updated_by?: string | null
          webhook_url?: string | null
        }
        Relationships: []
      }
      surgeon_credits: {
        Row: {
          consultant_email: string | null
          created_at: string
          credit_500_expires: string | null
          credit_750_expires: string | null
          credit_amount: number
          credit_status: Database["public"]["Enums"]["credit_status"]
          enrollment_date: string | null
          enrollment_id: string | null
          id: string
          issued_amount: number
          issued_at: string | null
          issued_by: string | null
          notes: string | null
          patient_email: string | null
          patient_name: string
          source: Database["public"]["Enums"]["credit_source"]
          stage: string | null
          surgeon_id: string | null
          surgeon_name: string
          surgery_date: string | null
          updated_at: string
          zoho_deal_id: string | null
        }
        ComputedFields: never
        Insert: {
          consultant_email?: string | null
          created_at?: string
          credit_500_expires?: string | null
          credit_750_expires?: string | null
          credit_amount?: number
          credit_status?: Database["public"]["Enums"]["credit_status"]
          enrollment_date?: string | null
          enrollment_id?: string | null
          id?: string
          issued_amount?: number
          issued_at?: string | null
          issued_by?: string | null
          notes?: string | null
          patient_email?: string | null
          patient_name: string
          source?: Database["public"]["Enums"]["credit_source"]
          stage?: string | null
          surgeon_id?: string | null
          surgeon_name: string
          surgery_date?: string | null
          updated_at?: string
          zoho_deal_id?: string | null
        }
        Update: {
          consultant_email?: string | null
          created_at?: string
          credit_500_expires?: string | null
          credit_750_expires?: string | null
          credit_amount?: number
          credit_status?: Database["public"]["Enums"]["credit_status"]
          enrollment_date?: string | null
          enrollment_id?: string | null
          id?: string
          issued_amount?: number
          issued_at?: string | null
          issued_by?: string | null
          notes?: string | null
          patient_email?: string | null
          patient_name?: string
          source?: Database["public"]["Enums"]["credit_source"]
          stage?: string | null
          surgeon_id?: string | null
          surgeon_name?: string
          surgery_date?: string | null
          updated_at?: string
          zoho_deal_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "surgeon_credits_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "enrollments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "surgeon_credits_surgeon_id_fkey"
            columns: ["surgeon_id"]
            isOneToOne: false
            referencedRelation: "surgeons"
            referencedColumns: ["id"]
          },
        ]
      }
      surgeons: {
        Row: {
          active_provider:
            | Database["public"]["Enums"]["payment_provider"]
            | null
          city: string | null
          consultation_fee_minor: number
          country: string | null
          created_at: string
          currency: string | null
          email: string | null
          id: string
          is_active: boolean
          is_international: boolean
          name: string
          phone: string | null
          specialty: string | null
          timezone: string | null
          updated_at: string
          zoho_id: string
        }
        ComputedFields: never
        Insert: {
          active_provider?:
            | Database["public"]["Enums"]["payment_provider"]
            | null
          city?: string | null
          consultation_fee_minor?: number
          country?: string | null
          created_at?: string
          currency?: string | null
          email?: string | null
          id?: string
          is_active?: boolean
          is_international?: boolean
          name: string
          phone?: string | null
          specialty?: string | null
          timezone?: string | null
          updated_at?: string
          zoho_id: string
        }
        Update: {
          active_provider?:
            | Database["public"]["Enums"]["payment_provider"]
            | null
          city?: string | null
          consultation_fee_minor?: number
          country?: string | null
          created_at?: string
          currency?: string | null
          email?: string | null
          id?: string
          is_active?: boolean
          is_international?: boolean
          name?: string
          phone?: string | null
          specialty?: string | null
          timezone?: string | null
          updated_at?: string
          zoho_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      consume_provider_oauth_state: {
        Args: { _state: string }
        Returns: {
          code_verifier: string
          created_by: string
          created_by_email: string
          environment: string
          platform_config_id: string
          provider: Database["public"]["Enums"]["payment_provider"]
          redirect_after: string
          surgeon_id: string
        }[]
      }
      create_provider_oauth_state: {
        Args: {
          _code_verifier: string
          _created_by: string
          _created_by_email: string
          _environment: string
          _platform_config_id: string
          _provider: Database["public"]["Enums"]["payment_provider"]
          _redirect_after: string
          _state: string
          _surgeon_id: string
          _ttl_seconds?: number
        }
        Returns: undefined
      }
      hbi_securepay_export_v1: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      read_consultation_link_secret: {
        Args: { _consultation_id: string }
        Returns: {
          ciphertext: string
          iv: string
          token_last4: string
        }[]
      }
      read_provider_account_credentials: {
        Args: { _account_id: string }
        Returns: {
          encrypted_blob: string
          encryption_version: number
          environment: string
          expires_at: string
          iv: string
          scope: string
        }[]
      }
      read_provider_platform_credentials: {
        Args: { _config_id: string }
        Returns: {
          encrypted_blob: string
          encryption_version: number
          iv: string
        }[]
      }
      store_consultation_link_secret: {
        Args: {
          _ciphertext: string
          _consultation_id: string
          _iv: string
          _last4: string
        }
        Returns: undefined
      }
      store_provider_account_credentials: {
        Args: {
          _account_id: string
          _blob: string
          _environment: string
          _expires_at: string
          _iv: string
          _scope: string
          _version?: number
        }
        Returns: undefined
      }
      store_provider_platform_credentials: {
        Args: {
          _blob: string
          _config_id: string
          _iv: string
          _version?: number
        }
        Returns: undefined
      }
    }
    Enums: {
      admin_role: "admin" | "viewer" | "super_admin"
      credit_source: "zoho" | "import"
      credit_status: "pending" | "earned" | "forfeited" | "disputed" | "issued"
      enrollment_status:
        | "created"
        | "sent"
        | "opened"
        | "processing"
        | "paid"
        | "failed"
        | "expired"
        | "canceled"
        | "refunded"
      intl_consultation_status:
        | "draft"
        | "awaiting_payment"
        | "awaiting_clinic_contact"
        | "patient_contacted"
        | "scheduled"
        | "rescheduled"
        | "completed"
        | "no_show"
        | "patient_canceled"
        | "clinic_canceled"
        | "closed_lost"
      intl_country: "MX" | "CO" | "CL"
      intl_outbox_status: "pending" | "sent" | "failed" | "dead"
      intl_payment_status:
        | "draft"
        | "link_created"
        | "link_sent"
        | "link_opened"
        | "processing"
        | "approved"
        | "failed"
        | "expired"
        | "canceled"
        | "refunded"
        | "disputed"
      intl_surgery_status:
        | "none"
        | "recommended"
        | "scheduled"
        | "completed"
        | "declined"
      payment_method_type: "card" | "ach"
      payment_provider: "mercado_pago" | "paypal" | "test" | "stripe_connect"
      portal_org_type: "surgeon" | "distributor"
      portal_role:
        | "surgeon_admin"
        | "surgeon_staff"
        | "surgeon_analyst"
        | "distributor_admin"
        | "distributor_staff"
        | "distributor_analyst"
      provider_account_status:
        | "pending"
        | "onboarding"
        | "connected"
        | "expired"
        | "revoked"
        | "disabled"
      provider_connection_method:
        | "oauth"
        | "partner_onboarding"
        | "admin_managed"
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
      admin_role: ["admin", "viewer", "super_admin"],
      credit_source: ["zoho", "import"],
      credit_status: ["pending", "earned", "forfeited", "disputed", "issued"],
      enrollment_status: [
        "created",
        "sent",
        "opened",
        "processing",
        "paid",
        "failed",
        "expired",
        "canceled",
        "refunded",
      ],
      intl_consultation_status: [
        "draft",
        "awaiting_payment",
        "awaiting_clinic_contact",
        "patient_contacted",
        "scheduled",
        "rescheduled",
        "completed",
        "no_show",
        "patient_canceled",
        "clinic_canceled",
        "closed_lost",
      ],
      intl_country: ["MX", "CO", "CL"],
      intl_outbox_status: ["pending", "sent", "failed", "dead"],
      intl_payment_status: [
        "draft",
        "link_created",
        "link_sent",
        "link_opened",
        "processing",
        "approved",
        "failed",
        "expired",
        "canceled",
        "refunded",
        "disputed",
      ],
      intl_surgery_status: [
        "none",
        "recommended",
        "scheduled",
        "completed",
        "declined",
      ],
      payment_method_type: ["card", "ach"],
      payment_provider: ["mercado_pago", "paypal", "test", "stripe_connect"],
      portal_org_type: ["surgeon", "distributor"],
      portal_role: [
        "surgeon_admin",
        "surgeon_staff",
        "surgeon_analyst",
        "distributor_admin",
        "distributor_staff",
        "distributor_analyst",
      ],
      provider_account_status: [
        "pending",
        "onboarding",
        "connected",
        "expired",
        "revoked",
        "disabled",
      ],
      provider_connection_method: [
        "oauth",
        "partner_onboarding",
        "admin_managed",
      ],
    },
  },
} as const
