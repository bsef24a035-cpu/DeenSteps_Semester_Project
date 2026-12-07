import { useLocalSearchParams } from 'expo-router';
import QuizScreen from '../../../src/features/quiz/QuizScreen';
export default function Route() { const { id } = useLocalSearchParams(); return <QuizScreen id={String(id)} />; }
