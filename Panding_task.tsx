import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

export default function PandingTask() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Pending Tasks</Text>
      <View style={styles.card}>
        <Text style={styles.itemTitle}>Task 1</Text>
        <Text style={styles.itemText}>Complete the onboarding form.</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.itemTitle}>Task 2</Text>
        <Text style={styles.itemText}>Submit timesheet.</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.itemTitle}>Task 3</Text>
        <Text style={styles.itemText}>Update attendance status.</Text>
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
