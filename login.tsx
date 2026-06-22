// import React, { useState } from 'react';
// import { View, TextInput, TouchableOpacity, Text } from 'react-native';
// import { useNavigation } from '@react-navigation/native';

// export default function Login() {
//   const navigation = useNavigation();

//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');

//   const handleLogin = () => {
//     // simple check (you can replace with API call)
//     if (email === 'admin' && password === '1234') {
//       navigation.navigate('Home'); // go to Home screen
//     } else {
//       alert('Invalid credentials');
//     }
//   };

//   return (
//     <View style={{ padding: 20 }}>
//       <TextInput
//         placeholder="Email"
//         onChangeText={setEmail}
//         value={email}
//         style={{ borderWidth: 1, marginBottom: 10 }}
//       />

//       <TextInput
//         placeholder="Password"
//         secureTextEntry
//         onChangeText={setPassword}
//         value={password}
//         style={{ borderWidth: 1, marginBottom: 10 }}
//       />

//       <TouchableOpacity
//         onPress={handleLogin}
//         style={{
//           backgroundColor: 'blue',
//           padding: 12,
//           alignItems: 'center',
//         }}
//       >
//         <Text style={{ color: 'white' }}>Login</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }