import { useState } from 'react';
import { FlatList, View } from 'react-native';
import { Page, Header, Field, Empty } from '../../components/UI';
import { LessonCard } from '../../components/LearningCards';
import { useApp } from '../../context/AppContext';
export default function CategoryScreen({ name }) {
  const { data } = useApp();
  const [search, setSearch] = useState('');
  const category = data.categories.find(c => c.id === name);
  if (!category) return <Page><Header back title="Category not found" /><Empty text="Return to Learn to choose a category." /></Page>;
  const lessons = data.lessons.filter(l => l.category === name && `${l.title} ${l.description} ${l.reference}`.toLowerCase().includes(search.trim().toLowerCase()));
  return <Page scroll={false}><Header back title={`${category.title} lessons`} subtitle={category.description} /><Field label="Search lessons" placeholder="Search by title, surah or verse" value={search} onChangeText={setSearch} /><FlatList data={lessons} keyExtractor={item => item.id} renderItem={({ item }) => <LessonCard lesson={item} />} ItemSeparatorComponent={() => <View style={{ height: 12 }} />} ListEmptyComponent={<Empty text="No lessons match your search." />} contentContainerStyle={{ paddingBottom: 24 }} keyboardShouldPersistTaps="handled" /></Page>;
}
