import { Tabs } from 'expo-router';
import { Icon } from '../../../src/components/UI';
import { colors } from '../../../src/theme/colors';
export default function TabLayout() {
  const tabs = [{ name: 'home', title: 'Home', icon: 'home' }, { name: 'learn', title: 'Learn', icon: 'book' }, { name: 'roadmap', title: 'Roadmap', icon: 'map' }, { name: 'progress', title: 'Progress', icon: 'stats-chart' }, { name: 'profile', title: 'Profile', icon: 'person' }];
  return <Tabs initialRouteName="home" screenOptions={{ headerShown: false, tabBarActiveTintColor: colors.primary, tabBarInactiveTintColor: colors.muted, tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border, paddingTop: 5 }, tabBarLabelStyle: { fontSize: 10, fontWeight: '600' } }}>
    {tabs.map(tab => <Tabs.Screen key={tab.name} name={tab.name} options={{ title: tab.title, tabBarIcon: ({ color, focused }) => <Icon name={focused ? tab.icon : `${tab.icon}-outline`} color={color} size={22} /> }} />)}
  </Tabs>;
}
