// Helpers for saving quiz results and learning progress in localStorage.
// Every result stays in the browser, so it is still there after a refresh.

import { RESULTS_KEY, PROGRESS_KEY, readStorage, writeStorage } from "./storage";
import { subjects } from "../data/subjects";

// Default progress object when the student is new.
const emptyProgress = {
  studiedSubjects: [],
  lastTopic: null,
};

// Return all saved quiz results (newest first).
export function getQuizResults() {
  return readStorage(RESULTS_KEY, []);
}

// Return saved learning progress.
export function getLearningProgress() {
  return readStorage(PROGRESS_KEY, emptyProgress);
}

// Save one finished quiz and remember which subject was studied.
export function saveQuizResult(result) {
  const results = getQuizResults();
  const newResult = {
    id: "result-" + Date.now(),
    subjectId: result.subjectId,
    subjectName: result.subjectName,
    total: result.total,
    correct: result.correct,
    wrong: result.wrong,
    percentage: result.percentage,
    date: new Date().toLocaleDateString(),
  };

  writeStorage(RESULTS_KEY, [newResult, ...results]);

  const progress = getLearningProgress();
  const isRealSubject = subjects.some((item) => item.id === result.subjectId);
  if (
    isRealSubject &&
    !progress.studiedSubjects.includes(result.subjectId)
  ) {
    progress.studiedSubjects = [...progress.studiedSubjects, result.subjectId];
  }
  writeStorage(PROGRESS_KEY, progress);

  return newResult;
}

// Save the last topic the student marked as studied.
// The Dashboard uses this for "Continue learning from where you stopped".
export function markTopicAsStudied(subjectId, topicTitle) {
  const progress = getLearningProgress();
  if (!progress.studiedSubjects.includes(subjectId)) {
    progress.studiedSubjects = [...progress.studiedSubjects, subjectId];
  }
  progress.lastTopic = {
    subjectId,
    title: topicTitle,
    savedAt: Date.now(),
  };
  writeStorage(PROGRESS_KEY, progress);
}
