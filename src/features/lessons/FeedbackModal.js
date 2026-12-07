import { useState } from 'react';
import { Modal, View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { Button, Field, Icon, styles } from '../../components/UI';
import { colors } from '../../theme/colors';

const reasons = ['Arabic text', 'Translation', 'Tafsir', 'Source reference', 'Other'];

export default function FeedbackModal({ visible, lesson, onClose, onSubmit }) {
  const [reason, setReason] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  function close() {
    setReason('');
    setMessage('');
    setError('');
    onClose();
  }

  function submit() {
    if (!reason) { setError('Select an issue type.'); return; }
    if (message.trim().length < 10) { setError('Please describe the issue in at least 10 characters.'); return; }
    onSubmit({ reason, message: message.trim() });
    close();
  }

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={close}>
      <View style={local.overlay}>
        <View style={local.sheet}>
          <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={local.content}>
            <View style={styles.row}>
              <Text style={styles.h2}>Report a content issue</Text>
              <Pressable accessibilityLabel="Close feedback" style={styles.iconButton} onPress={close}><Icon name="close" /></Pressable>
            </View>
            <Text style={styles.body}>{lesson.surahName} · {lesson.reference}</Text>
            <Text style={styles.label}>What needs correction?</Text>
            <View style={local.chips}>
              {reasons.map(item => (
                <Pressable key={item} accessibilityRole="radio" accessibilityState={{ checked: reason === item }} onPress={() => { setReason(item); setError(''); }} style={[local.chip, reason === item && local.selected]}>
                  <Text style={[styles.label, reason === item && { color: colors.primary }]}>{item}</Text>
                </Pressable>
              ))}
            </View>
            <Field label="Describe the issue" placeholder="Explain what appears incorrect and include a source if possible…" value={message} onChangeText={value => { setMessage(value); setError(''); }} multiline maxLength={1000} style={[styles.input, { minHeight: 110, textAlignVertical: 'top' }]} />
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <Text style={styles.small}>Prototype: feedback stays in this session and is not sent to a reviewer.</Text>
            <Button title="Submit feedback" onPress={submit} />
            <Button secondary title="Cancel" onPress={close} />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const local = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: '#00000070', justifyContent: 'flex-end' },
  sheet: { backgroundColor: colors.background, borderTopLeftRadius: 26, borderTopRightRadius: 26, maxHeight: '90%' },
  content: { padding: 22, paddingBottom: 40, gap: 14 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { borderWidth: 1, borderColor: colors.border, borderRadius: 20, backgroundColor: colors.surface, padding: 11 },
  selected: { backgroundColor: colors.soft, borderColor: colors.primary },
});
