import type { Difficulty, Language, StudyBlockKind } from '../types/curriculum';

export interface UIStrings {
  brandName: string;
  brandAriaLabel: string;
  switchLangAria: string;
  switchToDark: string;
  switchToLight: string;
  darkModeLabel: string;
  lightModeLabel: string;
  topicsBtn: string;
  openMenuAria: string;
  closeMenuAria: string;
  completedOf: (done: number, total: number) => string;
  sidebarTitle: string;
  sidebarAria: string;
  sidebarNavAria: string;
  overallProgress: string;
  progressBarAria: string;
  chapterPracticeLink: string;
  generalQuizTitle: string;
  footerAuthor: string;
  footerStorage: string;

  // Home
  homeTitle: string;
  homeSubtitle: string;
  continueBtn: string;
  startBtn: string;
  resetProgressBtn: string;
  resetProgressConfirm: string;
  statCompletedTopics: string;
  statSolvedExercises: string;
  statPracticeQuestions: string;
  statQuizQuestions: string;
  notFoundTitle: string;
  notFoundDesc: string;
  syllabusHeading: string;
  chapterCardTitle: (chNum: number, title: string) => string;
  chapterTopicsCount: (done: number, total: number) => string;
  chapterPracticeChip: (chNum: number) => string;

  // Topic page
  homeBreadcrumb: string;
  chapterBreadcrumb: (chNum: number, shortTitle: string) => string;
  topicNotFoundTitle: string;
  topicNotFoundDesc: string;
  backHomeBtn: string;
  sourcePagesPrefix: string;
  sectionLesson: string;
  sectionExamples: string;
  sectionTryIt: string;
  sectionVideos: string;
  exampleLabel: (n: number) => string;
  solutionStepsHeading: string;
  resultLabel: string;
  answerLabel: string;
  tryItLabel: (n: number) => string;
  questionLabel: (n: number) => string;
  solvedLabel: string;
  markSolvedLabel: string;
  showHintSummary: string;
  showSolutionSummary: string;
  noVideosText: string;
  completedTopicTitle: string;
  uncompletedTopicTitle: string;
  progressSavedNote: string;
  completedBtn: string;
  markCompletedBtn: string;
  prevTopic: string;
  prevChapter: string;
  nextTopic: string;
  chapterEnd: string;
  chapterPracticeFullTitle: (chNum: number) => string;
  topicNavAria: string;

  // Study block labels
  studyBlockKind: Record<StudyBlockKind, string>;

  // Practice page
  practiceBreadcrumbChapter: (chNum: number) => string;
  practiceBreadcrumbTitle: string;
  practicePageTitle: (chNum: number) => string;
  practicePageSubtitle: (chTitle: string) => string;
  practiceSolvedMeta: (done: number, total: number) => string;
  difficultyFilterAria: string;
  filterAll: string;
  difficulty: Record<Difficulty, string>;
  chapterNotFoundTitle: string;
  backToLastTopic: string;
  nextChapterLabel: string;
  finalStepLabel: string;
  chapterNavAria: string;

  // General quiz page
  quizPageTitle: string;
  quizPageSubtitle: string;
  quizSummaryAria: string;
  quizOverallScore: (correct: number, answered: number, total: number) => string;
  retryWrongBtn: (count: number) => string;
  resetViewBtn: string;
  colChapter: string;
  colAnswered: string;
  colCorrect: string;
  colStatus: string;
  quizControlsAria: string;
  quizScopeLabel: string;
  allChaptersBtn: (count: number) => string;
  chapterBtn: (chNum: number, count: number) => string;
  retryWrongActiveBtn: (count: number) => string;
  activeViewStats: (correct: number, answered: number, total: number) => string;
  statusCorrect: string;
  statusWrong: string;
  explanationHeading: (letter: string) => string;

  // Video language badges
  videoLang: Record<'TR' | 'EN' | 'EN (TR Altyazı)', string>;
}

