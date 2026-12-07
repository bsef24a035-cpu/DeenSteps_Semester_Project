import { Redirect } from 'expo-router';
import { useApp } from '../src/context/AppContext';
export default function Entry() { const { user } = useApp(); return <Redirect href={user ? '/home' : '/welcome'} />; }
