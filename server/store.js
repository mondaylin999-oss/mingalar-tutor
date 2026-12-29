import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(root, "..", "data");
const storePath = path.join(dataDir, "store.json");
const seedPath = path.join(dataDir, "seed.json");

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

export function loadStore() {
  fs.mkdirSync(dataDir, { recursive: true });
  if (!fs.existsSync(storePath)) {
    const seed = readJson(seedPath);
    fs.writeFileSync(storePath, JSON.stringify(seed, null, 2));
  }
  return readJson(storePath);
}

export function saveStore(store) {
  fs.mkdirSync(dataDir, { recursive: true });
  const tmp = `${storePath}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(store, null, 2));
  fs.renameSync(tmp, storePath);
}

export function resetStore() {
  const seed = readJson(seedPath);
  saveStore(seed);
  return seed;
}

export function weakTopics(store) {
  const byTopic = new Map();
  for (const row of store.history) {
    const key = row.topicId || row.title;
    const current = byTopic.get(key) ?? {
      topicId: row.topicId,
      title: row.title,
      subject: row.subject,
      attempts: 0,
      totalScore: 0,
      totalQuestions: 0,
      lastScore: 0,
      lastTotal: 0,
      lastAt: row.at,
    };
    current.attempts += 1;
    current.totalScore += row.score;
    current.totalQuestions += row.total;
    if (!current.lastAt || row.at >= current.lastAt) {
      current.lastAt = row.at;
      current.lastScore = row.score;
      current.lastTotal = row.total;
      current.title = row.title;
      current.subject = row.subject;
    }
    byTopic.set(key, current);
  }

  return [...byTopic.values()]
    .map((item) => {
      const average = item.totalQuestions ? item.totalScore / item.totalQuestions : 0;
      return {
        ...item,
        average,
        weak: average < 0.7 || item.lastScore / item.lastTotal < 0.6,
      };
    })
    .filter((item) => item.weak)
    .sort((a, b) => a.average - b.average);
}
