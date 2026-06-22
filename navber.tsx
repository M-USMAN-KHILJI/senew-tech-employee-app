import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from './App';

type Props = NativeStackScreenProps<RootStackParamList, 'Dashboard'>;

interface NavbarProps {
  navigation: Props['navigation'];
  currentRoute: string;
}

export default function Navbar({ navigation, currentRoute }: NavbarProps) {
  const [activeTab, setActiveTab] = useState(currentRoute || 'Dashboard');

  const navItems = [
    {
      id: 'home',
      label: 'Home',
      icon: '🏠',
      route: 'Dashboard',
    },
    {
      id: 'task',
      label: 'Task',
      icon: '✓',
      route: 'Task',
    },
    {
      id: 'notification',
      label: 'Notification',
      icon: '🔔',
      route: 'Notifaction',
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: '👤',
      route: 'Profile',
    },
  ];

  const handleNavigation = (route: string) => {
    setActiveTab(route);
    navigation.navigate(route as never);
  };

  return (
    <View style={styles.container}>
      <View style={styles.navbar}>
        {navItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.navItem,
              activeTab === item.route && styles.activeNavItem,
            ]}
            onPress={() => handleNavigation(item.route)}
          >
            <View
              style={[
                styles.iconContainer,
                activeTab === item.route && styles.activeIconContainer,
              ]}
            >
              <Text style={styles.icon}>{item.icon}</Text>
            </View>
            <Text
              style={[
                styles.label,
                activeTab === item.route && styles.activeLabel,
              ]}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: -2 },
  },
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 70,
    paddingBottom: 8,
    backgroundColor: '#ffffff',
    borderRadius: 20,
  },
  navItem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 16,
    marginHorizontal: 6,
    transition: 'all 0.3s ease',
  },
  activeNavItem: {
    backgroundColor: 'rgba(59, 91, 255, 0.08)',
  },
  iconContainer: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    marginBottom: 4,
    backgroundColor: 'transparent',
  },
  activeIconContainer: {
    backgroundColor: 'rgba(59, 91, 255, 0.15)',
    borderWidth: 2,
    borderColor: '#3b5bff',
  },
  icon: {
    fontSize: 24,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#8a9bbd',
    marginTop: 4,
  },
  activeLabel: {
    color: '#3b5bff',
    fontWeight: '700',
  },
});
