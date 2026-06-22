import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, TextInput } from 'react-native';

export default function LeaveRequest() {
  const [reason, setReason] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [pendingRequests, setPendingRequests] = useState<any[]>([]);

  const handleCreateLeave = () => {
    if (!reason || !startDate || !endDate) {
      alert('Please fill in leave reason, start date and end date');
      return;
    }

    const newRequest = {
      id: Date.now(),
      reason,
      startDate,
      endDate,
    };

    setPendingRequests((prev) => [newRequest, ...prev]);
    alert(`Leave requested:\n${reason}\nFrom ${startDate} to ${endDate}`);
    setReason('');
    setStartDate('');
    setEndDate('');
  };

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <SafeAreaView style={styles.container}>
        <Text style={styles.heading}>Leave Request</Text>
        <Text style={styles.description}>Submit a leave request or review your current approvals.</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Leave</Text>
          <TextInput
            value={reason}
            onChangeText={setReason}
            placeholder="Reason for leave"
            placeholderTextColor="#9aa8d6"
            style={styles.input}
          />
        </View>

        <View style={styles.dateRow}>
          <View style={[styles.card, { flex: 1, marginRight: 8 }]}>
            <Text style={styles.label}>Start Date</Text>
            <TextInput
              value={startDate}
              onChangeText={setStartDate}
              placeholder="YYYY-MM-DD"
              placeholderTextColor="#9aa8d6"
              style={styles.input}
            />
          </View>
          <View style={[styles.card, { flex: 1, marginLeft: 8 }]}>
            <Text style={styles.label}>End Date</Text>
            <TextInput
              value={endDate}
              onChangeText={setEndDate}
              placeholder="YYYY-MM-DD"
              placeholderTextColor="#9aa8d6"
              style={styles.input}
            />
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Pending Request</Text>
          {pendingRequests.length === 0 ? (
            <Text style={styles.cardText}>No pending leave requests right now.</Text>
          ) : (
            pendingRequests.map((req) => (
              <View key={req.id} style={styles.requestItem}>
                <Text style={styles.requestReason}>{req.reason}</Text>
                <Text style={styles.requestDates}>From {req.startDate} to {req.endDate}</Text>
              </View>
            ))
          )}
        </View>
        <View style={styles.summaryRow}>
          <View style={[styles.summaryCard, styles.summaryPrimary]}>
            <Text style={styles.summaryLabel}>Available Days</Text>
            <Text style={styles.summaryValue}>12</Text>
          </View>
          <View style={[styles.summaryCard, styles.summarySecondary]}>
            <Text style={styles.summaryLabel}>Used Days</Text>
            <Text style={styles.summaryValue}>3</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.button} onPress={handleCreateLeave}>
          <Text style={styles.buttonText}>Create Leave Request</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flexGrow: 1, backgroundColor: '#eef5ff' },
  container: { flex: 1, padding: 20 },
  heading: { fontSize: 30, fontWeight: '800', color: '#1f2b4d', marginBottom: 10 },
  description: { color: '#6b7a99', fontSize: 15, marginBottom: 24 },
  card: { backgroundColor: '#fff', borderRadius: 24, padding: 20, marginBottom: 16, elevation: 6, shadowColor: '#4d6cff', shadowOpacity: 0.08, shadowRadius: 16, shadowOffset: { width: 0, height: 8 } },
  cardTitle: { fontSize: 18, fontWeight: '700', color: '#1f2b4d', marginBottom: 8 },
  cardText: { color: '#6b7a99', lineHeight: 22 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  summaryCard: { flex: 1, borderRadius: 20, padding: 18, marginRight: 12 },
  summaryPrimary: { backgroundColor: '#3b5bff' },
  summarySecondary: { backgroundColor: '#f0f5ff', marginRight: 0 },
  summaryLabel: { color: '#fff', fontSize: 13, marginBottom: 8 },
  summaryValue: { color: '#fff', fontSize: 28, fontWeight: '800' },
  button: { backgroundColor: '#ff6b6b', borderRadius: 18, paddingVertical: 16, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  label: { fontSize: 16, fontWeight: '700', color: '#1f2b4d', marginBottom: 8 },
  input: { backgroundColor: '#f3f6ff', borderRadius: 12, padding: 12, fontSize: 15, color: '#1f2b4d' },
  dateRow: { flexDirection: 'row' },
  requestItem: { backgroundColor: '#f7f9ff', padding: 12, borderRadius: 12, marginBottom: 10 },
  requestReason: { fontSize: 16, fontWeight: '700', color: '#1f2b4d', marginBottom: 6 },
  requestDates: { color: '#6b7a99' },
});
