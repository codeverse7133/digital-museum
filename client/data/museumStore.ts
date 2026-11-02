import { useSyncExternalStore } from "react";
import { Artifact, seedArtifacts } from "./artifacts";

const STORAGE_KEY = "hai-trinh.artifacts.v1";

let cache: Artifact[] | null = null;
const listeners = new Set<() => void>();

function load(): Artifact[] {
  if (cache) return cache;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    cache = raw ? (JSON.parse(raw) as Artifact[]) : seedArtifacts;
  } catch {
    cache = seedArtifacts;
  }
  return cache;
}

function commit(next: Artifact[]) {
  cache = next;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    cache = null;
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useArtifacts(): Artifact[] {
  return useSyncExternalStore(subscribe, load, () => seedArtifacts);
}

export function useArtifact(id: string | undefined): Artifact | undefined {
  return useArtifacts().find((item) => item.id === id);
}

export function nextArtifactId(list: Artifact[]): string {
  const max = list.reduce((acc, item) => {
    const match = /^hs-(\d+)$/.exec(item.id);
    return match ? Math.max(acc, Number(match[1])) : acc;
  }, 0);
  return `hs-${String(max + 1).padStart(3, "0")}`;
}

export function upsertArtifact(artifact: Artifact) {
  const list = load();
  const exists = list.some((item) => item.id === artifact.id);
  commit(exists ? list.map((item) => (item.id === artifact.id ? artifact : item)) : [...list, artifact]);
}

export function removeArtifact(id: string) {
  commit(load().filter((item) => item.id !== id));
}

export function restoreSeedArtifacts() {
  commit(seedArtifacts);
}
