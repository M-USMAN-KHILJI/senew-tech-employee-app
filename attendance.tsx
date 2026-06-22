 import React, { useState } from 'react';
 import { View, Text, Pressable, StyleSheet, TextInput, ScrollView } from 'react-native';

export default function Attendance() {
  const [date, setDate] = useState('2026-06-19');
  const [status, setStatus] = useState('Present');
  const [notes, setNotes] = useState('');
  const [checkInTime, setCheckInTime] = useState('09:15 AM');
  const [checkOutTime, setCheckOutTime] = useState('Not checked out yet');

  const getCurrentTime = () => {
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    const minutesStr = minutes < 10 ? '0' + minutes : minutes;
    return `${hours}:${minutesStr} ${ampm}`;
  };

  const handleSaveAttendance = () => {
    if (status === 'CheckIn') {
      setCheckInTime(getCurrentTime());
      alert(`✓ Checked in at ${getCurrentTime()}`);
    } else if (status === 'CheckOut') {
      setCheckOutTime(getCurrentTime());
      alert(`✓ Checked out at ${getCurrentTime()}`);
    }
  };




  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Attendance</Text>
      <Text style={styles.description}>Track your daily attendance with quick actions and notes.</Text>

      <View style={styles.cardRow}>
        <View style={styles.metricCard}>
          <Text style={styles.metricLabel}>Today</Text>
          <Text style={styles.metricValue}>{date}</Text>
        </View>
        <View style={[styles.metricCard, styles.metricCardAccent]}>
          <Text style={styles.metricLabel}>Status</Text>
          <Text style={styles.metricValue}>{status}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Select status</Text>
        <View style={styles.statusRow}>
          {['CheckIn', 'CheckOut'].map((option) => (
            <Pressable
              key={option}
              onPress={() => setStatus(option)}
              style={[styles.statusButton, status === option && styles.statusSelected]}
            >
              <Text style={[styles.statusText, status === option && styles.statusTextSelected]}>{option}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.todayStatusCard}>
        <Text style={styles.todayStatusTitle}>Today's Status</Text>
        <View style={styles.timeRow}>
          <View style={styles.timeBlock}>
            <Text style={styles.timeLabel}>Check In</Text>
            <Text style={styles.timeValue}>{checkInTime}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.timeBlock}>
            <Text style={styles.timeLabel}>Check Out</Text>
            <Text style={[styles.timeValue, checkOutTime === 'Not checked out yet' && styles.timeValueInactive]}>
              {checkOutTime}
            </Text>
          </View>
        </View>
      </View>



      <Pressable style={styles.saveButton} onPress={handleSaveAttendance}>
        <Text style={styles.saveButtonText}>Save Attendance</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#eef5ff', minHeight: '100%' },
  heading: { fontSize: 30, fontWeight: '800', color: '#1f2b4d', marginBottom: 8 },
  description: { color: '#6b7a99', marginBottom: 20 },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  metricCard: { flex: 1, backgroundColor: '#fff', borderRadius: 22, padding: 18, marginRight: 12, elevation: 4 },
  metricCardAccent: { backgroundColor: '#dfe7ff', marginRight: 0 },
  metricLabel: { color: '#6b7a99', marginBottom: 8 },
  metricValue: { fontSize: 20, fontWeight: '700', color: '#1f2b4d' },
  card: { backgroundColor: '#fff', borderRadius: 22, padding: 18, marginBottom: 16, elevation: 4 },
  label: { fontSize: 16, fontWeight: '700', color: '#1f2b4d', marginBottom: 12 },
  input: { backgroundColor: '#f5f8ff', borderRadius: 16, padding: 14, fontSize: 16, color: '#1f2b4d' },
  statusRow: { flexDirection: 'row', justifyContent: 'space-between' },
  statusButton: { flex: 1, backgroundColor: '#eef5ff', borderRadius: 14, paddingVertical: 14, marginRight: 10, alignItems: 'center' },
  statusSelected: { backgroundColor: '#3b5bff' },
  statusText: { color: '#1f2b4d', fontWeight: '600' },
  statusTextSelected: { color: '#fff' },
  todayStatusCard: { backgroundColor: '#fff', borderRadius: 22, padding: 20, marginBottom: 16, elevation: 4 },
  todayStatusTitle: { fontSize: 18, fontWeight: '700', color: '#1f2b4d', marginBottom: 16 },
  timeRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  timeBlock: { flex: 1, alignItems: 'center' },
  timeLabel: { fontSize: 13, color: '#6b7a99', fontWeight: '600', marginBottom: 8 },
  timeValue: { fontSize: 24, fontWeight: '800', color: '#3b5bff' },
  timeValueInactive: { color: '#b8c5dd', fontSize: 14 },
  divider: { width: 1, height: 60, backgroundColor: '#eef5ff', marginHorizontal: 16 },
  saveButton: { backgroundColor: '#3b5bff', borderRadius: 18, paddingVertical: 16, alignItems: 'center', marginTop: 8 },
  saveButtonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});


