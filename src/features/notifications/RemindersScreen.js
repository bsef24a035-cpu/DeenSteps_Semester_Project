import { useState } from 'react';
import { Text, View, Switch } from 'react-native';
import { Page, Header, Card, Field, Button, Icon, styles } from '../../components/UI';
import { useApp } from '../../context/AppContext';
import { colors } from '../../theme/colors';
export default function RemindersScreen() {
  const { reminders, setReminders } = useApp();
  const [draft, setDraft] = useState(reminders);
  const [message, setMessage] = useState('');
  function update(id, key, value) { setMessage(''); setDraft(previous => previous.map(r => r.id === id ? { ...r, [key]: value } : r)); }
  function save() {
    if (draft.some(r => r.enabled && !/^([01]\d|2[0-3]):[0-5]\d$/.test(r.time))) { setMessage('Enter enabled reminder times in 24-hour HH:MM format.'); return; }
    setReminders(draft); setMessage('Demo preferences saved for this session. No notifications are scheduled.');
  }
  return <Page><Header back title="Learning reminders" subtitle="Build a routine that works for you." /><Card style={{ backgroundColor: colors.soft }}><Icon name="notifications-outline" /><Text style={styles.h3}>Your time, your choice</Text><Text style={styles.body}>Prayer labels are personal study labels, not automatically calculated prayer times. Notification permission and scheduling will be added later.</Text></Card>{draft.map(r => <Card key={r.id}><View style={styles.row}><View style={{ flex: 1 }}><Text style={styles.h3}>{r.label}</Text><Text style={styles.small}>{r.enabled ? 'Enabled' : 'Disabled'}</Text></View><Switch accessibilityLabel={r.label} value={r.enabled} onValueChange={v => update(r.id, 'enabled', v)} trackColor={{ false: colors.border, true: colors.primary }} /></View>{r.enabled && <Field label="Time (24-hour)" value={r.time} onChangeText={v => update(r.id, 'time', v)} placeholder="06:30" />}</Card>)}<Button title="Save reminder preferences" onPress={save} />{message ? <Text style={styles.body}>{message}</Text> : null}</Page>;
}