const TR: UIStrings = {
  brandName: 'Kalkülüs Rehberi',
  brandAriaLabel: 'Kalkülüs Rehberi ana sayfa',
  switchLangAria: 'Switch language to English',
  switchToDark: 'Koyu temaya geç',
  switchToLight: 'Açık temaya geç',
  darkModeLabel: 'Koyu Mod',
  lightModeLabel: 'Açık Mod',
  topicsBtn: 'Konular',
  openMenuAria: 'İçindekiler menüsünü aç',
  closeMenuAria: 'Menüyü kapat',
  completedOf: (done, total) => `${done} / ${total} konu tamamlandı`,
  sidebarTitle: 'Müfredat',
  sidebarAria: 'Ders müfredatı ve ilerleme',
  sidebarNavAria: 'Bölümler ve konular',
  overallProgress: 'Genel İlerleme:',
  progressBarAria: 'Konu tamamlama oranı',
  chapterPracticeLink: 'Bölüm Tekrarlama Soruları',
  generalQuizTitle: 'Genel Tekrar Testleri',
  footerAuthor: 'Kalkülüs Rehberi · Dovlet Mommadov tarafından hazırlandı',
  footerStorage:
    'İlerleme verileriniz yalnızca kendi cihazınızın tarayıcı hafızasında saklanır; dışarıya veri gönderilmez.',

  homeTitle: 'Kalkülüs Rehberi',
  homeSubtitle:
    'Genel Matematik 1 dersinin Önbilgiler, Fonksiyonlar, Limit ve Süreklilik ile Türev bölümlerini baştan sona, nedenlerini açıklayarak ve hiçbir ara adımı atlamadan anlatan çalışma defteri. Her konuda grafikler, en az 2 çözümlü örnek, en az 3 kendini dene sorusu ve video kaynakları bulunur.',
  continueBtn: 'Kaldığın Yerden Devam Et',
  startBtn: '0.1 Kümeler ile Başla',
  resetProgressBtn: 'İlerlemeyi Sıfırla',
  resetProgressConfirm:
    'Kaydedilmiş tüm ilerleme, çözülen sorular ve test cevapları silinecek. Emin misiniz?',
  statCompletedTopics: 'Tamamlanan konu',
  statSolvedExercises: 'Çözülen kendini dene',
  statPracticeQuestions: 'Bölüm tekrar sorusu',
  statQuizQuestions: 'Genel tekrar sorusu',
  notFoundTitle: 'Sayfa bulunamadı',
  notFoundDesc:
    'Aradığınız sayfa mevcut değil. Ana sayfaya dönebilir veya sağdaki menüden bir konu seçebilirsiniz.',
  syllabusHeading: 'Dört Bölümlük Müfredat (Bölüm 0–3)',
  chapterCardTitle: (chNum, title) => `Bölüm ${chNum}: ${title}`,
  chapterTopicsCount: (done, total) => `${done}/${total} konu`,
  chapterPracticeChip: (chNum) => `Bölüm ${chNum} Tekrar Soruları →`,

  homeBreadcrumb: 'Ana Sayfa',
  chapterBreadcrumb: (chNum, shortTitle) => `Bölüm ${chNum}: ${shortTitle}`,
  topicNotFoundTitle: 'Konu bulunamadı',
  topicNotFoundDesc:
    'Aradığınız konu başlığı mevcut değil. Sağdaki menüden bir konu seçebilirsiniz.',
  backHomeBtn: 'Ana Sayfaya Dön',
  sourcePagesPrefix: 'Kaynak karşılığı:',
  sectionLesson: 'Konu Anlatımı',
  sectionExamples: 'Çözümlü Örnekler',
  sectionTryIt: 'Kendini Dene',
  sectionVideos: 'Video ile Çalış',
  exampleLabel: (n) => `Örnek ${n}`,
  solutionStepsHeading: 'Çözüm adımları:',
  resultLabel: 'Sonuç:',
  answerLabel: 'Cevap:',
  tryItLabel: (n) => `Kendini Dene ${n}`,
  questionLabel: (n) => `Soru ${n}`,
  solvedLabel: 'Çözüldü',
  markSolvedLabel: 'Çözdüm olarak işaretle',
  showHintSummary: 'İpucunu göster',
  showSolutionSummary: 'Cevabı ve adım adım çözümü göster',
  noVideosText:
    'Bu konu için henüz video bağlantısı eklenmedi. Yeni bağlantılar src/data/videos.ts dosyasından eklenebilir.',
  completedTopicTitle: 'Bu konuyu tamamladın',
  uncompletedTopicTitle: 'Konuyu bitirdin mi?',
  progressSavedNote: 'İlerlemen tarayıcında otomatik olarak saklanır.',
  completedBtn: 'Tamamlandı',
  markCompletedBtn: 'Tamamlandı Olarak İşaretle',
  prevTopic: 'Önceki Konu',
  prevChapter: 'Önceki Bölüm',
  nextTopic: 'Sonraki Konu',
  chapterEnd: 'Bölüm Sonu',
  chapterPracticeFullTitle: (chNum) => `Bölüm ${chNum} Tekrarlama Soruları`,
  topicNavAria: 'Konu geçişleri',

  studyBlockKind: {
    definition: 'Tanım',
    theorem: 'Teorem',
    rule: 'Kural',
    note: 'Not',
    warning: 'Dikkat',
  },

  practiceBreadcrumbChapter: (chNum) => `Bölüm ${chNum}`,
  practiceBreadcrumbTitle: 'Tekrarlama Soruları',
  practicePageTitle: (chNum) => `Bölüm ${chNum} Tekrarlama Soruları`,
  practicePageSubtitle: (chTitle) =>
    `${chTitle} bölümündeki tüm alt başlıkları pekiştiren özgün bölüm sonu soruları. Konu içi örneklerden ve genel tekrar testlerinden bağımsızdır.`,
  practiceSolvedMeta: (done, total) => `Çözülen: ${done} / ${total} soru`,
  difficultyFilterAria: 'Zorluk filtresi',
  filterAll: 'Tümü',
  difficulty: {
    Temel: 'Temel',
    Orta: 'Orta',
    İleri: 'İleri',
  },
  chapterNotFoundTitle: 'Bölüm bulunamadı',
  backToLastTopic: 'Son Konuya Dön',
  nextChapterLabel: 'Sonraki Bölüm',
  finalStepLabel: 'Son Adım',
  chapterNavAria: 'Bölüm geçişleri',

  quizPageTitle: 'Genel Tekrar Testleri',
  quizPageSubtitle:
    'Önbilgiler, Fonksiyonlar, Limit ve Süreklilik ile Türev bölümlerinin tamamını kapsayan çoktan seçmeli tekrar havuzu. Şıkkı seçtiğin anda açıklamalı çözüm açılır.',
  quizSummaryAria: 'Genel skor özeti',
  quizOverallScore: (correct, answered, total) =>
    `Genel Skor: ${correct} doğru / ${answered} cevaplanan (${total} soru)`,
  retryWrongBtn: (count) => `Yanlışları Tekrar Çöz (${count})`,
  resetViewBtn: 'Bu Görünümü Sıfırla',
  colChapter: 'Bölüm',
  colAnswered: 'Cevaplanan',
  colCorrect: 'Doğru',
  colStatus: 'Oran',
  quizControlsAria: 'Test kapsamı',
  quizScopeLabel: 'Test kapsamını seç:',
  allChaptersBtn: (count) => `Tüm Bölümler (${count})`,
  chapterBtn: (chNum, count) => `Bölüm ${chNum} (${count})`,
  retryWrongActiveBtn: (count) => `Aktif Tekrar Seti (${count})`,
  activeViewStats: (correct, answered, total) =>
    `Bu görünümde: ${correct} doğru / ${answered} cevaplanan (toplam ${total} soru)`,
  statusCorrect: 'Doğru',
  statusWrong: 'Yanlış',
  explanationHeading: (letter) => `Çözüm Açıklaması (Doğru cevap: ${letter})`,

  videoLang: {
    TR: 'TR',
    EN: 'EN',
    'EN (TR Altyazı)': 'EN (TR Altyazı)',
  },
};

