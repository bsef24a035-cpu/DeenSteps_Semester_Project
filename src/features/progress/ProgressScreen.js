import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Page, Header, Card, Section, Bar, Icon, Button, Empty, styles } from '../../components/UI';
import { RoadmapProgress, LessonCard } from '../../components/LearningCards';
import { useApp } from '../../context/AppContext';
import { colors } from '../../theme/colors';
export default function ProgressScreen() {
  const router = useRouter();
  const { data, completedIds, attempts } = useApp();
  const scores = attempts.reduce((sum, a) => sum + a.score, 0);
  const total = attempts.reduce((sum, a) => sum + a.total, 0);
  const recent = [...completedIds].reverse().slice(0, 3).map(id => data.lessons.find(l => l.id === id)).filter(Boolean);
  return <Page tab><Header title="Your progress" subtitle="Consistency matters more than speed." /><Card style={{ backgroundColor: colors.primaryDark }}><Text style={{ color: '#E9C78F', fontWeight: '700' }}>LEARNING OVERVIEW</Text><Text style={{ color: '#FFFFFF', fontSize: 42, fontWeight: '800' }}>{completedIds.length}</Text><Text style={{ color: '#FFFFFF' }}>of {data.lessons.length} lessons completed</Text></Card><View style={styles.row}><Card style={{ flex: 1 }}><Icon name="flame-outline" /><Text style={styles.h1}>{data.activity.streak}</Text><Text style={styles.small}>Day streak · sample</Text></Card><Card style={{ flex: 1 }}><Icon name="ribbon-outline" /><Text style={styles.h1}>{total ? Math.round(scores / total * 100) : 0}%</Text><Text style={styles.small}>Quiz accuracy</Text></Card></View><Section title="Category breakdown" /><Card>{data.categories.map(c => { const list = data.lessons.filter(l => l.category === c.id); const done = list.filter(l => completedIds.includes(l.id)).length; return <View key={c.id} style={{ gap: 8 }}><View style={styles.row}><Text style={styles.label}>{c.title}</Text><Text style={styles.small}>{done}/{list.length}</Text></View><Bar value={list.length ? done / list.length * 100 : 0} /></View>; })}</Card><RoadmapProgress roadmap={data.roadmap} completedIds={completedIds} /><Button secondary title="View roadmap" onPress={() => router.push('/roadmap')} /><Section title="Recent completions" />{recent.length ? recent.map(l => <LessonCard key={l.id} lesson={l} />) : <Empty text="Complete a lesson to see activity here." />}</Page>;
}
