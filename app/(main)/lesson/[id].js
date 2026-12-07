import { useLocalSearchParams } from 'expo-router';
import LessonScreen from '../../../src/features/lessons/LessonScreen';
export default function Route() { const { id } = useLocalSearchParams(); return <LessonScreen id={String(id)} />; }
