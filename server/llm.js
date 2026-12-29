const SYSTEM = `You are a bilingual study tutor for Myanmar high-school students.
Explain the passage in simple Burmese (Myanmar Unicode).
Return ONLY valid JSON with this shape:
{
  "title": "short English title",
  "titleMy": "short Burmese title",
  "subject": "Physics|Chemistry|Biology|Mathematics|English|General",
  "explanationMy": "2 to 4 short Burmese paragraphs separated by \\n\\n",
  "glossary": [{"term":"English term","meaningMy":"Burmese meaning","definition":"short English definition"}],
  "quiz": [{"id":"q1","prompt":"English question","choices":["A","B","C","D"],"answer":0,"explainMy":"Burmese explanation of the correct answer"}]
}
The quiz must contain exactly 5 questions. answer is the 0-based index of the correct choice.`;

export function liveProvider() {
  if (process.env.GROQ_API_KEY) return "groq";
  if (process.env.GEMINI_API_KEY) return "gemini";
  return null;
}

export async function explainWithLlm(passage) {
  const provider = liveProvider();
  if (!provider) return null;
  const user = `Passage or question:\n${passage}`;
  const raw = provider === "groq" ? await callGroq(user) : await callGemini(user);
  return normalizeLesson(raw, passage);
}

async function callGroq(user) {
  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "llama-3.1-8b-instant",
      temperature: 0.2,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM },
        { role: "user", content: user },
      ],
    }),
  });
  if (!response.ok) {
    throw new Error(`Groq request failed (${response.status})`);
  }
  const data = await response.json();
  return data.choices?.[0]?.message?.content ?? "";
}

async function callGemini(user) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(process.env.GEMINI_API_KEY)}`;
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: `${SYSTEM}\n\n${user}` }] }],
      generationConfig: { temperature: 0.2, responseMimeType: "application/json" },
    }),
  });
  if (!response.ok) {
    throw new Error(`Gemini request failed (${response.status})`);
  }
  const data = await response.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
}

function normalizeLesson(raw, passage) {
  const parsed = JSON.parse(stripFences(raw));
  const glossary = Array.isArray(parsed.glossary) ? parsed.glossary.slice(0, 8) : [];
  const quiz = Array.isArray(parsed.quiz) ? parsed.quiz.slice(0, 5) : [];
  if (quiz.length < 5 || glossary.length < 1) {
    throw new Error("Live model returned an incomplete lesson");
  }
  return {
    source: "live-llm",
    matchedTopicId: null,
    title: String(parsed.title || "Study passage"),
    titleMy: String(parsed.titleMy || "လေ့လာရန် စာပိုဒ်"),
    subject: String(parsed.subject || "General"),
    passage,
    explanationMy: String(parsed.explanationMy || ""),
    glossary: glossary.map((item) => ({
      term: String(item.term || ""),
      meaningMy: String(item.meaningMy || ""),
      definition: String(item.definition || ""),
    })),
    quiz: quiz.map((item, index) => ({
      id: String(item.id || `live-${index + 1}`),
      prompt: String(item.prompt || ""),
      choices: (item.choices || []).map(String).slice(0, 4),
      answer: Number(item.answer) || 0,
      explainMy: String(item.explainMy || ""),
    })),
    note: "Generated with a live model because an API key is set.",
  };
}

function stripFences(text) {
  return String(text)
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/, "");
}
