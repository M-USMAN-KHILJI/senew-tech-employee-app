import React from 'react';
import { ScrollView, View, Text, Image, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from './App';

type Props = NativeStackScreenProps<RootStackParamList, 'Dashboard'>;

export default function Dashboard({ navigation }: Props) {
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good Morning</Text>
            <Text style={styles.userName}>Usman</Text>
            <Text style={styles.role}>React Native Intern</Text>
          </View>
          <Image
            source={{ uri: 'https://www.illumination.com/wp-content/uploads/2019/11/Minions_Kevin2.png' }}
            style={styles.avatar}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Overview</Text>
          <View style={styles.row}>
            <TouchableOpacity style={styles.tile} onPress={() => navigation.navigate('Attendance')}>
              <Text style={styles.tileTitle}>Attendance</Text>
              <Text style={styles.tileSubtitle}>Mark daily</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.tile} onPress={() => navigation.navigate('PandingTask')}>
              <Text style={styles.tileTitle}>Pending</Text>
              <Text style={styles.tileSubtitle}>View tasks</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.row}>
            <TouchableOpacity style={styles.tile} onPress={() => navigation.navigate('Balance')}>
              <Text style={styles.tileTitle}>Balance</Text>
              <Text style={styles.tileSubtitle}>Leave days</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.tile} onPress={() => navigation.navigate('Notifaction')}>
              <Text style={styles.tileTitle}>Notifications</Text>
              <Text style={styles.tileSubtitle}>Alerts</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.row}>
            <TouchableOpacity style={styles.smallTile} onPress={() => navigation.navigate('Task')}>
              <Text style={styles.smallTileText}>Tasks</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.smallTile} onPress={() => navigation.navigate('LeaveRequest')}>
              <Text style={styles.smallTileText}>Leave</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.row}>
            <TouchableOpacity style={styles.smallTile} onPress={() => navigation.navigate('Profile')}>
              <Text style={styles.smallTileText}>Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.smallTile, styles.smallTileAlt]} onPress={() => navigation.navigate('Attendance')}>
              <Text style={styles.smallTileText}>Check In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { backgroundColor: '#eef5ff' },
  content: { paddingBottom: 30 , marginTop : 80 },
  safeArea: { paddingHorizontal: 20, paddingTop: 20 },
  header: {
    backgroundColor: '#3b5bff',
    borderRadius: 24,
    padding: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    elevation: 8,
  },
  greeting: { color: '#d6e1ff', fontSize: 16, marginBottom: 8 },
  userName: { color: '#fff', fontSize: 28, fontWeight: '800' },
  role: { color: '#d6e1ff', fontSize: 14 },
  avatar: { width: 84, height: 84, borderRadius: 24, borderWidth: 2, borderColor: '#fff' },
  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1f2b4d', marginBottom: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  tile: {
    backgroundColor: '#fff',
    width: '48%',
    borderRadius: 20,
    padding: 18,
    elevation: 6,
    shadowColor: '#4d6cff',
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
  },
  tileTitle: { fontSize: 16, fontWeight: '700', color: '#1f2b4d', marginBottom: 8 },
  tileSubtitle: { fontSize: 13, color: '#6b7a99' },
  smallTile: {
    backgroundColor: '#fff',
    width: '48%',
    borderRadius: 18,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#4d6cff',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
  },
  smallTileAlt: { backgroundColor: '#f0f5ff' },
  smallTileText: { color: '#1f2b4d', fontSize: 16, fontWeight: '700' },
});
