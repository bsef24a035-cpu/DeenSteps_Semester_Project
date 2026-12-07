import { useLocalSearchParams } from 'expo-router';
import CategoryScreen from '../../../src/features/learning/CategoryScreen';
export default function Route() { const { name } = useLocalSearchParams(); return <CategoryScreen name={String(name)} />; }
