export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          preferred_name: string | null;
          checkin_time: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          preferred_name?: string | null;
          checkin_time?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          preferred_name?: string | null;
          checkin_time?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
};
