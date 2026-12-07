import { createContext, useContext, useState } from 'react';
import { useCatalog } from '../hooks/useCatalog';
import { ActivityIndicator, View, Text, Pressable } from 'react-native';
import { colors } from '../theme/colors';
const AppContext = createContext(null);

// The initial content is hardcoded; user actions only change memory for this demo.
export function AppProvider({ children }) {
  const { data, error, retry } = useCatalog();
  if (error || !data) {
    return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background, padding: 24 }}>
      {error ? <><Text>{error}</Text><Pressable onPress={retry}><Text style={{ color: colors.primary, padding: 16 }}>Try again</Text></Pressable></> : <ActivityIndicator color={colors.primary} size="large" />}
    </View>;
  }
  return <SessionProvider data={data}>{children}</SessionProvider>;
}
function SessionProvider({ children, data }) {
  const [user, setUser] = useState(null);
  const [completedIds, setCompletedIds] = useState(data.activity.completedIds);
  const [bookmarkIds, setBookmarkIds] = useState(data.activity.bookmarkIds);
  const [attempts, setAttempts] = useState(data.activity.attempts);
  const [reminders, setReminders] = useState(data.reminders);
  const [feedback, setFeedback] = useState([]);
  const [dailyGoal, setDailyGoal] = useState('5 minutes');

  function signIn(name, email) {
    // Demo only: do not save or authenticate passwords here.
    setUser({ ...data.user, name: name || data.user.name, email: email || data.user.email });
  }
  function signOut() {
    // Reset demo activity so another mock login cannot inherit it.
    setCompletedIds(data.activity.completedIds);
    setBookmarkIds(data.activity.bookmarkIds);
    setAttempts(data.activity.attempts);
    setReminders(data.reminders);
    setDailyGoal('5 minutes');
    setFeedback([]);
    setUser(null);
  }
  function toggleBookmark(id) {
    setBookmarkIds(previous => previous.includes(id) ? previous.filter(x => x !== id) : [...previous, id]);
  }
  function completeLesson(id) {
    setCompletedIds(previous => previous.includes(id) ? previous : [...previous, id]);
  }
  function saveAttempt(attempt) { setAttempts(previous => [...previous, attempt]); }
  function saveFeedback(report) {
    if (!user) return;
    const entry = { ...report, userId: user.id, id: String(Date.now()), createdAt: new Date().toISOString() };
    setFeedback(previous => [...previous, entry]);
  }
  const value = { data, feedback, saveFeedback, user, signIn, signOut, completedIds, bookmarkIds, toggleBookmark,
    completeLesson, attempts, saveAttempt, reminders, setReminders, dailyGoal, setDailyGoal };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
export function useApp() { return useContext(AppContext); }
