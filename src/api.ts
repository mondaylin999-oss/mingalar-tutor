import type { Lesson, Progress, QuizQuestion, QuizResult, TopicSummary } from "./types";

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
    ...init,
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }
  return data as T;
}

export function getHealth() {
  return request<{ ok: boolean; mode: string; provider: string | null }>("/api/health");
}

export function getTopics() {
  return request<{ topics: TopicSummary[] }>("/api/topics");
}

export function explainTopic(topicId: string) {
  return request<{ lesson: Lesson }>("/api/explain", {
    method: "POST",
    body: JSON.stringify({ topicId }),
  });
}

export function explainPassage(passage: string) {
  return request<{ lesson: Lesson }>("/api/explain", {
    method: "POST",
    body: JSON.stringify({ passage }),
  });
}

export function getProgress() {
  return request<Progress>("/api/progress");
}

export function submitQuiz(payload: {
  topicId: string | null;
  title: string;
  subject: string;
  answers: Record<string, number>;
  quiz: QuizQuestion[];
}) {
  return request<QuizResult>("/api/quiz/submit", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function resetProgress() {
  return request<Progress>("/api/progress/reset", { method: "POST" });
}
