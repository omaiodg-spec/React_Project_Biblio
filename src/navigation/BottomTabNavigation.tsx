import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Discussions from '../screens/Discussions';
import Profile from '../screens/Profil';
import Network from '../screens/Network';
import Document from '../screens/Document';
import Ionicons from 'react-native-vector-icons/Ionicons';
import HomeScreen from '../screens/HomeScreen';

const Tab = createBottomTabNavigator();
export default function BottomTabNavigation() {
  return (

    <Tab.Navigator>

      <Tab.Screen
      options={{
        // eslint-disable-next-line react/no-unstable-nested-components
        tabBarIcon: ({color})=>(
        <Ionicons name="logo-wechat" size={24} color={color} />
      ),
      }}
      name="Home" component={HomeScreen}/>
      
      <Tab.Screen
      options={{
        // eslint-disable-next-line react/no-unstable-nested-components
        tabBarIcon: ({color})=>(
        <Ionicons name="logo-wechat" size={24} color={color} />
      ),
      }}
      name="Discussions" component={Discussions}/>

      <Tab.Screen
      options={{
        // eslint-disable-next-line react/no-unstable-nested-components
        tabBarIcon: ({color})=>(
        <Ionicons name="person-sharp" size={24} color={color} />
      ),
      }}
      name="Profile" component={Profile} />

      <Tab.Screen
      options={{
        // eslint-disable-next-line react/no-unstable-nested-components
        tabBarIcon: ({color})=>(
        <Ionicons name="wifi" size={24} color={color} />
      ),
      }}
      name="Network" component={Network} />

      <Tab.Screen
      options={{
        // eslint-disable-next-line react/no-unstable-nested-components
        tabBarIcon: ({color})=>(
        <Ionicons name="book" size={24} color={color} />
      ),
      }}
      name="Document" component={Document} />
    </Tab.Navigator>
  );
}