import { Text, View, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Page, Header, Section, Card, Button, Icon, Bar, styles } from '../../components/UI';
import { CategoryCard } from '../../components/LearningCards';
import { useApp } from '../../context/AppContext';
import { colors } from '../../theme/colors';
export default function HomeScreen() {
  const router = useRouter();
  const { data, user, completedIds } = useApp();
  const ayah = data.dailyAyah;
  const nextDay = data.roadmap.days.find(day => !completedIds.includes(day.lessonId));
  const next = data.lessons.find(l => l.id === nextDay?.lessonId);
  const done = data.roadmap.days.filter(d => completedIds.includes(d.lessonId)).length;
  function openLesson(id) { router.push({ pathname: '/lesson/[id]', params: { id } }); }
  return <Page tab><Text style={styles.eyebrow}>YOUR DAILY LEARNING</Text><Header title={`Assalamu Alaikum,
${user.name.split(' ')[0]}`} subtitle="One small step makes a difference." right={<Pressable onPress={() => router.push('/profile')} style={styles.iconBubble}><Icon name="person-outline" /></Pressable>} />
    <Card style={{ backgroundColor: colors.primaryDark, borderColor: colors.primaryDark, padding: 20 }} onPress={() => openLesson(ayah.lessonId)}>
      <View style={styles.row}><Text style={{ color: '#E9C78F', fontWeight: '700', letterSpacing: 1 }}>AYAH OF THE DAY</Text><Icon name="sparkles-outline" color="#E9C78F" /></View>
      <Text style={[styles.arabic, { color: '#FFFFFF' }]}>{ayah.arabic}</Text><Text style={{ color: '#FFFFFF', fontSize: 17, lineHeight: 25 }}>{ayah.translation}</Text><Text style={{ color: '#D0E1D7', fontSize: 12 }}>{ayah.reference}</Text><Text style={{ color: '#D0E1D7', fontSize: 11 }}>{ayah.attribution}</Text><Text style={{ color: '#E9C78F', fontWeight: '700' }}>Explore lesson  →</Text>
    </Card>
    <Section title="Continue learning" />{next ? <Card><Text style={styles.eyebrow}>DAY {nextDay.dayNumber} OF {data.roadmap.totalDays}</Text><Text style={styles.h2}>{next.title}</Text><Text style={styles.small}>{next.durationMinutes} min · Beginner</Text><Bar value={done / data.roadmap.totalDays * 100} /><Button title="Continue lesson" onPress={() => openLesson(next.id)} /></Card> : <Card><Text style={styles.h3}>Roadmap completed!</Text><Button title="Explore more" onPress={() => router.push('/learn')} /></Card>}
    <Section title="Your progress" action="View all" onPress={() => router.push('/progress')} /><View style={styles.row}><Card style={{ flex: 1 }}><Icon name="checkmark-circle-outline" /><Text style={styles.h1}>{completedIds.length}</Text><Text style={styles.small}>Lessons completed</Text></Card><Card style={{ flex: 1 }}><Icon name="flame-outline" /><Text style={styles.h1}>{data.activity.streak}</Text><Text style={styles.small}>Day streak · demo</Text></Card></View>
    <Section title="Explore the Quran" action="See all" onPress={() => router.push('/learn')} />{data.categories.map(c => <CategoryCard key={c.id} category={c} count={data.lessons.filter(l => l.category === c.id).length} />)}
  </Page>;
}
