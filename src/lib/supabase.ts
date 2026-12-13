import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Tipos para Supabase
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          name: string
          username: string
          avatar_url?: string
          role: 'user' | 'creator' | 'admin'
          verified: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          name: string
          username: string
          avatar_url?: string
          role?: 'user' | 'creator' | 'admin'
          verified?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          username?: string
          avatar_url?: string
          role?: 'user' | 'creator' | 'admin'
          verified?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      pieces: {
        Row: {
          id: string
          title: string
          content: string
          content_url?: string
          type: 'video' | 'audio' | 'article' | 'image'
          topic_title?: string
          tags: string[]
          images: string[]
          creator_id: string
          status: 'draft' | 'published' | 'archived'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          content: string
          content_url?: string
          type: 'video' | 'audio' | 'article' | 'image'
          topic_title?: string
          tags?: string[]
          images?: string[]
          creator_id: string
          status?: 'draft' | 'published' | 'archived'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          content?: string
          content_url?: string
          type?: 'video' | 'audio' | 'article' | 'image'
          topic_title?: string
          tags?: string[]
          images?: string[]
          creator_id?: string
          status?: 'draft' | 'published' | 'archived'
          created_at?: string
          updated_at?: string
        }
      }
      reactions: {
        Row: {
          id: string
          piece_id: string
          user_id: string
          reaction_type: 'like' | 'love' | 'sad' | 'angry' | 'surprise'
          created_at: string
        }
        Insert: {
          id?: string
          piece_id: string
          user_id: string
          reaction_type: 'like' | 'love' | 'sad' | 'angry' | 'surprise'
          created_at?: string
        }
        Update: {
          id?: string
          piece_id?: string
          user_id?: string
          reaction_type?: 'like' | 'love' | 'sad' | 'angry' | 'surprise'
          created_at?: string
        }
      }
      comments: {
        Row: {
          id: string
          piece_id: string
          user_id: string
          content: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          piece_id: string
          user_id: string
          content: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          piece_id?: string
          user_id?: string
          content?: string
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}


