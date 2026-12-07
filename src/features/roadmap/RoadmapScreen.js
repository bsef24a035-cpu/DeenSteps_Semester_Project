import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Page, Header, Section, Card, Icon, styles } from '../../components/UI';
import { RoadmapProgress } from '../../components/LearningCards';
import { useApp } from '../../context/AppContext';
import { colors } from '../../theme/colors';
export default function RoadmapScreen() {
  const router = useRouter();
  const { data, completedIds } = useApp();
  const roadmap = data.roadmap;
  const current = roadmap.days.find(d => !completedIds.includes(d.lessonId));
  return <Page tab><Header title="Your roadmap" subtitle="A guided path, one day at a time." /><RoadmapProgress roadmap={roadmap} completedIds={completedIds} /><Section title={`${roadmap.totalDays}-day learning path`} />{roadmap.days.map(day => {
    const lesson = data.lessons.find(l => l.id === day.lessonId);
    if (!lesson) return null;
    const done = completedIds.includes(day.lessonId);
    const isCurrent = current?.dayNumber === day.dayNumber;
    return <Card key={day.dayNumber} onPress={() => router.push({ pathname: '/roadmap/[id]', params: { id: roadmap.id, day: String(day.dayNumber) } })} style={[styles.row, isCurrent && { borderColor: colors.primary, borderWidth: 2 }]}><View style={styles.iconBubble}>{done ? <Icon name="checkmark-circle" /> : <Text style={styles.h3}>{day.dayNumber}</Text>}</View><View style={{ flex: 1, gap: 4 }}><Text style={styles.eyebrow}>{done ? 'COMPLETED' : isCurrent ? 'CURRENT DAY' : 'UPCOMING'}</Text><Text style={styles.h3}>{lesson.title}</Text><Text style={styles.small}>{lesson.reference} · {lesson.surahName} · {lesson.durationMinutes} min</Text></View><Icon name="chevron-forward" size={18} /></Card>;
  })}</Page>;
}
