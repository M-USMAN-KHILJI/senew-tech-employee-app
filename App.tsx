import React from 'react';
import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SignIn from './SignIn';
import SignUp from './Sign-Up';
import Dashboard from './Dashboard';
import Attendance from './attendance';
import Notifaction from './notifaction';
import Balance from './Balance';
import PandingTask from './Panding_task';
import Task from './task';
import LeaveRequest from './leave_request';
import Profile from './profile';
import CreateProfile from './createProfile';
import Navbar from './navber';

export type RootStackParamList = {
  SignIn: undefined;
  SignUp: undefined;
  Dashboard: undefined;
  Attendance: undefined;
  Notifaction: undefined;
  Balance: undefined;
  PandingTask: undefined;
  Task: undefined;
  LeaveRequest: undefined;
  Profile: undefined;
  createProfile: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

// Wrapper component for screens with navbar
function ScreenWithNavbar({ 
  component: Component 
}: { 
  component: React.ComponentType<any> 
}) {
  return (props: any) => {
    const { navigation, route } = props;
    return (
      <View style={{ flex: 1 }}>
        <Component navigation={navigation} route={route} />
        <Navbar navigation={navigation} currentRoute={route.name} />
      </View>
    );
  };
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="SignIn" screenOptions={{ headerShown: false }}>
        {/* Auth Screens - No Navbar */}
        <Stack.Screen name="SignIn" component={SignIn} />
        <Stack.Screen name="SignUp" component={SignUp} />
        
        {/* Main Screens - With Navbar */}
        <Stack.Screen 
          name="Dashboard" 
          component={ScreenWithNavbar({ component: Dashboard })}
        />
        <Stack.Screen 
          name="Task" 
          component={ScreenWithNavbar({ component: Task })}
        />
        <Stack.Screen 
          name="Notifaction" 
          component={ScreenWithNavbar({ component: Notifaction })}
        />
        <Stack.Screen 
          name="Profile" 
          component={ScreenWithNavbar({ component: Profile })}
        />
        
        {/* Other Screens - No Navbar */}
        <Stack.Screen name="Attendance" component={Attendance} />
        <Stack.Screen name="Balance" component={Balance} />
        <Stack.Screen name="PandingTask" component={PandingTask} />
        <Stack.Screen name="LeaveRequest" component={LeaveRequest} />
        <Stack.Screen name="createProfile" component={CreateProfile}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// import React from 'react';
// import { View, Text } from 'react-native';

// export default function App() {
//   return (
//     <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//       <Text>Hello World</Text>
//     </View>
//   );
// }

