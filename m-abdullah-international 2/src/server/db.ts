/**
 * Picks the store once per process: Supabase when it is configured, the
 * in-memory development store otherwise. Nothing above this file needs to know
 * which one it got.
 */

import { hasDatabase } from "./env";
import type { Repository } from "./repository";
import { MemoryRepository } from "./repository-memory";
import { SupabaseRepository } from "./repository-supabase";

let instance: Repository | undefined;

export function repository(): Repository {
  instance ??= hasDatabase ? new SupabaseRepository() : new MemoryRepository();
  return instance;
}

/** Tests swap in their own store. */
export function setRepository(next: Repository | undefined): void {
  instance = next;
}
