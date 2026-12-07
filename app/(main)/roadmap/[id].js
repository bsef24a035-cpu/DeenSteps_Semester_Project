import { useLocalSearchParams } from 'expo-router';
import RoadmapDetailScreen from '../../../src/features/roadmap/RoadmapDetailScreen';
export default function RoadmapDetailRoute() { const { id, day } = useLocalSearchParams(); return <RoadmapDetailScreen id={String(id)} dayNumber={String(day || 1)} />; }
