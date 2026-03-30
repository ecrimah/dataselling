export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      roles: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          created_at?: string;
        };
      };
      permissions: {
        Row: {
          id: string;
          key: string;
          description: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          key: string;
          description?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          key?: string;
          description?: string | null;
          created_at?: string;
        };
      };
      role_permissions: {
        Row: {
          role_id: string;
          permission_id: string;
        };
        Insert: {
          role_id: string;
          permission_id: string;
        };
        Update: {
          role_id?: string;
          permission_id?: string;
        };
      };
      profiles: {
        Row: {
          user_id: string;
          full_name: string | null;
          phone: string | null;
          email: string | null;
          role_id: string | null;
          is_active: boolean;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          full_name?: string | null;
          phone?: string | null;
          email?: string | null;
          role_id?: string | null;
          is_active?: boolean;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          user_id?: string;
          full_name?: string | null;
          phone?: string | null;
          email?: string | null;
          role_id?: string | null;
          is_active?: boolean;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      networks: {
        Row: {
          id: string;
          name: string;
          code: string;
          is_active: boolean;
          logo_url: string | null;
          sort_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          code: string;
          is_active?: boolean;
          logo_url?: string | null;
          sort_order?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          code?: string;
          is_active?: boolean;
          logo_url?: string | null;
          sort_order?: number;
          created_at?: string;
        };
      };
      bundles: {
        Row: {
          id: string;
          network_id: string;
          name: string;
          size_mb: number;
          size_label: string;
          price: number;
          cost: number;
          validity: string;
          is_active: boolean;
          sort_order: number;
          tags: string[];
          popular: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          network_id: string;
          name: string;
          size_mb: number;
          size_label: string;
          price: number;
          cost: number;
          validity?: string;
          is_active?: boolean;
          sort_order?: number;
          tags?: string[];
          popular?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          network_id?: string;
          name?: string;
          size_mb?: number;
          size_label?: string;
          price?: number;
          cost?: number;
          validity?: string;
          is_active?: boolean;
          sort_order?: number;
          tags?: string[];
          popular?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      transactions: {
        Row: {
          id: string;
          tx_ref: string;
          user_id: string | null;
          phone: string;
          network_id: string;
          product_type: "DATA" | "AIRTIME";
          bundle_id: string | null;
          amount: number;
          cost: number;
          margin: number;
          status: "INITIATED" | "PAID" | "PROCESSING" | "DELIVERED" | "FAILED" | "REVERSED";
          provider: "MOOLRE" | "PAYSTACK" | "FLUTTERWAVE" | "WALLET";
          provider_reference: string | null;
          delivery_reference: string | null;
          delivery_response: Json | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          tx_ref: string;
          user_id?: string | null;
          phone: string;
          network_id: string;
          product_type: "DATA" | "AIRTIME";
          bundle_id?: string | null;
          amount: number;
          cost?: number;
          margin?: number;
          status?: "INITIATED" | "PAID" | "PROCESSING" | "DELIVERED" | "FAILED" | "REVERSED";
          provider: "MOOLRE" | "PAYSTACK" | "FLUTTERWAVE" | "WALLET";
          provider_reference?: string | null;
          delivery_reference?: string | null;
          delivery_response?: Json | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          tx_ref?: string;
          user_id?: string | null;
          phone?: string;
          network_id?: string;
          product_type?: "DATA" | "AIRTIME";
          bundle_id?: string | null;
          amount?: number;
          cost?: number;
          margin?: number;
          status?: "INITIATED" | "PAID" | "PROCESSING" | "DELIVERED" | "FAILED" | "REVERSED";
          provider?: "MOOLRE" | "PAYSTACK" | "FLUTTERWAVE" | "WALLET";
          provider_reference?: string | null;
          delivery_reference?: string | null;
          delivery_response?: Json | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      transaction_events: {
        Row: {
          id: string;
          transaction_id: string;
          status: "INITIATED" | "PAID" | "PROCESSING" | "DELIVERED" | "FAILED" | "REVERSED";
          message: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          transaction_id: string;
          status: "INITIATED" | "PAID" | "PROCESSING" | "DELIVERED" | "FAILED" | "REVERSED";
          message?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          transaction_id?: string;
          status?: "INITIATED" | "PAID" | "PROCESSING" | "DELIVERED" | "FAILED" | "REVERSED";
          message?: string | null;
          created_at?: string;
        };
      };
      wallets: {
        Row: {
          user_id: string;
          balance: number;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          balance?: number;
          updated_at?: string;
        };
        Update: {
          user_id?: string;
          balance?: number;
          updated_at?: string;
        };
      };
      wallet_ledger: {
        Row: {
          id: string;
          user_id: string;
          type: "CREDIT" | "DEBIT";
          amount: number;
          ref: string;
          meta: Json | null;
          description: string | null;
          balance_after: number | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          type: "CREDIT" | "DEBIT";
          amount: number;
          ref: string;
          meta?: Json | null;
          description?: string | null;
          balance_after?: number | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          type?: "CREDIT" | "DEBIT";
          amount?: number;
          ref?: string;
          meta?: Json | null;
          description?: string | null;
          balance_after?: number | null;
          created_at?: string;
        };
      };
      referrals: {
        Row: {
          id: string;
          referrer_user_id: string;
          referred_user_id: string;
          referral_code: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          referrer_user_id: string;
          referred_user_id: string;
          referral_code: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          referrer_user_id?: string;
          referred_user_id?: string;
          referral_code?: string;
          created_at?: string;
        };
      };
      commissions: {
        Row: {
          id: string;
          user_id: string;
          amount: number;
          status: "PENDING" | "PAID" | "CANCELLED";
          period: string | null;
          tx_id: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          amount: number;
          status?: "PENDING" | "PAID" | "CANCELLED";
          period?: string | null;
          tx_id?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          amount?: number;
          status?: "PENDING" | "PAID" | "CANCELLED";
          period?: string | null;
          tx_id?: string | null;
          created_at?: string;
        };
      };
      tickets: {
        Row: {
          id: string;
          user_id: string | null;
          subject: string;
          body: string;
          status: "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED";
          assigned_to: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          subject: string;
          body: string;
          status?: "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED";
          assigned_to?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          subject?: string;
          body?: string;
          status?: "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED";
          assigned_to?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      ticket_messages: {
        Row: {
          id: string;
          ticket_id: string;
          sender_user_id: string | null;
          body: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          ticket_id: string;
          sender_user_id?: string | null;
          body: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          ticket_id?: string;
          sender_user_id?: string | null;
          body?: string;
          created_at?: string;
        };
      };
      saved_numbers: {
        Row: {
          id: string;
          user_id: string;
          phone: string;
          label: string | null;
          network_code: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          phone: string;
          label?: string | null;
          network_code: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          phone?: string;
          label?: string | null;
          network_code?: string;
          created_at?: string;
        };
      };
      site_settings: {
        Row: {
          id: string;
          brand_name: string;
          tagline: string | null;
          support_phone: string | null;
          support_email: string | null;
          whatsapp_number: string | null;
          socials: Json | null;
          payment_config: Json | null;
          feature_flags: Json | null;
          sms_config: Json | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          brand_name?: string;
          tagline?: string | null;
          support_phone?: string | null;
          support_email?: string | null;
          whatsapp_number?: string | null;
          socials?: Json | null;
          payment_config?: Json | null;
          feature_flags?: Json | null;
          sms_config?: Json | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          brand_name?: string;
          tagline?: string | null;
          support_phone?: string | null;
          support_email?: string | null;
          whatsapp_number?: string | null;
          socials?: Json | null;
          payment_config?: Json | null;
          feature_flags?: Json | null;
          sms_config?: Json | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      webhook_logs: {
        Row: {
          id: string;
          provider: string;
          event_type: string | null;
          payload: Json;
          verified: boolean;
          ip_address: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          provider: string;
          event_type?: string | null;
          payload?: Json;
          verified?: boolean;
          ip_address?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          provider?: string;
          event_type?: string | null;
          payload?: Json;
          verified?: boolean;
          ip_address?: string | null;
          created_at?: string;
        };
      };
      audit_logs: {
        Row: {
          id: string;
          actor_user_id: string | null;
          action: string;
          table_name: string | null;
          record_id: string | null;
          before_data: Json | null;
          after_data: Json | null;
          ip_address: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          actor_user_id?: string | null;
          action: string;
          table_name?: string | null;
          record_id?: string | null;
          before_data?: Json | null;
          after_data?: Json | null;
          ip_address?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          actor_user_id?: string | null;
          action?: string;
          table_name?: string | null;
          record_id?: string | null;
          before_data?: Json | null;
          after_data?: Json | null;
          ip_address?: string | null;
          created_at?: string;
        };
      };
    };
    Views: Record<string, never>;
    Functions: {
      is_superadmin: {
        Args: Record<string, never>;
        Returns: boolean;
      };
      is_staff: {
        Args: Record<string, never>;
        Returns: boolean;
      };
      has_permission: {
        Args: { p_key: string };
        Returns: boolean;
      };
      get_user_role: {
        Args: Record<string, never>;
        Returns: string;
      };
      wallet_debit: {
        Args: {
          p_user_id: string;
          p_amount: number;
          p_ref: string;
          p_description?: string;
        };
        Returns: number;
      };
      wallet_credit: {
        Args: {
          p_user_id: string;
          p_amount: number;
          p_ref: string;
          p_description?: string;
        };
        Returns: number;
      };
    };
    Enums: {
      product_type: "DATA" | "AIRTIME";
      tx_status: "INITIATED" | "PAID" | "PROCESSING" | "DELIVERED" | "FAILED" | "REVERSED";
      payment_provider: "MOOLRE" | "PAYSTACK" | "FLUTTERWAVE" | "WALLET";
      wallet_entry_type: "CREDIT" | "DEBIT";
      ticket_status: "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED";
      commission_status: "PENDING" | "PAID" | "CANCELLED";
    };
  };
};

export type Tables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Row"];
export type InsertTables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Insert"];
export type UpdateTables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Update"];
export type Enums<T extends keyof Database["public"]["Enums"]> =
  Database["public"]["Enums"][T];
