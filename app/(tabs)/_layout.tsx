import { Tabs } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: '#FF8C00' }}>
      <Tabs.Screen name="index" options={{ title: 'หน้าหลัก', tabBarIcon: ({color}) => <FontAwesome6 name="house" size={20} color={color}/> }} />
      <Tabs.Screen name="add" options={{ title: 'เพิ่มหนัง', tabBarIcon: ({color}) => <FontAwesome6 name="clapperboard" size={20} color={color}/> }} />
      <Tabs.Screen name="manage" options={{ title: 'ประวัติ', tabBarIcon: ({color}) => <FontAwesome6 name="list" size={20} color={color}/> }} />
    </Tabs>
  );
}