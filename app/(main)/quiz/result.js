import { useLocalSearchParams } from 'expo-router';
import QuizResultScreen from '../../../src/features/quiz/QuizResultScreen';
export default function Route() { const { attemptId } = useLocalSearchParams(); return <QuizResultScreen attemptId={String(attemptId)} />; }
