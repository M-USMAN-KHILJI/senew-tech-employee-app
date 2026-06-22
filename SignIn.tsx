import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, Image, StyleSheet, ScrollView, Linking } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from './App';

type Props = NativeStackScreenProps<RootStackParamList, 'SignIn'>;

export default function SignIn({ navigation }: Props) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (username === 'admin' && password === '1234') {
      navigation.navigate('Dashboard');
      return;
    }
    alert('Invalid credentials');
  };

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <SafeAreaView style={styles.container}>
        <View style={styles.card}>
          <Image
            source={{ uri: 'https://s3-eu-west-1.amazonaws.com/tpd/logos/5e5446c37116b20001233bf2/0x0.png' }}
            style={styles.logo}
          />
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to continue to your dashboard</Text>

          <TextInput
            placeholder="Username"
            onChangeText={setUsername}
            value={username}
            style={styles.input}
            placeholderTextColor="#8a9bbd"
          />
          <TextInput
            placeholder="Password"
            secureTextEntry
            onChangeText={setPassword}
            value={password}
            style={styles.input}
            placeholderTextColor="#8a9bbd"
          />

          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>

          <Text style={styles.orText}>Or sign in with</Text>
          <View style={styles.socialRow}>
            <TouchableOpacity style={styles.socialButton} onPress={() => { http :/www.google.com/} }>
              <Image source={{ uri: 'data:image/jpeg;base64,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' }} style={styles.socialIcon } />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialButton} onPress={() => {}}>
              <Image source={{ uri: 'data:image/png;base64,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' }} style={styles.socialIcon} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialButton} onPress={() => {}}>
              <Image source={{ uri: 'data:image/jpeg;base64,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' }} style={styles.socialIcon} />
            </TouchableOpacity>
          </View>

          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Don't have an account?</Text>
            <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
              <Text style={styles.footerLink}>Sign Up</Text>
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
  logo: { width: 120, height: 120, alignSelf: 'center', marginBottom: 10 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#1f2b4d', textAlign: 'center' },
  subtitle: { textAlign: 'center', color: '#6b7a99', marginTop: 8, marginBottom: 24 },
  input: { backgroundColor: '#f3f6ff', borderRadius: 16, padding: 14, marginBottom: 16, fontSize: 16, color: '#1f2b4d' },
  button: { backgroundColor: '#3b5bff', borderRadius: 16, paddingVertical: 16, alignItems: 'center', marginTop: 8 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  orText: { textAlign: 'center', color: '#8a9bbd', marginVertical: 18 },
  socialRow: { flexDirection: 'row', justifyContent: 'space-between' },
  socialButton: { width: 92, height: 52, backgroundColor: '#eef5ff', borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  socialIcon: { width: 100, height: 28, resizeMode: 'contain' },
  footerRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 22 },
  footerText: { color: '#6b7a99' },
  footerLink: { color: '#3b5bff', fontWeight: '700', marginLeft: 4 },
});

