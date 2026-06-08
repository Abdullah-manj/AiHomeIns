import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import NotificationsModal from '../../components/NotificationsModal';

type Report = {
  overallScore?: string;
  repairUrgency?: string;
  id: string;
  imageUri?: string;
  propertyType?: string;
  inspectionArea?: string;
  city?: string;
  severity?: string;
  estimatedCost?: string;
  defects?: string[];
  repairSuggestion?: string;
};

type Notification = {
  id: string;
  title: string;
  message: string;
  severity: string;
  time: string;
  read: boolean;
};

const cities = ['Gujranwala', 'Lahore', 'Islamabad'];
const issues = ['Wall Crack', 'Leakage', 'Paint Damage'];

export default function HomeScreen() {
  const [showNotif, setShowNotif] = useState(false);
  const [reports, setReports] = useState<Report[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [city, setCity] = useState('Gujranwala');
  const [issue, setIssue] = useState('Leakage');

  const loadData = async () => {
    const savedReports = await AsyncStorage.getItem('homeInspectionReports');
    setReports(savedReports ? JSON.parse(savedReports) : []);

    const savedNotifications = await AsyncStorage.getItem('homeInspectionNotifications');
    setNotifications(savedNotifications ? JSON.parse(savedNotifications) : []);
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const latest = reports[0];
  const unreadCount = notifications.filter((item) => !item.read).length;

  const averageScore =
    reports.length > 0
      ? Math.round(
          reports.reduce((sum, report) => {
            return sum + Number(report.overallScore || 0);
          }, 0) / reports.length
        )
      : 0;

  const highRiskCount = reports.filter(
    (report) => report.severity === 'Severe' || report.repairUrgency === 'High'
  ).length;

  const getCostRange = () => {
    if (issue === 'Wall Crack') {
      return city === 'Islamabad'
        ? 'PKR 12,000 - 30,000'
        : city === 'Lahore'
        ? 'PKR 10,000 - 28,000'
        : 'PKR 8,000 - 24,000';
    }

    if (issue === 'Leakage') {
      return city === 'Islamabad'
        ? 'PKR 18,000 - 45,000'
        : city === 'Lahore'
        ? 'PKR 15,000 - 40,000'
        : 'PKR 12,000 - 35,000';
    }

    return city === 'Islamabad'
      ? 'PKR 10,000 - 25,000'
      : city === 'Lahore'
      ? 'PKR 8,000 - 22,000'
      : 'PKR 6,000 - 18,000';
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.container}>
        <View style={styles.headerRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>AI Home Inspector</Text>
            <Text style={styles.subtitle}>Residential property diagnostics dashboard</Text>
          </View>

          <TouchableOpacity style={styles.bellBtn} onPress={() => setShowNotif(true)}>
            <Ionicons name="notifications-outline" size={22} color="#0f172a" />

            {unreadCount > 0 && (
              <View style={styles.bellBadge}>
                <Text style={styles.bellBadgeText}>
                  {unreadCount > 9 ? '9+' : unreadCount}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        <LinearGradient colors={['#020617', '#0f172a', '#2563eb']} style={styles.hero}>
          <Text style={styles.heroLabel}>PROPERTY HEALTH SYSTEM</Text>
          <Text style={styles.heroTitle}>
            Detect visible home defects and generate inspection reports
          </Text>

          <TouchableOpacity
            style={styles.heroButton}
            onPress={() => router.push('/(tabs)/inspect' as any)}
          >
            <Text style={styles.heroButtonText}>Start Home Inspection</Text>
            <Ionicons name="scan-outline" size={19} color="#1d4ed8" />
          </TouchableOpacity>
        </LinearGradient>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{reports.length}</Text>
            <Text style={styles.statLabel}>Saved Reports</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
              {reports.length > 0 ? `${averageScore}/100` : 'N/A'}
            </Text>
            <Text style={styles.statLabel}>Avg Health Score</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{highRiskCount}</Text>
            <Text style={styles.statLabel}>High Risk Issues</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{latest?.severity || 'N/A'}</Text>
            <Text style={styles.statLabel}>Last Severity</Text>
          </View>
        </View>

        <Text style={styles.section}>Local Repair Cost Guide</Text>

        <View style={styles.guideCard}>
          <Text style={styles.cardTitle}>Select City</Text>

          <View style={styles.chipRow}>
            {cities.map((item) => (
              <TouchableOpacity
                key={item}
                style={city === item ? styles.activeChip : styles.chip}
                onPress={() => setCity(item)}
              >
                <Text style={city === item ? styles.activeChipText : styles.chipText}>
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.cardTitle}>Issue Type</Text>

          <View style={styles.chipRow}>
            {issues.map((item) => (
              <TouchableOpacity
                key={item}
                style={issue === item ? styles.activeChip : styles.chip}
                onPress={() => setIssue(item)}
              >
                <Text style={issue === item ? styles.activeChipText : styles.chipText}>
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.costBox}>
            <Text style={styles.costLabel}>Estimated Local Repair Range</Text>
            <Text style={styles.costValue}>{getCostRange()}</Text>
            <Text style={styles.costNote}>
              Suggested service: home repair contractor near {city}
            </Text>
          </View>
        </View>

        <Text style={styles.section}>Latest Inspection</Text>

        {latest ? (
          <TouchableOpacity
            style={styles.latestCard}
            onPress={() =>
              router.push({
                pathname: '/result' as any,
                params: {
                  imageUri: latest.imageUri,
                  propertyType: latest.propertyType,
                  inspectionArea: latest.inspectionArea,
                  city: latest.city,
                  severity: latest.severity,
                  defects: JSON.stringify(latest.defects || []),
                  estimatedCost: latest.estimatedCost,
                  repairSuggestion: latest.repairSuggestion,
                },
              })
            }
          >
            {latest.imageUri ? (
              <Image source={{ uri: latest.imageUri }} style={styles.latestImage} />
            ) : (
              <View style={styles.latestPlaceholder}>
                <Ionicons name="home-outline" size={28} color="#2563eb" />
              </View>
            )}

            <View style={{ flex: 1 }}>
              <Text style={styles.latestTitle}>
                {latest.propertyType || 'Property Report'}
              </Text>
              <Text style={styles.latestText}>
                Severity: {latest.severity || 'Moderate'}
              </Text>
              <Text style={styles.latestText}>
                {latest.estimatedCost || 'Cost not available'}
              </Text>
            </View>

            <Ionicons name="chevron-forward" size={22} color="#94a3b8" />
          </TouchableOpacity>
        ) : (
          <View style={styles.emptyCard}>
            <Ionicons name="document-text-outline" size={34} color="#2563eb" />
            <Text style={styles.emptyTitle}>No inspection yet</Text>
            <Text style={styles.emptyText}>
              Start an inspection to generate your first report.
            </Text>
          </View>
        )}
      </ScrollView>

      <NotificationsModal
        visible={showNotif}
        onClose={() => {
          setShowNotif(false);
          loadData();
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f4f7fb' },
  container: {
    paddingHorizontal: 22,
    paddingTop: 38,
    paddingBottom: 95,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  title: {
    marginTop: 12,
    fontSize: 30,
    fontWeight: '900',
    color: '#0f172a',
  },
  subtitle: {
    marginTop: 4,
    fontSize: 15,
    color: '#64748b',
    fontWeight: '600',
  },
  bellBtn: {
    marginTop: 10,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellBadge: {
    position: 'absolute',
    top: -3,
    right: -3,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#dc2626',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    borderWidth: 1.5,
    borderColor: '#f4f7fb',
  },
  bellBadgeText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '900',
  },
  hero: {
    marginTop: 24,
    borderRadius: 30,
    padding: 24,
  },
  heroLabel: {
    color: '#bfdbfe',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
  },
  heroTitle: {
    marginTop: 12,
    color: '#ffffff',
    fontSize: 25,
    lineHeight: 32,
    fontWeight: '900',
  },
  heroButton: {
    marginTop: 22,
    backgroundColor: '#ffffff',
    borderRadius: 18,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  heroButtonText: {
    color: '#1d4ed8',
    fontSize: 16,
    fontWeight: '900',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 18,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '900',
    color: '#0f172a',
  },
  statLabel: {
    marginTop: 4,
    fontSize: 13,
    color: '#64748b',
    fontWeight: '700',
  },
  section: {
    marginTop: 28,
    marginBottom: 14,
    fontSize: 20,
    fontWeight: '900',
    color: '#0f172a',
  },
  guideCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '900',
    color: '#0f172a',
    marginBottom: 10,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  chip: {
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 14,
  },
  activeChip: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 14,
  },
  chipText: {
    color: '#334155',
    fontWeight: '800',
    fontSize: 12,
  },
  activeChipText: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 12,
  },
  costBox: {
    backgroundColor: '#eff6ff',
    borderRadius: 18,
    padding: 16,
  },
  costLabel: {
    color: '#1d4ed8',
    fontSize: 13,
    fontWeight: '900',
  },
  costValue: {
    marginTop: 6,
    color: '#0f172a',
    fontSize: 22,
    fontWeight: '900',
  },
  costNote: {
    marginTop: 6,
    color: '#64748b',
    fontSize: 13,
    lineHeight: 19,
  },
  latestCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  latestImage: {
    width: 82,
    height: 82,
    borderRadius: 18,
  },
  latestPlaceholder: {
    width: 82,
    height: 82,
    borderRadius: 18,
    backgroundColor: '#eff6ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  latestTitle: {
    fontSize: 15,
    fontWeight: '900',
    color: '#0f172a',
  },
  latestText: {
    marginTop: 4,
    fontSize: 13,
    color: '#64748b',
    fontWeight: '700',
  },
  emptyCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  emptyTitle: {
    marginTop: 10,
    fontSize: 17,
    fontWeight: '900',
    color: '#0f172a',
  },
  emptyText: {
    marginTop: 4,
    fontSize: 13,
    color: '#64748b',
    textAlign: 'center',
  },
});