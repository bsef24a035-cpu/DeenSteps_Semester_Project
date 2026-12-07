import { useRef, useState } from 'react';
import { Text, View, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Page, Header, Card, Button, Bar, Empty, Icon, styles } from '../../components/UI';
import { colors } from '../../theme/colors';
import { useApp } from '../../context/AppContext';
export default function QuizScreen({ id }) {
  const router = useRouter();
  const { data, saveAttempt } = useApp();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const submitted = useRef(false);
  const quiz = data.quizzes.find(q => q.id === id);
  if (!quiz || !quiz.questions.length) return <Page><Header back title="Quiz unavailable" /><Empty /></Page>;
  const question = quiz.questions[index];
  const selected = answers[index];
  function choose(optionIndex) { setAnswers(previous => { const next = [...previous]; next[index] = optionIndex; return next; }); }
  function next() {
    if (selected === undefined || submitted.current) return;
    if (index < quiz.questions.length - 1) { setIndex(i => i + 1); return; }
    submitted.current = true;
    const score = quiz.questions.filter((q, i) => q.correctOptionIndex === answers[i]).length;
    const attempt = { id: String(Date.now()), quizId: id, score, total: quiz.questions.length, answers: [...answers] };
    saveAttempt(attempt);
    router.replace({ pathname: '/quiz/result', params: { attemptId: attempt.id } });
  }
  return <Page><Header back title="Knowledge check" subtitle="Take your time. This is for self-study." /><View style={styles.row}><Text style={styles.eyebrow}>QUESTION {index + 1} OF {quiz.questions.length}</Text><Text style={styles.small}>{Math.round((index + 1) / quiz.questions.length * 100)}%</Text></View><Bar value={(index + 1) / quiz.questions.length * 100} /><Card><Text style={styles.h2}>{question.prompt}</Text></Card>{question.options.map((option, i) => <Card key={i} onPress={() => choose(i)} style={[styles.row, selected === i && { backgroundColor: colors.soft, borderColor: colors.primary }]}><View style={styles.iconBubble}><Text style={styles.h3}>{String.fromCharCode(65 + i)}</Text></View><Text style={[styles.body, { flex: 1, color: colors.text }]}>{option}</Text><Icon name={selected === i ? 'radio-button-on' : 'radio-button-off'} /></Card>)}<Button title={index === quiz.questions.length - 1 ? 'Submit answers' : 'Next question'} disabled={selected === undefined} onPress={next} /></Page>;
}