const EN: UIStrings = {
  brandName: 'Calculus Guide',
  brandAriaLabel: 'Calculus Guide home page',
  switchLangAria: 'Dili Türkçeye çevir',
  switchToDark: 'Switch to dark mode',
  switchToLight: 'Switch to light mode',
  darkModeLabel: 'Dark Mode',
  lightModeLabel: 'Light Mode',
  topicsBtn: 'Topics',
  openMenuAria: 'Open contents menu',
  closeMenuAria: 'Close menu',
  completedOf: (done, total) => `${done} / ${total} topics completed`,
  sidebarTitle: 'Curriculum',
  sidebarAria: 'Course curriculum and progress',
  sidebarNavAria: 'Chapters and topics',
  overallProgress: 'Overall Progress:',
  progressBarAria: 'Topic completion rate',
  chapterPracticeLink: 'Chapter Review Questions',
  generalQuizTitle: 'General Review Tests',
  footerAuthor: 'Calculus Guide (Kalkülüs Rehberi) · Created by Dovlet Mommadov',
  footerStorage:
    'Your progress is stored only in your device’s browser storage; no data is transmitted externally.',

  homeTitle: 'Calculus Guide',
  homeSubtitle:
    'A bilingual study notebook covering Preliminaries, Functions, Limits & Continuity, and Differentiation with unhurried intuition-first explanations, derivations, diagrams, at least 2 worked examples and 3 try-it questions per topic, and curated video lectures.',
  continueBtn: 'Continue Where You Left Off',
  startBtn: 'Start with 0.1 Sets',
  resetProgressBtn: 'Reset Progress',
  resetProgressConfirm:
    'All saved progress, solved exercises, and quiz answers will be cleared. Are you sure?',
  statCompletedTopics: 'Topics completed',
  statSolvedExercises: 'Try-it solved',
  statPracticeQuestions: 'Review questions solved',
  statQuizQuestions: 'General quiz answered',
  notFoundTitle: 'Page not found',
  notFoundDesc:
    'The page you requested does not exist. Return home or choose a topic from the right-hand menu.',
  syllabusHeading: 'Four-Chapter Curriculum (Chapters 0–3)',
  chapterCardTitle: (chNum, title) => `Chapter ${chNum}: ${title}`,
  chapterTopicsCount: (done, total) => `${done}/${total} topics`,
  chapterPracticeChip: (chNum) => `Chapter ${chNum} Review →`,

  homeBreadcrumb: 'Home',
  chapterBreadcrumb: (chNum, shortTitle) => `Chapter ${chNum}: ${shortTitle}`,
  topicNotFoundTitle: 'Topic not found',
  topicNotFoundDesc:
    'The requested topic does not exist. Choose a topic from the right-hand menu.',
  backHomeBtn: 'Back to Home',
  sourcePagesPrefix: 'Source reference:',
  sectionLesson: 'Lesson Notes',
  sectionExamples: 'Worked Examples',
  sectionTryIt: 'Try It Yourself',
  sectionVideos: 'Learn with Videos',
  exampleLabel: (n) => `Example ${n}`,
  solutionStepsHeading: 'Solution steps:',
  resultLabel: 'Result:',
  answerLabel: 'Answer:',
  tryItLabel: (n) => `Try It ${n}`,
  questionLabel: (n) => `Question ${n}`,
  solvedLabel: 'Solved',
  markSolvedLabel: 'Mark as solved',
  showHintSummary: 'Show hint',
  showSolutionSummary: 'Show answer and step-by-step solution',
  noVideosText:
    'No video links have been added for this topic yet. Add links in src/data/videos.ts.',
  completedTopicTitle: 'You completed this topic',
  uncompletedTopicTitle: 'Finished this topic?',
  progressSavedNote: 'Your progress is saved automatically in your browser.',
  completedBtn: 'Completed',
  markCompletedBtn: 'Mark as Completed',
  prevTopic: 'Previous Topic',
  prevChapter: 'Previous Chapter',
  nextTopic: 'Next Topic',
  chapterEnd: 'End of Chapter',
  chapterPracticeFullTitle: (chNum) => `Chapter ${chNum} Review Questions`,
  topicNavAria: 'Topic navigation',

  studyBlockKind: {
    definition: 'Definition',
    theorem: 'Theorem',
    rule: 'Rule',
    note: 'Remark',
    warning: 'Caution',
  },

  practiceBreadcrumbChapter: (chNum) => `Chapter ${chNum}`,
  practiceBreadcrumbTitle: 'Review Questions',
  practicePageTitle: (chNum) => `Chapter ${chNum} Review Questions`,
  practicePageSubtitle: (chTitle) =>
    `Original end-of-chapter problems reinforcing every topic in ${chTitle}. Independent from in-topic examples and general review tests.`,
  practiceSolvedMeta: (done, total) => `Solved: ${done} / ${total} questions`,
  difficultyFilterAria: 'Difficulty filter',
  filterAll: 'All',
  difficulty: {
    Temel: 'Basic',
    Orta: 'Medium',
    İleri: 'Advanced',
  },
  chapterNotFoundTitle: 'Chapter not found',
  backToLastTopic: 'Back to Last Topic',
  nextChapterLabel: 'Next Chapter',
  finalStepLabel: 'Final Step',
  chapterNavAria: 'Chapter navigation',

  quizPageTitle: 'General Review Tests',
  quizPageSubtitle:
    'A multiple-choice test pool spanning Preliminaries, Functions, Limits & Continuity, and Differentiation. Select any option to reveal the step-by-step explanation.',
  quizSummaryAria: 'Overall score summary',
  quizOverallScore: (correct, answered, total) =>
    `Overall Score: ${correct} correct / ${answered} answered (${total} total)`,
  retryWrongBtn: (count) => `Retry Wrong (${count})`,
  resetViewBtn: 'Reset This View',
  colChapter: 'Chapter',
  colAnswered: 'Answered',
  colCorrect: 'Correct',
  colStatus: 'Score',
  quizControlsAria: 'Quiz scope',
  quizScopeLabel: 'Select quiz scope:',
  allChaptersBtn: (count) => `All Chapters (${count})`,
  chapterBtn: (chNum, count) => `Chapter ${chNum} (${count})`,
  retryWrongActiveBtn: (count) => `Active Retry Set (${count})`,
  activeViewStats: (correct, answered, total) =>
    `In this view: ${correct} correct / ${answered} answered (${total} total)`,
  statusCorrect: 'Correct',
  statusWrong: 'Wrong',
  explanationHeading: (letter) => `Explanation (Correct answer: ${letter})`,

  videoLang: {
    TR: 'TR',
    EN: 'EN',
    'EN (TR Altyazı)': 'EN',
  },
};

export function getUI(lang: Language): UIStrings {
  return lang === 'en' ? EN : TR;
}
