import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from './App';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { ScreenStackHeaderBackButtonImage } from 'react-native-screens';

type Props = NativeStackScreenProps<RootStackParamList, 'Profile'>;

export default function Profile({ navigation }: Props) {
  const [name, setName] = useState('Usman');
  const [email, setEmail] = useState('usman@example.com');
  const [department, setDepartment] = useState('Development');
  const [phone, setPhone] = useState('');

  const loadProfile = async () => {
    try {
      const json = await AsyncStorage.getItem('userProfile');
      if (json) {
        const data = JSON.parse(json);
        setName(data.name || 'Usman');
        setEmail(data.email || 'usman@example.com');
        setDepartment(data.department || 'Development');
        setPhone(data.phone || '');
      }
    } catch (e) {
      console.error('Failed to load profile', e);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadProfile();
    }, [])
  );

  const createProfile = () => {
    navigation.navigate('createProfile');
  };

  return (
    <View style={styles.container}>
      <View style={styles.profileCard}>
        <Image
          source={{ uri: 'https://www.gravatar.com/avatar/?d=mp' }}
          style={styles.avatar}
        />
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.role}>React Native Intern</Text>
      </View>
      <View style={styles.infoCard}>
        <Text style={styles.label}>Email</Text>
        <Text style={styles.infoText}>{email}</Text>
      </View>
      <View style={styles.infoCard}>
        <Text style={styles.label}>Department</Text>
        <Text style={styles.infoText}>{department}</Text>
      </View>
      <View style={styles.infoCard}>
        <Text style={styles.label}>Phone</Text>
        <Text style={styles.infoText}>{phone || '—'}</Text>
      </View>


     <TouchableOpacity style = {{justifyContent : 'center' , alignItems : 'center' , marginTop : 20 }} onPress={createProfile}>
      <Text style={{backgroundColor : '#00ffff' , height : 40 , width : 350 , textAlign : 'center' , paddingTop : 10 , borderRadius : 20 , elevation : 5 }}>Create Profile</Text>

     </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#eef5ff', padding: 20 },
  profileCard: { backgroundColor: '#fff', borderRadius: 24, padding: 24, alignItems: 'center', elevation: 8, shadowColor: '#3b5bff', shadowOpacity: 0.1, shadowRadius: 18, shadowOffset: { width: 0, height: 10 }, marginBottom: 24 },
  avatar: { width: 110, height: 110, borderRadius: 56, marginBottom: 16 },
  name: { fontSize: 26, fontWeight: '800', color: '#1f2b4d' },
  role: { color: '#6b7a99', marginTop: 6 },
  infoCard: { backgroundColor: '#fff', borderRadius: 20, padding: 18, marginBottom: 14, elevation: 5 },
  label: { fontSize: 14, color: '#6b7a99', marginBottom: 6 },
  infoText: { fontSize: 16, fontWeight: '700', color: '#1f2b4d' },
});
