import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from './App';

type Props = NativeStackScreenProps<RootStackParamList, 'Notifaction'>;

export default function Notifaction({ navigation }: Props) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Notifications</Text>
      <View style={styles.card}>
        <Text style={styles.itemTitle}>Welcome</Text>
        <Text style={styles.itemText}>You have successfully logged in.</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.itemTitle}>Profile Updated</Text>
        <Text style={styles.itemText}>Your profile changes were saved.</Text>
      </View>
      <View style={styles.card}> 
        <Text style={styles.itemTitle}>App Tips</Text>
        <Text style={styles.itemText}>Tap dashboard cards for quick access.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#eef5ff' },
  heading: { fontSize: 28, fontWeight: '800', color: '#1f2b4d', marginBottom: 18 },
  card: { backgroundColor: '#fff', borderRadius: 20, padding: 18, marginBottom: 14, elevation: 6, shadowColor: '#4d6cff', shadowOpacity: 0.08, shadowRadius: 16, shadowOffset: { width: 0, height: 8 } },
  itemTitle: { fontSize: 16, fontWeight: '700', color: '#1f2b4d', marginBottom: 8 },
  itemText: { color: '#6b7a99', lineHeight: 22 },
});
