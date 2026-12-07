import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Page, Header, Card, Button, Section, Icon, Empty, styles } from '../../components/UI';
import { useApp } from '../../context/AppContext';
import { colors } from '../../theme/colors';
export default function QuizResultScreen({ attemptId }) {
  const router = useRouter();
  const { data, attempts } = useApp();
  const attempt = attempts.find(a => a.id === attemptId);
  const quiz = attempt && data.quizzes.find(q => q.id === attempt.quizId);
  if (!attempt || !quiz) return <Page><Header back title="Result unavailable" /><Empty /></Page>;
  return <Page><Header back title="Quiz result" subtitle="Every attempt is a chance to learn." /><Card style={{ alignItems: 'center', backgroundColor: colors.soft, padding: 25 }}><Icon name="trophy-outline" size={42} /><Text style={{ fontSize: 48, fontWeight: '800', color: colors.primary }}>{Math.round(attempt.score / attempt.total * 100)}%</Text><Text style={styles.h2}>{attempt.score} of {attempt.total} correct</Text><Text style={styles.body}>{attempt.total - attempt.score} incorrect · Keep learning!</Text></Card><Section title="Review your answers" />{quiz.questions.map((q, i) => <Card key={q.id}><Text style={styles.h3}>{i + 1}. {q.prompt}</Text><Text style={styles.body}>Your answer: {q.options[attempt.answers?.[i]] || 'Not available'}</Text><Text style={styles.label}>Correct: {q.options[q.correctOptionIndex]}</Text><Text style={styles.small}>{q.explanation}</Text></Card>)}<Button title="Try again" onPress={() => router.replace({ pathname: '/quiz/[id]', params: { id: quiz.id } })} /><Button secondary title="Back to lesson" onPress={() => router.canGoBack() ? router.back() : router.replace({ pathname: '/lesson/[id]', params: { id: quiz.lessonId } })} /></Page>;
}
