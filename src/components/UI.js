import { View, Text, Pressable, ScrollView, TextInput, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors } from '../theme/colors';

export function Icon({ name, size = 22, color = colors.primary }) {
  return <Ionicons name={name} size={size} color={color} />;
}
export function Page({ children, tab = false, scroll = true }) {
  return <SafeAreaView style={styles.safe} edges={tab ? ['top', 'left', 'right'] : ['top', 'bottom', 'left', 'right']}>
    {scroll ? <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.page} showsVerticalScrollIndicator={false}>{children}</ScrollView>
      : <View style={[styles.page, { flex: 1, paddingBottom: 0 }]}>{children}</View>}
  </SafeAreaView>;
}
export function Header({ title, subtitle, back = false, right }) {
  const router = useRouter();
  return <View style={{ gap: 12 }}>
    {back && <Pressable accessibilityLabel="Go back" onPress={() => router.canGoBack() ? router.back() : router.replace('/home')} style={styles.iconButton}><Icon name="arrow-back" /></Pressable>}
    <View style={styles.row}><View style={{ flex: 1, gap: 5 }}><Text style={styles.h1}>{title}</Text>{subtitle && <Text style={styles.body}>{subtitle}</Text>}</View>{right}</View>
  </View>;
}
export function Section({ title, action, onPress }) {
  return <View style={styles.row}><Text style={styles.h2}>{title}</Text>{action && <Pressable onPress={onPress}><Text style={styles.link}>{action}</Text></Pressable>}</View>;
}
export function Card({ children, style, onPress }) {
  if (onPress) return <Pressable onPress={onPress} accessibilityRole="button" style={({ pressed }) => [styles.card, style, pressed && { opacity: 0.78 }]}>{children}</Pressable>;
  return <View style={[styles.card, style]}>{children}</View>;
}
export function Button({ title, onPress, secondary = false, disabled = false }) {
  return <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress} style={({ pressed }) => [styles.button, secondary && styles.secondary, (pressed || disabled) && { opacity: 0.55 }]}>
    <Text style={[styles.buttonText, secondary && { color: colors.primary }]}>{title}</Text>
  </Pressable>;
}
export function Field({ label, error, ...props }) {
  return <View style={{ gap: 6 }}><Text style={styles.label}>{label}</Text><TextInput accessibilityLabel={label} placeholderTextColor={colors.muted} style={[styles.input, error && { borderColor: colors.danger }]} {...props} />{error && <Text style={styles.error}>{error}</Text>}</View>;
}
export function Pill({ text, active = false }) { return <View style={[styles.pill, active && { backgroundColor: colors.soft }]}><Text style={styles.pillText}>{text}</Text></View>; }
export function Bar({ value }) { return <View style={styles.track}><View style={[styles.fill, { width: `${Math.min(100, Math.max(0, value))}%` }]} /></View>; }
export function Empty({ text = 'Nothing here yet.' }) { return <Card><Icon name="information-circle-outline" /><Text style={styles.body}>{text}</Text></Card>; }
export function MenuRow({ icon, title, subtitle, onPress }) { return <Card onPress={onPress} style={styles.row}><View style={styles.iconBubble}><Icon name={icon} /></View><View style={{ flex: 1, gap: 4 }}><Text style={styles.h3}>{title}</Text>{subtitle && <Text style={styles.small}>{subtitle}</Text>}</View><Icon name="chevron-forward" size={18} color={colors.muted} /></Card>; }
export const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  page: { padding: 20, paddingBottom: 32, gap: 16, width: '100%', maxWidth: 600, alignSelf: 'center' },
  h1: { fontSize: 29, fontWeight: '800', color: colors.text, letterSpacing: -0.8 },
  h2: { fontSize: 19, fontWeight: '700', color: colors.text },
  h3: { fontSize: 16, fontWeight: '700', color: colors.text },
  body: { fontSize: 14, color: colors.muted, lineHeight: 22 },
  small: { fontSize: 12, color: colors.muted, lineHeight: 18 },
  label: { fontSize: 14, fontWeight: '600', color: colors.text },
  eyebrow: { fontSize: 11, fontWeight: '700', color: colors.primary, letterSpacing: 1.6 },
  link: { color: colors.primary, fontSize: 14, fontWeight: '700', paddingVertical: 6 },
  error: { color: colors.danger, fontSize: 12 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  card: { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 19, padding: 16, gap: 10 },
  button: { backgroundColor: colors.primary, borderRadius: 14, minHeight: 50, padding: 13, alignItems: 'center', justifyContent: 'center' },
  secondary: { backgroundColor: 'transparent', borderWidth: 1, borderColor: colors.primary },
  buttonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700', textAlign: 'center' },
  input: { minHeight: 50, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 13, paddingVertical: 10, color: colors.text, fontSize: 15 },
  pill: { backgroundColor: colors.gold, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5, alignSelf: 'flex-start' },
  pillText: { color: colors.primaryDark, fontSize: 11, fontWeight: '600' },
  track: { height: 8, borderRadius: 8, backgroundColor: colors.border, overflow: 'hidden' },
  fill: { height: 8, backgroundColor: colors.primary, borderRadius: 8 },
  iconBubble: { width: 46, height: 46, borderRadius: 15, backgroundColor: colors.soft, alignItems: 'center', justifyContent: 'center' },
  iconButton: { width: 44, height: 44, backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  arabic: { fontSize: 29, lineHeight: 52, color: colors.primaryDark, textAlign: 'right', writingDirection: 'rtl' },
});
