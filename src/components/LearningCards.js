import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '../context/AppContext';
import { Card, Icon, Pill, styles, Bar } from './UI';
import { colors } from '../theme/colors';

export function CategoryCard({ category, count }) {
  const router = useRouter();
  return <Card onPress={() => router.push({ pathname: '/category/[name]', params: { name: category.id } })} style={styles.row}>
    <View style={[styles.iconBubble, { backgroundColor: colors.soft }]}><Icon name={category.icon} size={25} /></View>
    <View style={{ flex: 1, gap: 4 }}><Text style={styles.h3}>{category.title}</Text><Text style={styles.small}>{category.description}</Text><Text style={styles.eyebrow}>{count} LESSONS</Text></View><Icon name="chevron-forward" size={18} />
  </Card>;
}
export function LessonCard({ lesson }) {
  const router = useRouter();
  const { bookmarkIds, completedIds, toggleBookmark } = useApp();
  return <Card><View style={styles.row}>
    <Pressable accessibilityRole="button" onPress={() => router.push({ pathname: '/lesson/[id]', params: { id: lesson.id } })} style={{ flex: 1, gap: 5 }}>
      <Text style={styles.eyebrow}>{lesson.reference || lesson.category.toUpperCase()}</Text><Text style={styles.h3}>{lesson.title}</Text><Text style={styles.body}>{lesson.description}</Text><Text numberOfLines={2} style={[styles.arabic, { fontSize: 21, lineHeight: 36 }]}>{lesson.arabic}</Text><Text style={styles.small}>{lesson.durationMinutes} min  ·  {lesson.difficulty}</Text>
    </Pressable><Pressable accessibilityLabel={bookmarkIds.includes(lesson.id) ? 'Remove bookmark' : 'Bookmark lesson'} style={styles.iconButton} onPress={() => toggleBookmark(lesson.id)}><Icon name={bookmarkIds.includes(lesson.id) ? 'bookmark' : 'bookmark-outline'} /></Pressable>
  </View>{completedIds.includes(lesson.id) && <Pill text="✓ Completed" active />}</Card>;
}
export function RoadmapProgress({ roadmap, completedIds }) {
  const count = roadmap.days.filter(day => completedIds.includes(day.lessonId)).length;
  return <Card><Text style={styles.eyebrow}>YOUR JOURNEY</Text><Text style={styles.h2}>{roadmap.title}</Text><Text style={styles.body}>{roadmap.description}</Text><Bar value={count / roadmap.totalDays * 100} /><Text style={styles.small}>{count} of {roadmap.totalDays} days completed</Text></Card>;
}
