import { Text } from 'react-native';
import { useRouter } from 'expo-router';
import { Page, Header, Card, Button, Empty, Pill, styles } from '../../components/UI';
import { useApp } from '../../context/AppContext';
export default function RoadmapDetailScreen({ id, dayNumber }) {
  const router = useRouter();
  const { data, completedIds } = useApp();
  const roadmap = data.roadmap;
  const day = roadmap.days.find(d => d.dayNumber === Number(dayNumber || 1));
  const lesson = day && data.lessons.find(l => l.id === day.lessonId);
  if (id !== roadmap.id || !lesson) return <Page><Header back title="Day unavailable" /><Empty /></Page>;
  return <Page><Header back title={`Day ${day.dayNumber} · ${lesson.title}`} subtitle={roadmap.title} /><Pill text={completedIds.includes(lesson.id) ? 'Completed' : 'Ready to learn'} active /><Card><Text style={styles.eyebrow}>LEARNING OBJECTIVE</Text><Text style={styles.h2}>{lesson.description}</Text><Text style={styles.body}>Spend {lesson.durationMinutes} minutes reading the Arabic verse, its bilingual meanings and tafsir summaries.</Text></Card><Card><Text style={styles.h3}>Your linked lesson</Text><Text style={styles.body}>{lesson.title} · {lesson.reference}</Text><Text style={styles.arabic}>{lesson.arabic}</Text><Text style={styles.body}>{lesson.translation.en.text}</Text><Text style={styles.small}>Days are not locked in this prototype.</Text></Card><Button title="Open lesson" onPress={() => router.push({ pathname: '/lesson/[id]', params: { id: lesson.id } })} /></Page>;
}
