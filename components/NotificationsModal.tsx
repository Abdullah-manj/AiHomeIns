import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import {
    Modal,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

type Notification = {
  id: string;
  title: string;
  message: string;
  severity: string;
  time: string;
  read: boolean;
};

export default function NotificationsModal({
  visible,
  onClose,
}: {
  visible: boolean;
  onClose: () => void;
}) {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const loadNotifications = async () => {
    const saved = await AsyncStorage.getItem('homeInspectionNotifications');
    setNotifications(saved ? JSON.parse(saved) : []);
  };

  const clearNotifications = async () => {
    await AsyncStorage.removeItem('homeInspectionNotifications');
    setNotifications([]);
  };

  const markAllRead = async () => {
    const updated = notifications.map((item) => ({
      ...item,
      read: true,
    }));

    setNotifications(updated);
    await AsyncStorage.setItem('homeInspectionNotifications', JSON.stringify(updated));
  };

  useEffect(() => {
    if (visible) {
      loadNotifications();
      markAllRead();
    }
  }, [visible]);

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <SafeAreaView style={styles.modalBox}>
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>Notifications</Text>
              <Text style={styles.subtitle}>Inspection alerts and updates</Text>
            </View>

            <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
              <Ionicons name="close" size={22} color="#0f172a" />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {notifications.length === 0 ? (
              <View style={styles.emptyCard}>
                <Ionicons name="notifications-outline" size={46} color="#2563eb" />
                <Text style={styles.emptyTitle}>No notifications yet</Text>
                <Text style={styles.emptyText}>
                  Inspection alerts will appear here after you save property reports.
                </Text>
              </View>
            ) : (
              notifications.map((item) => (
                <View key={item.id} style={styles.notificationCard}>
                  <View style={styles.iconBox}>
                    <Ionicons
                      name={
                        item.severity === 'Severe'
                          ? 'warning-outline'
                          : item.severity === 'Moderate'
                          ? 'alert-circle-outline'
                          : 'checkmark-circle-outline'
                      }
                      size={24}
                      color={
                        item.severity === 'Severe'
                          ? '#dc2626'
                          : item.severity === 'Moderate'
                          ? '#f59e0b'
                          : '#22c55e'
                      }
                    />
                  </View>

                  <View style={{ flex: 1 }}>
                    <Text style={styles.notificationTitle}>{item.title}</Text>
                    <Text style={styles.notificationMessage}>{item.message}</Text>
                    <Text style={styles.notificationTime}>{item.time}</Text>
                  </View>
                </View>
              ))
            )}

            {notifications.length > 0 && (
              <TouchableOpacity style={styles.clearBtn} onPress={clearNotifications}>
                <Text style={styles.clearText}>Clear Notifications</Text>
              </TouchableOpacity>
            )}
          </ScrollView>
        </SafeAreaView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.35)',
    justifyContent: 'flex-end',
  },
  modalBox: {
    backgroundColor: '#f4f7fb',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 22,
    maxHeight: '78%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  title: {
    fontSize: 26,
    fontWeight: '900',
    color: '#0f172a',
  },
  subtitle: {
    marginTop: 4,
    fontSize: 14,
    color: '#64748b',
    fontWeight: '600',
  },
  closeBtn: {
    width: 44,
    height: 44,
    borderRadius: 16,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  emptyCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 28,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  emptyTitle: {
    marginTop: 14,
    fontSize: 19,
    fontWeight: '900',
    color: '#0f172a',
  },
  emptyText: {
    marginTop: 6,
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 21,
  },
  notificationCard: {
    backgroundColor: '#ffffff',
    borderRadius: 22,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    gap: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 16,
    backgroundColor: '#f8fafc',
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationTitle: {
    fontSize: 15,
    fontWeight: '900',
    color: '#0f172a',
  },
  notificationMessage: {
    marginTop: 4,
    fontSize: 13,
    lineHeight: 19,
    color: '#475569',
    fontWeight: '600',
  },
  notificationTime: {
    marginTop: 6,
    fontSize: 11,
    color: '#94a3b8',
    fontWeight: '700',
  },
  clearBtn: {
    marginTop: 8,
    backgroundColor: '#fee2e2',
    paddingVertical: 14,
    borderRadius: 18,
    alignItems: 'center',
  },
  clearText: {
    color: '#dc2626',
    fontWeight: '900',
  },
});