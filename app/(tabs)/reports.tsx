import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
    Alert,
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

type Report = {
  id: string;
  imageUri?: string;
  propertyType?: string;
  propertySize?: string;
  constructionYear?: string;
  city?: string;
  inspectionArea?: string;
  defectType?: string;
  affectedComponents?: string[];
  severity?: string;
  defects?: string[];
  estimatedCost?: string;
  repairSuggestion?: string;
  structuralCondition?: string;
  safetyCondition?: string;
  maintenanceUrgencyScore?: string;
  energyEfficiencyImpact?: string;
  repairUrgency?: string;
  overallScore?: string;
  date?: string;
};

export default function ReportsScreen() {
  const [reports, setReports] = useState<Report[]>([]);

  const loadReports = async () => {
    const savedReports = await AsyncStorage.getItem('homeInspectionReports');
    setReports(savedReports ? JSON.parse(savedReports) : []);
  };

  const deleteReport = (id: string) => {
    Alert.alert('Delete Report', 'Are you sure you want to delete this report?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          const updatedReports = reports.filter((report) => report.id !== id);
          setReports(updatedReports);
          await AsyncStorage.setItem('homeInspectionReports', JSON.stringify(updatedReports));
        },
      },
    ]);
  };

  const clearAllReports = () => {
    Alert.alert('Clear All Reports', 'This will delete all saved home inspection reports.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Clear All',
        style: 'destructive',
        onPress: async () => {
          setReports([]);
          await AsyncStorage.removeItem('homeInspectionReports');
        },
      },
    ]);
  };

  useFocusEffect(
    useCallback(() => {
      loadReports();
    }, [])
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.container}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>Inspection Reports</Text>
          <Text style={styles.subtitle}>Saved residential property diagnostic reports.</Text>

          {reports.length > 0 && (
            <TouchableOpacity style={styles.clearButton} onPress={clearAllReports}>
              <Text style={styles.clearText}>Clear All Reports</Text>
            </TouchableOpacity>
          )}
        </View>

        {reports.length === 0 ? (
          <View style={styles.emptyCard}>
            <Ionicons name="document-text-outline" size={54} color="#2563eb" />
            <Text style={styles.emptyTitle}>No reports saved</Text>
            <Text style={styles.emptyText}>
              Analyze a property image and save the report. It will appear here.
            </Text>
          </View>
        ) : (
          reports.map((report) => (
            <View key={report.id} style={styles.reportWrapper}>
              <TouchableOpacity
                style={styles.reportCard}
                onPress={() =>
                  router.push({
                    pathname: '/result' as any,
                    params: {
                      imageUri: report.imageUri,
                      propertyType: report.propertyType,
                      propertySize: report.propertySize,
                      constructionYear: report.constructionYear,
                      city: report.city,
                      inspectionArea: report.inspectionArea,
                      defectType: report.defectType,
                      affectedComponents: JSON.stringify(report.affectedComponents || []),
                      severity: report.severity,
                      defects: JSON.stringify(report.defects || []),
                      estimatedCost: report.estimatedCost,
                      repairSuggestion: report.repairSuggestion,
                      structuralCondition: report.structuralCondition,
                      safetyCondition: report.safetyCondition,
                      maintenanceUrgencyScore: report.maintenanceUrgencyScore,
                      energyEfficiencyImpact: report.energyEfficiencyImpact,
                      repairUrgency: report.repairUrgency,
                      overallScore: report.overallScore,
                    },
                  })
                }
              >
                {report.imageUri ? (
                  <Image source={{ uri: report.imageUri }} style={styles.reportImage} />
                ) : (
                  <View style={styles.imagePlaceholder}>
                    <Ionicons name="home-outline" size={32} color="#2563eb" />
                  </View>
                )}

                <View style={styles.reportInfo}>
                  <Text style={styles.propertyType}>
                    {report.propertyType || 'Residential Property'}
                  </Text>

                  <Text style={styles.date}>{report.date || 'N/A'}</Text>

                  <Text style={styles.severity}>
                    Severity: {report.severity || 'Moderate'}
                  </Text>

                  <Text style={styles.city}>
                    City: {report.city || 'Not provided'}
                  </Text>

                  <Text style={styles.defectText}>
                    {report.defects?.[0] || report.defectType || 'Inspection details available'}
                  </Text>

                  <Text style={styles.cost}>
                    {report.estimatedCost || 'PKR estimate not available'}
                  </Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity style={styles.deleteButton} onPress={() => deleteReport(report.id)}>
                <Ionicons name="trash-outline" size={18} color="#ef4444" />
                <Text style={styles.deleteText}>Delete</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f4f7fb' },
  container: {
  paddingHorizontal: 22,
  paddingTop: 50,
  paddingBottom: 95,
},
  headerRow: {
    marginBottom: 4,
  },
  title: {
    fontSize: 30,
    fontWeight: '900',
    color: '#0f172a',
  },
  subtitle: {
    marginTop: 6,
    fontSize: 15,
    color: '#64748b',
    fontWeight: '600',
    lineHeight: 21,
  },
  clearButton: {
    marginTop: 14,
    backgroundColor: '#fee2e2',
    paddingVertical: 12,
    borderRadius: 16,
    alignItems: 'center',
  },
  clearText: {
    color: '#dc2626',
    fontWeight: '900',
  },
  emptyCard: {
    marginTop: 40,
    backgroundColor: '#ffffff',
    borderRadius: 28,
    padding: 30,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  emptyTitle: {
    marginTop: 14,
    fontSize: 20,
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
  reportWrapper: {
    marginTop: 18,
  },
  reportCard: {
    backgroundColor: '#ffffff',
    borderRadius: 22,
    padding: 12,
    flexDirection: 'row',
    gap: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    alignItems: 'center',
  },
  reportImage: {
    width: 72,
    height: 72,
    borderRadius: 16,
  },
  imagePlaceholder: {
    width: 72,
    height: 72,
    borderRadius: 16,
    backgroundColor: '#eff6ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  reportInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  propertyType: {
    fontSize: 14,
    fontWeight: '900',
    color: '#0f172a',
  },
  date: {
    marginTop: 2,
    fontSize: 11,
    fontWeight: '700',
    color: '#94a3b8',
  },
  severity: {
    marginTop: 6,
    fontSize: 13,
    fontWeight: '800',
    color: '#2563eb',
  },
  city: {
    marginTop: 3,
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
  },
  defectText: {
    marginTop: 4,
    fontSize: 13,
    color: '#64748b',
  },
  cost: {
    marginTop: 6,
    fontSize: 13,
    fontWeight: '900',
    color: '#0f172a',
  },
  deleteButton: {
    marginTop: 8,
    alignSelf: 'stretch',
    backgroundColor: '#fff1f2',
    paddingVertical: 9,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  deleteText: {
    color: '#ef4444',
    fontWeight: '900',
    fontSize: 13,
  },
});