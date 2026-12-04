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
      profiles: {
        Row: { id: string; display_name: string | null; created_at: string; updated_at: string };
        Insert: { id: string; display_name?: string | null; created_at?: string; updated_at?: string };
        Update: { display_name?: string | null; updated_at?: string };
        Relationships: [];
      };
      palaces: {
        Row: { id: string; owner_id: string; name: string; description: string; reference_image_path: string | null; archived_at: string | null; created_at: string; updated_at: string };
        Insert: { id?: string; owner_id: string; name: string; description?: string; reference_image_path?: string | null; archived_at?: string | null; created_at?: string; updated_at?: string };
        Update: { name?: string; description?: string; reference_image_path?: string | null; archived_at?: string | null; updated_at?: string };
        Relationships: [];
      };
      palace_zones: {
        Row: { id: string; owner_id: string; palace_id: string; name: string; description: string; position: number; created_at: string; updated_at: string };
        Insert: { id?: string; owner_id: string; palace_id: string; name: string; description?: string; position: number; created_at?: string; updated_at?: string };
        Update: { palace_id?: string; name?: string; description?: string; position?: number; updated_at?: string };
        Relationships: [];
      };
      loci: {
        Row: { id: string; owner_id: string; zone_id: string; name: string; description: string; position: number; reference_x: number | null; reference_y: number | null; created_at: string; updated_at: string };
        Insert: { id?: string; owner_id: string; zone_id: string; name: string; description?: string; position: number; reference_x?: number | null; reference_y?: number | null; created_at?: string; updated_at?: string };
        Update: { zone_id?: string; name?: string; description?: string; position?: number; reference_x?: number | null; reference_y?: number | null; updated_at?: string };
        Relationships: [];
      };
      memory_items: {
        Row: { id: string; owner_id: string; prompt: string; answer: string; notes: string; created_at: string; updated_at: string };
        Insert: { id?: string; owner_id: string; prompt: string; answer?: string; notes?: string; created_at?: string; updated_at?: string };
        Update: { prompt?: string; answer?: string; notes?: string; updated_at?: string };
        Relationships: [];
      };
      locus_placements: {
        Row: { id: string; owner_id: string; locus_id: string; memory_item_id: string; position: number; created_at: string };
        Insert: { id?: string; owner_id: string; locus_id: string; memory_item_id: string; position?: number; created_at?: string };
        Update: { locus_id?: string; memory_item_id?: string; position?: number };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
