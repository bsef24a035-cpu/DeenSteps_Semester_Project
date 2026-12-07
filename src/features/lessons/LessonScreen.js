import { useState } from 'react';
import { Text, Pressable, View, StyleSheet, Linking, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Page, Header, Card, Button, Empty, Icon, Pill, Section, styles } from '../../components/UI';
import { useApp } from '../../context/AppContext';
import { colors } from '../../theme/colors';
import FeedbackModal from './FeedbackModal';

function SourceLink({ url, label = 'Open original source' }) {
  async function open() {
    try { await Linking.openURL(url); }
    catch { Alert.alert('Source unavailable', 'Check your internet connection or open the reference in a browser.'); }
  }
  return <Pressable accessibilityRole="link" onPress={open} style={local.source}>
    <Icon name="open-outline" size={15} /><Text style={styles.link}>{label}</Text>
  </Pressable>;
}

function LanguageCard({ title, entry, urdu = false }) {
  return (
    <Card>
      <Text style={styles.eyebrow}>{title}</Text>
      <Text selectable style={[local.reading, urdu && local.urdu]}>{entry.text}</Text>
      <Text style={[styles.small, urdu && local.urduSource]}>{entry.attribution}</Text>
      <SourceLink url={entry.sourceUrl} label={urdu ? 'اصل ماخذ دیکھیں' : 'Open published source'} />
    </Card>
  );
}

