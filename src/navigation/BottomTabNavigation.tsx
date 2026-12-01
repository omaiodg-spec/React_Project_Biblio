import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Discussions from '../screens/Discussions';
import Profile from '../screens/Profil';
import Network from '../screens/Network';
import Document from '../screens/Document';
import Ionicons from 'react-native-vector-icons/Ionicons';

const Tab = createBottomTabNavigator();
export default function BottomTabNavigation() {
  return (
    <Tab.Navigator>
      <Tab.Screen
    screenOptions={() => ({
        tabBarIcon: () => {
          <Ionicons name={""} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#8e8e93',
      })}
      name="Discussions" component={Discussions} />
      <Tab.Screen 
      
      name="Profile" component={Profile} />
      <Tab.Screen name="Network" component={Network} />
      <Tab.Screen name="Document" component={Document} />
    </Tab.Navigator>
  );
}