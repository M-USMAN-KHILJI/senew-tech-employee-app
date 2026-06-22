import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, Image, StyleSheet, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from './App';

type Props = NativeStackScreenProps<RootStackParamList, 'createProfile'>;

export default function CreateProfile({ navigation }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('');
  const [phone, setPhone] = useState('');

  const handleSave = () => {
    if (!name || !email || !department || !phone) {
      alert('Please fill in all fields');
      return;
    }

    const save = async () => {
      try {
        const profile = { name, email, department, phone };
        await AsyncStorage.setItem('userProfile', JSON.stringify(profile));
        alert('Profile saved');
        setName('');
        setEmail('');
        setDepartment('');
        setPhone('');
        navigation.navigate('Profile');
      } catch (e) {
        console.error('Failed to save profile', e);
        alert('Failed to save profile');
      }
    };

    save();
  };

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <SafeAreaView style={styles.container}>
        <View style={styles.card}>
          <Image
            source={{ uri: 'https://www.gravatar.com/avatar/?d=mp' }}
            style={styles.avatar}
          />
          <Text style={styles.heading}>Create Profile</Text>
          <View style={styles.formGroup}>
            <Text style={styles.label}>Name</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Enter your name"
              placeholderTextColor="#8a9bbd"
              style={styles.input}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              keyboardType="email-address"
              placeholderTextColor="#8a9bbd"
              style={styles.input}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Department</Text>
            <TextInput
              value={department}
              onChangeText={setDepartment}
              placeholder="Enter your department"
              placeholderTextColor="#8a9bbd"
              style={styles.input}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Phone</Text>
            <TextInput
              value={phone}
              onChangeText={setPhone}
              placeholder="Enter phone number"
              keyboardType="phone-pad"
              placeholderTextColor="#8a9bbd"
              style={styles.input}
            />
          </View>

          <TouchableOpacity style={styles.button} onPress={handleSave}>
            <Text style={styles.buttonText}>Save</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flexGrow: 1, backgroundColor: '#eef5ff' },
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  card: { backgroundColor: '#fff', borderRadius: 24, padding: 24, elevation: 8, shadowColor: '#3b5bff', shadowOpacity: 0.1, shadowRadius: 20, shadowOffset: { width: 0, height: 12 } },
  avatar: { width: 100, height: 100, borderRadius: 50, alignSelf: 'center', marginBottom: 18 },
  heading: { fontSize: 26, fontWeight: '800', color: '#1f2b4d', textAlign: 'center', marginBottom: 18 },
  formGroup: { marginBottom: 18 },
  label: { fontSize: 16, fontWeight: '700', color: '#1f2b4d', marginBottom: 10 },
  input: { backgroundColor: '#f3f6ff', borderRadius: 16, padding: 14, fontSize: 16, color: '#1f2b4d' },
  button: { backgroundColor: '#3b5bff', borderRadius: 16, paddingVertical: 16, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});