"use client";
import { useState } from "react";

type Question = {
  q: string;
  options: string[];
  answer: number;
  explain: string;
};

const QUESTIONS: Question[] = [
  {
    q: "Quel terme d?crit le fait qu'une cellule ignore les signaux d'arr?t de croissance ?",
    options: ["Apoptose", "R?sistance ? l'inhibition de croissance", "Angiogen?se", "Diff?renciation"],
    answer: 1,
    explain:
      "Les cellules canc?reuses r?sistent aux signaux inhibiteurs de la croissance, l'un des 'marqueurs' du cancer."
  },
  {
    q: "Quel processus fournit des vaisseaux sanguins aux tumeurs pour les nourrir ?",
    options: ["M?tastase", "Angiogen?se", "Autophagie", "Glycolyse"],
    answer: 1,
    explain: "L'angiogen?se est la formation de nouveaux vaisseaux sanguins autour d'une tumeur."
  },
  {
    q: "Comment appelle-t-on la mort cellulaire programm?e ?",
    options: ["N?crose", "Mitose", "Apoptose", "S?nescence"],
    answer: 2,
    explain: "L'apoptose est une mort cellulaire programm?e; les cellules canc?reuses l'?vitent souvent."
  }
];

export function Quiz() {
  const [selected, setSelected] = useState<Record<number, number | null>>({});
  const [submitted, setSubmitted] = useState(false);

  const score =
    submitted
      ? QUESTIONS.reduce((acc, q, idx) => acc + (selected[idx] === q.answer ? 1 : 0), 0)
      : 0;

  return (
    <div className="card">
      <h2>Quiz rapide</h2>
      <p className="muted">Testez vos connaissances en 3 questions.</p>
      <div className="quiz" role="group" aria-label="Quiz sur les cellules canc?reuses">
        {QUESTIONS.map((q, idx) => {
          const choice = selected[idx] ?? null;
          return (
            <div key={idx} className="card">
              <strong>{idx + 1}. {q.q}</strong>
              <div className="quiz" style={{ marginTop: 8 }}>
                {q.options.map((opt, i) => {
                  const isCorrect = submitted && i === q.answer;
                  const isWrong = submitted && choice === i && i !== q.answer;
                  return (
                    <button
                      key={i}
                      type="button"
                      className={isCorrect ? "correct" : isWrong ? "wrong" : undefined}
                      onClick={() => !submitted && setSelected(s => ({ ...s, [idx]: i }))}
                      aria-pressed={choice === i}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {submitted && (
                <p className="muted" style={{ marginTop: 8 }}>
                  {q.explain}
                </p>
              )}
            </div>
          );
        })}
      </div>
      <div style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 8 }}>
        <button className="cta" onClick={() => setSubmitted(true)} disabled={submitted}>
          Valider
        </button>
        {submitted && <span className="badge">Score: {score}/{QUESTIONS.length}</span>}
        {submitted && (
          <button className="cta" onClick={() => { setSubmitted(false); setSelected({}); }}>
            Recommencer
          </button>
        )}
      </div>
    </div>
  );
}
