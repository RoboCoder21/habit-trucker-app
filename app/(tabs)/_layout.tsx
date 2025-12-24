import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Tabs } from "expo-router";
export default function TabsLayout() {
  return <Tabs screenOptions={{tabBarActiveTintColor: "coral"}} > 
    <MaterialCommunityIcons name="home" size={24} color="black" />
    <Tabs.Screen name="index" options={{ title: "Home" }} />
    <Tabs.Screen name="Login" options={{ title: "Login Screen" }} />
    </Tabs>
  
}