export default function LessonScreen({ id }) {
  const router = useRouter();
  const { data, completedIds, bookmarkIds, completeLesson, toggleBookmark, feedback, saveFeedback } = useApp();
  const [feedbackVisible, setFeedbackVisible] = useState(false);
  const [language, setLanguage] = useState('both');
  const [submitted, setSubmitted] = useState(false);
  const lesson = data.lessons.find(item => item.id === id);
  if (!lesson) return <Page><Header back title="Lesson not found" /><Empty text="This ayah is unavailable." /></Page>;

  const index = data.lessons.findIndex(item => item.id === id);
  const previous = data.lessons[index - 1];
  const next = data.lessons[index + 1];
  const done = completedIds.includes(id);
  const saved = bookmarkIds.includes(id);
  const reportCount = feedback.filter(item => item.lessonId === id).length;
  function openLesson(lessonId) {
    setSubmitted(false);
    router.replace({ pathname: '/lesson/[id]', params: { id: lessonId } });
  }
  function submitFeedback(report) {
    saveFeedback({ ...report, lessonId: id, verseReference: lesson.reference });
    setSubmitted(true);
  }

  return (
    <Page>
      <Header back title={lesson.title} subtitle={`Surah ${lesson.surahName} · Ayah ${lesson.ayahNumber} · ${lesson.durationMinutes} min`} right={<Pressable style={styles.iconButton} accessibilityLabel={saved ? 'Remove bookmark' : 'Save lesson'} onPress={() => toggleBookmark(id)}><Icon name={saved ? 'bookmark' : 'bookmark-outline'} /></Pressable>} />
      <View style={styles.row}><Pill text={`LESSON ${index + 1} OF ${data.lessons.length}`} />{done && <Pill active text="✓ Completed" />}</View>
      <Card style={local.verseCard}>
        <View style={styles.row}><Text style={local.gold}>THE HOLY QURAN</Text><Text style={local.gold}>{lesson.surahNumber}:{lesson.ayahNumber}</Text></View>
        <Text style={local.surah}>{lesson.surahNameUrdu}</Text>
        <Text selectable style={[styles.arabic, local.verse]}>{lesson.arabic}</Text>
        <Text style={local.verseRef}>{lesson.reference} · Surah {lesson.surahName}</Text>
        <Pressable accessibilityRole="link" onPress={() => Linking.openURL(lesson.arabicSourceUrl).catch(() => Alert.alert('Source unavailable'))}><Text style={local.gold}>Verify Arabic text ↗</Text></Pressable>
      </Card>
      <View style={local.languageRow}>
        {[['both', 'Both'], ['en', 'English'], ['ur', 'اردو']].map(([key, label]) => <Pressable key={key} accessibilityRole="button" accessibilityState={{ selected: language === key }} onPress={() => setLanguage(key)} style={[local.language, language === key && local.activeLanguage]}><Text style={[styles.label, language === key && { color: '#FFFFFF' }]}>{label}</Text></Pressable>)}
      </View>
      <Section title="Translation · ترجمہ" />
      {language !== 'ur' && <LanguageCard title="ENGLISH MEANING" entry={lesson.translation.en} />}
      {language !== 'en' && <LanguageCard title="اردو مفہوم" entry={lesson.translation.ur} urdu />}
      <Section title="Tafsir · تفسیر" />
      <Text style={styles.small}>Ibn Kathir · concise study summaries, not the full commentary.</Text>
      {language !== 'ur' && <LanguageCard title="ENGLISH TAFSIR SUMMARY" entry={lesson.tafsir.en} />}
      {language !== 'en' && <LanguageCard title="اردو تفسیری خلاصہ" entry={lesson.tafsir.ur} urdu />}
      <Card style={{ backgroundColor: colors.gold }}><Text style={styles.label}>Content review</Text><Text style={styles.small}>Draft translations of meaning and commentary summaries for a semester prototype. Consult the linked published sources; qualified review is required before public release.</Text></Card>
      <Button title={done ? '✓ Lesson completed' : 'Mark as completed'} disabled={done} onPress={() => completeLesson(id)} />
      <Button secondary title="Start knowledge check" onPress={() => router.push({ pathname: '/quiz/[id]', params: { id: lesson.quizId } })} />
      <View style={local.navigation}>
        {previous && <View style={{ flex: 1 }}><Button secondary title="← Previous ayah" onPress={() => openLesson(previous.id)} /></View>}
        {next && <View style={{ flex: 1 }}><Button secondary title="Next ayah →" onPress={() => openLesson(next.id)} /></View>}
      </View>
      <Card>
        <View style={styles.row}><Icon name="flag-outline" /><Text style={[styles.h3, { flex: 1 }]}>Something not quite right?</Text></View>
        <Text style={styles.body}>Report an issue with the verse, translation, explanation or reference.</Text>
        {submitted && <Text accessibilityLiveRegion="polite" style={styles.label}>Feedback saved for this demo session. Thank you.</Text>}
        {reportCount > 0 && <Text style={styles.small}>{reportCount} report(s) in this session.</Text>}
        <Button secondary title="Give feedback" onPress={() => setFeedbackVisible(true)} />
      </Card>
      <FeedbackModal key={id} visible={feedbackVisible} lesson={lesson} onClose={() => setFeedbackVisible(false)} onSubmit={submitFeedback} />
    </Page>
  );
}

const local = StyleSheet.create({
  verseCard: { backgroundColor: colors.primaryDark, borderColor: colors.primaryDark, padding: 20, gap: 15 },
  gold: { color: '#E9C78F', fontSize: 12, fontWeight: '700' },
  surah: { color: '#E9C78F', fontSize: 22, textAlign: 'center' },
  verse: { color: '#FFFFFF', fontSize: 32, lineHeight: 58, textAlign: 'center' },
  verseRef: { color: '#D0E1D7', textAlign: 'center', fontSize: 13 },
  languageRow: { flexDirection: 'row', gap: 6, padding: 5, backgroundColor: colors.soft, borderRadius: 14 },
  language: { flex: 1, padding: 11, alignItems: 'center', borderRadius: 10 },
  activeLanguage: { backgroundColor: colors.primary },
  reading: { fontSize: 17, lineHeight: 27, color: colors.text },
  urdu: { textAlign: 'right', writingDirection: 'rtl', fontSize: 21, lineHeight: 39 },
  urduSource: { textAlign: 'right', writingDirection: 'rtl' },
  source: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  navigation: { flexDirection: 'row', gap: 8 },
});
