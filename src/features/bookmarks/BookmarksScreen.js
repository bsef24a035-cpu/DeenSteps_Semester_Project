import { Page, Header, Empty } from '../../components/UI';
import { LessonCard } from '../../components/LearningCards';
import { useApp } from '../../context/AppContext';
export default function BookmarksScreen() {
  const { data, bookmarkIds } = useApp();
  const lessons = data.lessons.filter(l => bookmarkIds.includes(l.id));
  return <Page><Header back title="Saved lessons" subtitle={`${lessons.length} lessons ready to revisit.`} />{lessons.length ? lessons.map(l => <LessonCard key={l.id} lesson={l} />) : <Empty text="Tap a bookmark icon on any lesson to save it here." />}</Page>;
}
