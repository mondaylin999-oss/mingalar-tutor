import express from "express";
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { fallbackFromPassage, getTopic, lessonFromTopic, listTopics } from "./bank.js";
import { explainWithLlm, liveProvider } from "./llm.js";
import { loadStore, resetStore, saveStore, weakTopics } from "./store.js";

const root = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.join(root, "..");
const distDir = path.join(projectRoot, "dist");
const port = Number(process.env.PORT || 3001);
const dev = process.argv.includes("--dev");

const app = express();
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    app: "mingalar-tutor",
    mode: liveProvider() ? "live-optional" : "offline",
    provider: liveProvider(),
  });
});

app.get("/api/topics", (_req, res) => {
  res.json({ topics: listTopics() });
});

app.get("/api/topics/:id", (req, res) => {
  const topic = getTopic(req.params.id);
  if (!topic) {
    res.status(404).json({ error: "Topic not found" });
    return;
  }
  res.json({ lesson: lessonFromTopic(topic) });
});

app.post("/api/explain", async (req, res) => {
  const topicId = typeof req.body?.topicId === "string" ? req.body.topicId : "";
  const passage = typeof req.body?.passage === "string" ? req.body.passage.trim() : "";

  if (topicId) {
    const topic = getTopic(topicId);
    if (!topic) {
      res.status(404).json({ error: "Topic not found" });
      return;
    }
    res.json({ lesson: lessonFromTopic(topic) });
    return;
  }

  if (!passage) {
    res.status(400).json({ error: "Paste a passage or choose a topic." });
    return;
  }

  if (liveProvider()) {
    try {
      const lesson = await explainWithLlm(passage);
      res.json({ lesson });
      return;
    } catch (error) {
      const lesson = fallbackFromPassage(passage);
      lesson.note = `Live model unavailable (${error.message}). Used the offline fallback.`;
      res.json({ lesson });
      return;
    }
  }

  res.json({ lesson: fallbackFromPassage(passage) });
});

app.get("/api/progress", (_req, res) => {
  const store = loadStore();
  res.json({
    studentName: store.studentName,
    history: [...store.history].sort((a, b) => (a.at < b.at ? 1 : -1)),
    weakTopics: weakTopics(store),
  });
});

app.post("/api/quiz/submit", (req, res) => {
  const { topicId, title, subject, answers, quiz } = req.body ?? {};
  if (!Array.isArray(quiz) || !answers || typeof answers !== "object") {
    res.status(400).json({ error: "Quiz answers are required." });
    return;
  }

  const results = quiz.map((question) => {
    const chosen = answers[question.id];
    const correct = Number(chosen) === Number(question.answer);
    return {
      id: question.id,
      chosen: chosen === undefined ? null : Number(chosen),
      answer: Number(question.answer),
      correct,
      explainMy: question.explainMy,
    };
  });
  const score = results.filter((row) => row.correct).length;
  const store = loadStore();
  const record = {
    id: `quiz-${Date.now()}`,
    topicId: topicId || null,
    title: title || "Study quiz",
    subject: subject || "General",
    score,
    total: quiz.length,
    missed: results.filter((row) => !row.correct).map((row) => row.id),
    at: new Date().toISOString(),
  };
  store.history.push(record);
  saveStore(store);
  res.json({
    score,
    total: quiz.length,
    results,
    record,
    weakTopics: weakTopics(store),
  });
});

app.post("/api/progress/reset", (_req, res) => {
  const store = resetStore();
  res.json({
    studentName: store.studentName,
    history: store.history,
    weakTopics: weakTopics(store),
  });
});

if (dev) {
  const vite = spawn("npx", ["vite", "--host", "127.0.0.1", "--port", "5173"], {
    cwd: projectRoot,
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  vite.on("exit", (code) => {
    if (code) process.exit(code);
  });
} else {
  if (!fs.existsSync(path.join(distDir, "index.html"))) {
    console.error("Frontend build missing. Run npm run build, then npm start.");
    process.exit(1);
  }
  app.use(express.static(distDir));
  app.get("*", (_req, res) => {
    res.sendFile(path.join(distDir, "index.html"));
  });
}

app.listen(port, "127.0.0.1", () => {
  loadStore();
  console.log(`Mingalar Tutor API on http://127.0.0.1:${port}`);
  if (dev) console.log("Open the Vite app at http://127.0.0.1:5173");
  else console.log(`Open http://127.0.0.1:${port}`);
  console.log(liveProvider() ? `Live model: ${liveProvider()}` : "Offline sample bank (no API key).");
});
