import { useState } from 'react';
import { View, Text, Modal, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Page, Header, Card, Section, Button, MenuRow, styles } from '../../components/UI';
import { useApp } from '../../context/AppContext';
import { colors } from '../../theme/colors';
export default function SettingsScreen() {
  const router = useRouter();
  const { user, signOut, dailyGoal, setDailyGoal } = useApp();
  const [info, setInfo] = useState(null);
  const [choosing, setChoosing] = useState(false);
  return <Page><Header back title="Settings" subtitle="Manage your DeenSteps experience." /><Section title="Account & learning" /><MenuRow icon="person-outline" title="Account and security" subtitle={user.email} onPress={() => setInfo({ title: 'Account and security', body: 'This is a mock account. Real authentication will be added in the backend phase.' })} /><MenuRow icon="time-outline" title="Daily learning goal" subtitle={dailyGoal} onPress={() => setChoosing(true)} /><MenuRow icon="notifications-outline" title="Notifications" subtitle="Manage reminder preferences" onPress={() => router.push('/settings/reminders')} /><Section title="About & privacy" /><MenuRow icon="shield-checkmark-outline" title="Privacy and data" onPress={() => setInfo({ title: 'Privacy and data', body: 'Prototype state is in memory. No passwords are stored and no data is sent to a server.' })} /><MenuRow icon="information-circle-outline" title="About DeenSteps" subtitle="Semester UI prototype" onPress={() => setInfo({ title: 'About DeenSteps', body: 'Short lessons for consistent Islamic learning. Educational content is a draft and requires review before public release.' })} /><Button secondary title="Log out" onPress={() => Alert.alert('Log out?', 'Return to the welcome screen?', [{ text: 'Cancel', style: 'cancel' }, { text: 'Log out', onPress: signOut }])} />
    <Modal visible={Boolean(info) || choosing} transparent animationType="fade" onRequestClose={() => { setInfo(null); setChoosing(false); }}><View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'center', padding: 24 }}><Card><Text style={styles.h2}>{choosing ? 'Daily learning goal' : info?.title}</Text>{choosing ? ['5 minutes', '10 minutes', '15 minutes'].map(goal => <Button key={goal} secondary={goal !== dailyGoal} title={goal} onPress={() => { setDailyGoal(goal); setChoosing(false); }} />) : <Text style={styles.body}>{info?.body}</Text>}<Button secondary title="Close" onPress={() => { setInfo(null); setChoosing(false); }} /></Card></View></Modal></Page>;
}
