import { Text } from 'react-native';
import { Page, Header, Section, Card, styles } from '../../components/UI';
import { CategoryCard, LessonCard } from '../../components/LearningCards';
import { useApp } from '../../context/AppContext';
export default function LearnScreen() {
  const { data } = useApp();
  return <Page tab>
    <Header title="Learn the Quran" subtitle="One ayah at a time, at your own pace." />
    <Card><Text style={styles.eyebrow}>READ · UNDERSTAND · REFLECT</Text><Text style={styles.h2}>Build a daily Quran habit.</Text><Text style={styles.body}>Explore Arabic verses, Urdu and English meanings, and referenced tafsir summaries.</Text></Card>
    {data.categories.map(category => <CategoryCard key={category.id} category={category} count={data.lessons.filter(lesson => lesson.category === category.id).length} />)}
    <Section title="All Quran lessons" />
    {data.lessons.map(lesson => <LessonCard key={lesson.id} lesson={lesson} />)}
  </Page>;
}
