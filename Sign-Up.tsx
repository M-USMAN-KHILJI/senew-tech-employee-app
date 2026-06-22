import React, { useState } from 'react';
import { SafeAreaView, ScrollView, View, Text, Image, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from './App';

type Props = NativeStackScreenProps<RootStackParamList, 'SignUp'>;

export default function SignUp({ navigation }: Props) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSignUp = () => {
    if (!username || !password) {
      alert('Please fill in all fields');
      return;
    }
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    alert('Account created successfully!');
    navigation.navigate('SignIn');
  };

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <SafeAreaView style={styles.container}>
        <View style={styles.card}>
          <Image
            source={{ uri: 'https://s3-eu-west-1.amazonaws.com/tpd/logos/5e5446c37116b20001233bf2/0x0.png' }}
            style={styles.logo}
          />
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Start using the app with your new account</Text>
          <TextInput
            placeholder="Username"
            placeholderTextColor="#8a9bbd"
            onChangeText={setUsername}
            value={username}
            style={styles.input}
          />
          <TextInput
            placeholder="Password"
            placeholderTextColor="#8a9bbd"
            secureTextEntry
            onChangeText={setPassword}
            value={password}
            style={styles.input}
          />
          <TextInput
            placeholder="Confirm Password"
            placeholderTextColor="#8a9bbd"
            secureTextEntry
            onChangeText={setConfirmPassword}
            value={confirmPassword}
            style={styles.input}
          />
          <TouchableOpacity style={styles.button} onPress={handleSignUp}>
            <Text style={styles.buttonText}>Sign Up</Text>
          </TouchableOpacity>
          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Already have an account?</Text>
            <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
              <Text style={styles.footerLink}>Log in</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flexGrow: 1, backgroundColor: '#eef5ff' },
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  card: { backgroundColor: '#fff', borderRadius: 28, padding: 24, shadowColor: '#3b5bff', shadowOpacity: 0.08, shadowRadius: 20, shadowOffset: { width: 0, height: 12 }, elevation: 10 },
  logo: { width: 110, height: 110, alignSelf: 'center', marginBottom: 12 },
  title: { fontSize: 28, fontWeight: '800', color: '#1f2b4d', textAlign: 'center' },
  subtitle: { textAlign: 'center', color: '#6b7a99', marginTop: 8, marginBottom: 22 },
  input: { backgroundColor: '#f3f6ff', borderRadius: 16, padding: 14, marginBottom: 14, fontSize: 16, color: '#1f2b4d' },
  button: { backgroundColor: '#3b5bff', borderRadius: 16, paddingVertical: 16, alignItems: 'center', marginTop: 8 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  footerRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 22 },
  footerText: { color: '#6b7a99' },
  footerLink: { color: '#3b5bff', fontWeight: '700', marginLeft: 8 },
});
