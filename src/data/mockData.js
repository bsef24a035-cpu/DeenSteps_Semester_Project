import quranLessons from './quranLessons.json';

// The JSON file is the single source of Quran content.
const lessons = quranLessons.map(({ question, ...lesson }) => lesson);
const quizzes = quranLessons.map(lesson => ({
  id: lesson.quizId,
  lessonId: lesson.id,
  title: 'Ayah knowledge check',
  questions: [lesson.question],
}));
const roadmap = {
  id: 'quran-starter-14',
  title: '14-Day Quran Starter',
  description: 'One ayah each day: Al-Fatihah, Al-Ikhlas and Al-Asr.',
  totalDays: lessons.length,
  days: lessons.map((lesson, index) => ({
    dayNumber: index + 1,
    lessonId: lesson.id,
  })),
};
const featured = lessons[0];

export const mockData = {
  categories: [{ id: 'quran', title: 'Quran', description: 'Read, understand and reflect on one ayah at a time.', icon: 'book-outline' }],
  lessons,
  quizzes,
  roadmap,
  dailyAyah: {
    lessonId: featured.id,
    arabic: featured.arabic,
    translation: featured.translation.en.text,
    reference: featured.reference,
    attribution: featured.translation.en.attribution,
  },
  user: { id: 'demo-user', name: 'Ayaan Ahmed', email: 'ayaan@example.com' },
  activity: { completedIds: [], bookmarkIds: [], streak: 0, attempts: [] },
  reminders: [
  {
    "id": "fajr",
    "label": "After Fajr",
    "time": "06:30",
    "enabled": true
  },
  {
    "id": "dhuhr",
    "label": "After Dhuhr",
    "time": "13:30",
    "enabled": false
  },
  {
    "id": "asr",
    "label": "After Asr",
    "time": "16:00",
    "enabled": false
  },
  {
    "id": "maghrib",
    "label": "After Maghrib",
    "time": "18:00",
    "enabled": false
  },
  {
    "id": "isha",
    "label": "After Isha",
    "time": "20:30",
    "enabled": false
  }
],
};
