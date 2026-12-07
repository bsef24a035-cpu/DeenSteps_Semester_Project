import { Text, View, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Page, Header, Card, Section, Icon, MenuRow, Button, styles } from '../../components/UI';
import { useApp } from '../../context/AppContext';
import { colors } from '../../theme/colors';
export default function ProfileScreen() {
  const router = useRouter();
  const { user, bookmarkIds, dailyGoal, signOut } = useApp();
  const initials = user.name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase();
  return <Page tab><Header title="Your profile" subtitle="Make learning your own." /><Card style={{ alignItems: 'center', padding: 22 }}><View style={{ width: 76, height: 76, backgroundColor: colors.primary, borderRadius: 38, justifyContent: 'center', alignItems: 'center' }}><Text style={{ color: '#FFFFFF', fontSize: 27, fontWeight: '700' }}>{initials}</Text></View><Text style={styles.h2}>{user.name}</Text><Text style={styles.body}>{user.email}</Text><Text style={styles.small}>Local demo account</Text></Card><Section title="Your learning" /><MenuRow icon="bookmark-outline" title="Saved lessons" subtitle={`${bookmarkIds.length} bookmarked lessons`} onPress={() => router.push('/bookmarks')} /><MenuRow icon="notifications-outline" title="Learning reminders" subtitle="Choose your own study schedule" onPress={() => router.push('/settings/reminders')} /><MenuRow icon="time-outline" title="Learning preferences" subtitle={`Daily goal: ${dailyGoal}`} onPress={() => router.push('/settings')} /><MenuRow icon="settings-outline" title="Settings" subtitle="Account, preferences and information" onPress={() => router.push('/settings')} /><Button secondary title="Log out" onPress={() => Alert.alert('Log out?', 'You can return using the demo profile.', [{ text: 'Cancel', style: 'cancel' }, { text: 'Log out', onPress: signOut }])} /></Page>;
}
