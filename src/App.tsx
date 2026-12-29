import { useEffect, useMemo, useState } from "react";
import {
  explainPassage,
  explainTopic,
  getHealth,
  getProgress,
  getTopics,
  resetProgress,
  submitQuiz,
} from "./api";
import type { Lesson, Progress, QuizResult, TopicSummary } from "./types";

type View = "learn" | "progress";

const SAMPLE_PASSAGE =
  "Photosynthesis is the process by which green plants make glucose from carbon dioxide and water, using light energy. It takes place mainly in chloroplasts, which contain the green pigment chlorophyll.";

export default function App() {
  const [view, setView] = useState<View>("learn");
  const [topics, setTopics] = useState<TopicSummary[]>([]);
  const [subject, setSubject] = useState("All");
  const [passage, setPassage] = useState("");
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<QuizResult | null>(null);
  const [progress, setProgress] = useState<Progress | null>(null);
  const [mode, setMode] = useState("offline");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getTopics(), getHealth(), getProgress()])
      .then(([topicData, health, progressData]) => {
        setTopics(topicData.topics);
        setMode(health.mode);
        setProgress(progressData);
      })
      .catch((err: Error) => setError(err.message));
  }, []);

  const subjects = useMemo(
    () => ["All", ...Array.from(new Set(topics.map((topic) => topic.subject)))],
    [topics],
  );
  const visibleTopics = topics.filter((topic) => subject === "All" || topic.subject === subject);

  async function loadLesson(next: Promise<{ lesson: Lesson }>) {
    setBusy(true);
    setError("");
    setResult(null);
    setAnswers({});
    try {
      const data = await next;
      setLesson(data.lesson);
      setView("learn");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load the lesson");
    } finally {
      setBusy(false);
    }
  }

  async function onSubmitQuiz() {
    if (!lesson) return;
    if (Object.keys(answers).length < lesson.quiz.length) {
      setError("Answer every question before scoring.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const scored = await submitQuiz({
        topicId: lesson.matchedTopicId,
        title: lesson.title,
        subject: lesson.subject,
        answers,
        quiz: lesson.quiz,
      });
      setResult(scored);
      setProgress(await getProgress());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not score the quiz");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="page">
      <header className="top">
        <div>
          <p className="eyebrow">First Orbit prototype · Burmese–English study tutor</p>
          <h1>Mingalar Tutor</h1>
          <p className="my title-my">မင်္ဂလာပါ။ အင်္ဂလိပ်စာကို မြန်မာလို နားလည်အောင် လေ့လာပါ။</p>
        </div>
        <div className="top-actions">
          <span className={`badge ${mode === "offline" ? "offline" : "live"}`}>
            {mode === "offline" ? "Offline sample bank" : "Live model available"}
          </span>
          <nav>
            <button className={view === "learn" ? "active" : ""} onClick={() => setView("learn")}>
              Learn
            </button>
            <button className={view === "progress" ? "active" : ""} onClick={() => setView("progress")}>
              Progress
            </button>
          </nav>
        </div>
      </header>

      {error ? <p className="error">{error}</p> : null}

      {view === "learn" ? (
        <main className="layout">
          <section className="panel">
            <h2>Choose a topic</h2>
            <p className="my muted">ဘာသာရပ်နှင့် ခေါင်းစဉ် ရွေးပါ။</p>
            <div className="chips">
              {subjects.map((item) => (
                <button
                  key={item}
                  className={subject === item ? "chip active" : "chip"}
                  onClick={() => setSubject(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <ul className="topic-list">
              {visibleTopics.map((topic) => (
                <li key={topic.id}>
                  <button onClick={() => loadLesson(explainTopic(topic.id))} disabled={busy}>
                    <strong>{topic.title}</strong>
                    <span className="my">{topic.titleMy}</span>
                    <small>{topic.grade}</small>
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <section className="panel grow">
            <h2>Or paste a passage</h2>
            <p className="my muted">အင်္ဂလိပ် စာပိုဒ် သို့မဟုတ် မေးခွန်းကို ကူးထည့်ပါ။</p>
            <textarea
              value={passage}
              onChange={(event) => setPassage(event.target.value)}
              placeholder="Paste an English textbook passage or question"
              rows={6}
            />
            <div className="row">
              <button
                className="primary"
                disabled={busy || !passage.trim()}
                onClick={() => loadLesson(explainPassage(passage))}
              >
                Explain in Burmese
              </button>
              <button
                disabled={busy}
                onClick={() => {
                  setPassage(SAMPLE_PASSAGE);
                  loadLesson(explainPassage(SAMPLE_PASSAGE));
                }}
              >
                Try sample photosynthesis passage
              </button>
            </div>

            {lesson ? (
              <article className="lesson">
                <p className="note">{lesson.note}</p>
                <h3>
                  {lesson.title} <span className="my">{lesson.titleMy}</span>
                </h3>
                <p className="passage">{lesson.passage}</p>
                <h4>Burmese explanation · မြန်မာရှင်းလင်းချက်</h4>
                {lesson.explanationMy.split("\n\n").map((para) => (
                  <p key={para} className="my explain">
                    {para}
                  </p>
                ))}
                <h4>English key-term glossary</h4>
                <table>
                  <thead>
                    <tr>
                      <th>Term</th>
                      <th>မြန်မာ</th>
                      <th>Meaning</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lesson.glossary.map((item) => (
                      <tr key={item.term}>
                        <td>{item.term}</td>
                        <td className="my">{item.meaningMy}</td>
                        <td>{item.definition}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <h4>5-question quiz</h4>
                <ol className="quiz">
                  {lesson.quiz.map((question, index) => {
                    const scored = result?.results.find((row) => row.id === question.id);
                    return (
                      <li key={question.id}>
                        <p>
                          {index + 1}. {question.prompt}
                        </p>
                        <div className="choices">
                          {question.choices.map((choice, choiceIndex) => {
                            const selected = answers[question.id] === choiceIndex;
                            let className = selected ? "choice selected" : "choice";
                            if (scored) {
                              if (choiceIndex === question.answer) className += " correct";
                              else if (selected) className += " wrong";
                            }
                            return (
                              <button
                                key={choice}
                                className={className}
                                disabled={Boolean(result) || busy}
                                onClick={() =>
                                  setAnswers((current) => ({ ...current, [question.id]: choiceIndex }))
                                }
                              >
                                {choice}
                              </button>
                            );
                          })}
                        </div>
                        {scored ? (
                          <p className={`my feedback ${scored.correct ? "ok" : "bad"}`}>
                            {scored.correct ? "မှန်သည်။ " : "မှားသည်။ "}
                            {scored.explainMy}
                          </p>
                        ) : null}
                      </li>
                    );
                  })}
                </ol>
                {result ? (
                  <p className="score">
                    Score: {result.score} / {result.total}
                    {result.score / result.total < 0.7
                      ? " · Added to weak topics for review."
                      : " · Strong result. Keep reviewing the glossary."}
                  </p>
                ) : (
                  <button className="primary" disabled={busy} onClick={onSubmitQuiz}>
                    Score quiz
                  </button>
                )}
              </article>
            ) : (
              <p className="empty">Pick a topic or paste a passage to start.</p>
            )}
          </section>
        </main>
      ) : (
        <main className="panel">
          <div className="row spread">
            <div>
              <h2>Progress for {progress?.studentName ?? "student"}</h2>
              <p className="my muted">အားနည်းသော ခေါင်းစဉ်များကို ပြန်လေ့လာပါ။</p>
            </div>
            <button
              onClick={async () => {
                setProgress(await resetProgress());
              }}
            >
              Reset demo history
            </button>
          </div>
          <h3>Weak topics</h3>
          {progress?.weakTopics.length ? (
            <ul className="weak">
              {progress.weakTopics.map((topic) => (
                <li key={`${topic.topicId}-${topic.title}`}>
                  <div>
                    <strong>{topic.title}</strong>
                    <span>
                      {topic.subject} · last {topic.lastScore}/{topic.lastTotal} · average{" "}
                      {Math.round(topic.average * 100)}%
                    </span>
                  </div>
                  {topic.topicId ? (
                    <button onClick={() => loadLesson(explainTopic(topic.topicId!))}>Review</button>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : (
            <p>No weak topics yet. Score below 70% to add a topic here.</p>
          )}
          <h3>Quiz history</h3>
          <table>
            <thead>
              <tr>
                <th>When</th>
                <th>Topic</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
              {progress?.history.map((row) => (
                <tr key={row.id}>
                  <td>{new Date(row.at).toLocaleString()}</td>
                  <td>
                    {row.title} · {row.subject}
                  </td>
                  <td>
                    {row.score}/{row.total}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </main>
      )}
    </div>
  );
}
