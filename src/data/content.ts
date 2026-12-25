import type {
  ChapterMeta,
  Language,
  PracticeQuestion,
  QuizQuestion,
  TopicContent,
  TopicMeta,
} from '../types/curriculum';
import { ALL_TOPICS as ALL_TOPICS_TR, CHAPTERS as CHAPTERS_TR } from './curriculum';
import { CHAPTERS_EN } from './en/curriculum';
import { CH00_TOPICS } from './topics/ch00';
import { CH01A_TOPICS } from './topics/ch01a';
import { CH01B_TOPICS } from './topics/ch01b';
import { CH02_TOPICS } from './topics/ch02';
import { CH03A_TOPICS } from './topics/ch03a';
import { CH03B_TOPICS } from './topics/ch03b';
import { CH03C_TOPICS } from './topics/ch03c';
import { CH00_PRACTICE } from './practice/ch00';
import { CH01_PRACTICE } from './practice/ch01';
import { CH02_PRACTICE } from './practice/ch02';
import { CH03_PRACTICE } from './practice/ch03';
import { CH00_QUIZ } from './quiz/ch00';
import { CH01_QUIZ } from './quiz/ch01';
import { CH02_QUIZ } from './quiz/ch02';
import { CH03_QUIZ } from './quiz/ch03';
import { CH00_TOPICS_EN } from './en/topics/ch00';
import { CH01A_TOPICS_EN } from './en/topics/ch01a';
import { CH01B_TOPICS_EN } from './en/topics/ch01b';
import { CH02_TOPICS_EN } from './en/topics/ch02';
import { CH03A_TOPICS_EN } from './en/topics/ch03a';
import { CH03B_TOPICS_EN } from './en/topics/ch03b';
import { CH03C_TOPICS_EN } from './en/topics/ch03c';
import { CH00_PRACTICE_EN } from './en/practice/ch00';
import { CH01_PRACTICE_EN } from './en/practice/ch01';
import { CH02_PRACTICE_EN } from './en/practice/ch02';
import { CH03_PRACTICE_EN } from './en/practice/ch03';
import { CH00_QUIZ_EN } from './en/quiz/ch00';
import { CH01_QUIZ_EN } from './en/quiz/ch01';
import { CH02_QUIZ_EN } from './en/quiz/ch02';
import { CH03_QUIZ_EN } from './en/quiz/ch03';

const ALL_TOPICS_EN: TopicMeta[] = CHAPTERS_EN.flatMap((c) => c.topics);

export const ALL_TOPIC_CONTENTS: TopicContent[] = [
  ...CH00_TOPICS,
  ...CH01A_TOPICS,
  ...CH01B_TOPICS,
  ...CH02_TOPICS,
  ...CH03A_TOPICS,
  ...CH03B_TOPICS,
  ...CH03C_TOPICS,
];

export const ALL_TOPIC_CONTENTS_EN: TopicContent[] = [
  ...CH00_TOPICS_EN,
  ...CH01A_TOPICS_EN,
  ...CH01B_TOPICS_EN,
  ...CH02_TOPICS_EN,
  ...CH03A_TOPICS_EN,
  ...CH03B_TOPICS_EN,
  ...CH03C_TOPICS_EN,
];

const TOPIC_MAP_TR = new Map<string, TopicContent>(
  ALL_TOPIC_CONTENTS.map((topic) => [topic.id, topic]),
);
const TOPIC_MAP_EN = new Map<string, TopicContent>(
  ALL_TOPIC_CONTENTS_EN.map((topic) => [topic.id, topic]),
);

export const PRACTICE_BY_CHAPTER: Record<string, PracticeQuestion[]> = {
  ch0: CH00_PRACTICE,
  ch1: CH01_PRACTICE,
  ch2: CH02_PRACTICE,
  ch3: CH03_PRACTICE,
};

export const PRACTICE_BY_CHAPTER_EN: Record<string, PracticeQuestion[]> = {
  ch0: CH00_PRACTICE_EN,
  ch1: CH01_PRACTICE_EN,
  ch2: CH02_PRACTICE_EN,
  ch3: CH03_PRACTICE_EN,
};

export const ALL_PRACTICE_QUESTIONS: PracticeQuestion[] = [
  ...CH00_PRACTICE,
  ...CH01_PRACTICE,
  ...CH02_PRACTICE,
  ...CH03_PRACTICE,
];

export const ALL_PRACTICE_QUESTIONS_EN: PracticeQuestion[] = [
  ...CH00_PRACTICE_EN,
  ...CH01_PRACTICE_EN,
  ...CH02_PRACTICE_EN,
  ...CH03_PRACTICE_EN,
];

export const GENERAL_QUIZ_QUESTIONS: QuizQuestion[] = [
  ...CH00_QUIZ,
  ...CH01_QUIZ,
  ...CH02_QUIZ,
  ...CH03_QUIZ,
];

export const GENERAL_QUIZ_QUESTIONS_EN: QuizQuestion[] = [
  ...CH00_QUIZ_EN,
  ...CH01_QUIZ_EN,
  ...CH02_QUIZ_EN,
  ...CH03_QUIZ_EN,
];

export function getChapters(lang: Language): ChapterMeta[] {
  return lang === 'en' ? CHAPTERS_EN : CHAPTERS_TR;
}

export function getAllTopics(lang: Language): TopicMeta[] {
  return lang === 'en' ? ALL_TOPICS_EN : ALL_TOPICS_TR;
}

export function getChapterMeta(chapterId: string, lang: Language = 'tr'): ChapterMeta | undefined {
  return getChapters(lang).find((c) => c.id === chapterId);
}

export function getTopicContent(topicId: string, lang: Language = 'tr'): TopicContent | undefined {
  return (lang === 'en' ? TOPIC_MAP_EN : TOPIC_MAP_TR).get(topicId);
}

export function getPracticeQuestionsForChapter(
  chapterId: string,
  lang: Language = 'tr',
): PracticeQuestion[] {
  const map = lang === 'en' ? PRACTICE_BY_CHAPTER_EN : PRACTICE_BY_CHAPTER;
  return map[chapterId] ?? [];
}

export function getAllPracticeQuestions(lang: Language = 'tr'): PracticeQuestion[] {
  return lang === 'en' ? ALL_PRACTICE_QUESTIONS_EN : ALL_PRACTICE_QUESTIONS;
}

export function getGeneralQuizQuestions(lang: Language = 'tr'): QuizQuestion[] {
  return lang === 'en' ? GENERAL_QUIZ_QUESTIONS_EN : GENERAL_QUIZ_QUESTIONS;
}
