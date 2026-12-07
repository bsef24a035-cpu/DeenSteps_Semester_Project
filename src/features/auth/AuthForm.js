import { useState } from 'react';
import { Text, View, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Page, Header, Field, Button, Card, styles } from '../../components/UI';
import { useApp } from '../../context/AppContext';
export default function AuthForm({ register = false }) {
  const router = useRouter();
  const { signIn } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [visible, setVisible] = useState(false);
  const [errors, setErrors] = useState({});
  function submit() {
    const next = {};
    if (register && !name.trim()) next.name = 'Enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) next.email = 'Enter a valid email.';
    if (password.length < 6) next.password = 'Enter at least 6 characters.';
    if (register && confirm !== password) next.confirm = 'Passwords must match.';
    setErrors(next);
    if (Object.keys(next).length === 0) signIn(name.trim(), email.trim());
  }
  return <Page><Header back title={register ? 'Create your account' : 'Welcome back'} subtitle="Make a little time for learning today." />
    <Card><Text style={styles.eyebrow}>DEMO AUTHENTICATION</Text><Text style={styles.small}>Use sample details only. No account is created and no password is stored.</Text></Card>
    {register && <Field label="Full name" value={name} onChangeText={setName} error={errors.name} placeholder="Ayaan Ahmed" />}
    <Field label="Email address" value={email} onChangeText={setEmail} error={errors.email} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" />
    <Field label="Password" value={password} onChangeText={setPassword} error={errors.password} placeholder="At least 6 characters" secureTextEntry={!visible} autoCapitalize="none" />
    {register && <Field label="Confirm password" value={confirm} onChangeText={setConfirm} error={errors.confirm} placeholder="Repeat password" secureTextEntry={!visible} autoCapitalize="none" />}
    <Pressable onPress={() => setVisible(v => !v)}><Text style={styles.link}>{visible ? 'Hide password' : 'Show password'}</Text></Pressable>
    <Button title={register ? 'Create demo account' : 'Log in'} onPress={submit} /><Button secondary title="Explore with demo profile" onPress={() => signIn()} />
    <View style={{ alignItems: 'center' }}><Pressable onPress={() => router.replace(register ? '/login' : '/register')}><Text style={styles.link}>{register ? 'Already registered? Log in' : 'New here? Create account'}</Text></Pressable></View>
  </Page>;
}
