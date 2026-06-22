import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Balance() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Leave Balance</Text>
      <View style={styles.balanceCard}>
        <Text style={styles.amount}>12</Text>
        <Text style={styles.subtitle}>Days remaining</Text>
      </View>
      <View style={styles.rowCard}>
        <View style={styles.smallCard}>
          <Text style={styles.smallTitle}>Approved</Text>
          <Text style={styles.smallValue}>8</Text>
        </View>
        <View style={styles.smallCardAlt}>
          <Text style={styles.smallTitle}>Pending</Text>
          <Text style={styles.smallValue}>2</Text>
        </View>
      </View>
      <Text style={styles.note}>Use your leave balance wisely. Request time off before 7 days.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#eef5ff', padding: 20 },
  heading: { fontSize: 28, fontWeight: '800', color: '#1f2b4d', marginBottom: 18 },
  balanceCard: { backgroundColor: '#fff', borderRadius: 24, padding: 24, elevation: 8, shadowColor: '#3b5bff', shadowOpacity: 0.1, shadowRadius: 18, shadowOffset: { width: 0, height: 10 } },
  amount: { fontSize: 42, fontWeight: '900', color: '#3b5bff' },
  subtitle: { fontSize: 16, color: '#6b7a99', marginTop: 8 },
  rowCard: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 },
  smallCard: { flex: 1, backgroundColor: '#fff', borderRadius: 20, padding: 18, marginRight: 10, elevation: 5 },
  smallCardAlt: { flex: 1, backgroundColor: '#dfe7ff', borderRadius: 20, padding: 18, elevation: 5 },
  smallTitle: { color: '#6b7a99', marginBottom: 8 },
  smallValue: { fontSize: 24, fontWeight: '800', color: '#1f2b4d' },
  note: { color: '#6b7a99', marginTop: 24, lineHeight: 22 },
});
