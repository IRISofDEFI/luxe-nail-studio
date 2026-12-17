import type { Content } from "@/lib/content";

export type EditorProps = { content: Content; change: (part: Partial<Content>) => void };

export const moved = <T,>(list: T[], from: number, by: number) => {
  const next = [...list];
  next.splice(from + by, 0, ...next.splice(from, 1));
  return next;
};

export const patched = <T extends { id: string }>(list: T[], id: string, part: Partial<T>) =>
  list.map((item) => (item.id === id ? { ...item, ...part } : item));

export const without = <T extends { id: string }>(list: T[], id: string) => list.filter((item) => item.id !== id);
