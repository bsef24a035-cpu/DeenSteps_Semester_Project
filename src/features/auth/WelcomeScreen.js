import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Page, Button, Icon, styles } from '../../components/UI';
import { colors } from '../../theme/colors';
export default function WelcomeScreen() {
  const router = useRouter();
  return <Page><View style={{ alignItems: 'center', gap: 10, paddingTop: 20 }}><View style={{ width: 55, height: 55, backgroundColor: colors.primary, borderRadius: 19, justifyContent: 'center', alignItems: 'center' }}><Icon name="book-outline" color="#FFFFFF" size={28} /></View><Text style={styles.eyebrow}>DEENSTEPS</Text></View>
    <View style={{ backgroundColor: colors.primaryDark, borderRadius: 28, minHeight: 250, justifyContent: 'center', alignItems: 'center', gap: 16, overflow: 'hidden' }}>
      <View style={{ position: 'absolute', width: 220, height: 220, borderRadius: 110, borderWidth: 1, borderColor: '#6A8979' }} /><View style={{ position: 'absolute', width: 175, height: 175, borderRadius: 88, borderWidth: 1, borderColor: '#6A8979' }} /><Icon name="moon-outline" size={40} color="#E9C78F" /><Icon name="book-outline" size={72} color="#FFFFFF" /><Text style={{ color: '#E9C78F', fontSize: 12, letterSpacing: 2 }}>LEARN · REFLECT · GROW</Text></View>
    <Text style={[styles.h1, { textAlign: 'center', fontSize: 34 }]}>{'Small steps.\nStronger understanding.'}</Text><Text style={[styles.body, { textAlign: 'center' }]}>A few minutes each day to read Quranic verses and explore their meanings and tafsir.</Text>
    <Button title="Get started" onPress={() => router.push('/register')} /><Button secondary title="I already have an account" onPress={() => router.push('/login')} /><Text style={[styles.small, { textAlign: 'center' }]}>Semester prototype · local demo</Text>
  </Page>;
}
