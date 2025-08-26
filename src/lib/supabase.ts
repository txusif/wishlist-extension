import { createClient, SupabaseClient } from "@supabase/supabase-js";
import type { WishlistItem } from "./types";
import { storage } from "../utils/storage";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Missing Supabase environment variables");
}

export const supabase: SupabaseClient = createClient(supabaseUrl, supabaseKey);

export class WishlistAPI {
  private async getAuthHeaders(): Promise<{ Authorization: string } | {}> {
    try {
      const session = await storage.get("session");
      if (session?.access_token) {
        return { Authorization: `Bearer ${session.access_token}` };
      }
      return {};
    } catch (error) {
      console.error("Error getting auth headers:", error);
      return {};
    }
  }

  async addItem(
    item: Omit<WishlistItem, "id" | "created_at">
  ): Promise<WishlistItem> {
    try {
      const session = await storage.get("session");
      if (!session) {
        throw new Error(
          "No active session. Please log in to your account first."
        );
      }

      // Set the Supabase session
      await supabase.auth.setSession(session);

      const { data, error } = await supabase
        .from("wishlist_items")
        .insert([
          {
            ...item,
            user_id: session.user.id,
          },
        ])
        .select()
        .single();

      if (error) {
        console.error("Supabase error:", error);
        throw new Error(`Failed to add item: ${error.message}`);
      }

      return data;
    } catch (error) {
      console.error("Error adding item to wishlist:", error);
      throw error;
    }
  }

  async getItems(): Promise<WishlistItem[]> {
    try {
      const session = await storage.get("session");
      if (!session) {
        throw new Error("No active session");
      }

      await supabase.auth.setSession(session);

      const { data, error } = await supabase
        .from("wishlist_items")
        .select("*")
        .eq("user_id", session.user.id)
        .order("created_at", { ascending: false });

      if (error) {
        throw new Error(`Failed to fetch items: ${error.message}`);
      }

      return data || [];
    } catch (error) {
      console.error("Error fetching wishlist items:", error);
      throw error;
    }
  }

  async updateItem(
    id: string,
    updates: Partial<WishlistItem>
  ): Promise<WishlistItem> {
    try {
      const session = await storage.get("session");
      if (!session) {
        throw new Error("No active session");
      }

      await supabase.auth.setSession(session);

      const { data, error } = await supabase
        .from("wishlist_items")
        .update(updates)
        .eq("id", id)
        .eq("user_id", session.user.id)
        .select()
        .single();

      if (error) {
        throw new Error(`Failed to update item: ${error.message}`);
      }

      return data;
    } catch (error) {
      console.error("Error updating wishlist item:", error);
      throw error;
    }
  }

  async deleteItem(id: string): Promise<boolean> {
    try {
      const session = await storage.get("session");
      if (!session) {
        throw new Error("No active session");
      }

      await supabase.auth.setSession(session);

      const { error } = await supabase
        .from("wishlist_items")
        .delete()
        .eq("id", id)
        .eq("user_id", session.user.id);

      if (error) {
        throw new Error(`Failed to delete item: ${error.message}`);
      }

      return true;
    } catch (error) {
      console.error("Error deleting wishlist item:", error);
      throw error;
    }
  }

  async toggleBought(id: string, bought: boolean): Promise<WishlistItem> {
    return this.updateItem(id, { bought });
  }

  async checkSession(): Promise<boolean> {
    try {
      const session = await storage.get("session");
      if (!session) return false;

      // Check if session is still valid
      const { data, error } = await supabase.auth.getUser(session.access_token);

      if (error || !data.user) {
        // Session is invalid, clear it
        await storage.remove("session");
        return false;
      }

      return true;
    } catch (error) {
      console.error("Error checking session:", error);
      return false;
    }
  }

  async refreshSession(): Promise<boolean> {
    try {
      const session = await storage.get("session");
      if (!session?.refresh_token) return false;

      const { data, error } = await supabase.auth.refreshSession({
        refresh_token: session.refresh_token,
      });

      if (error || !data.session) {
        await storage.remove("session");
        return false;
      }

      await storage.set("session", data.session);
      return true;
    } catch (error) {
      console.error("Error refreshing session:", error);
      return false;
    }
  }
}

export const wishlistAPI = new WishlistAPI();

// Helper function to test connection
export async function testSupabaseConnection(): Promise<boolean> {
  try {
    const { data, error } = await supabase
      .from("wishlist_items")
      .select("count", { count: "exact", head: true });

    return !error;
  } catch (error) {
    console.error("Supabase connection test failed:", error);
    return false;
  }
}
