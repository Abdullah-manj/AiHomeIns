import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import * as Print from 'expo-print';
import { router, useLocalSearchParams } from 'expo-router';
import * as Sharing from 'expo-sharing';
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

export default function ResultScreen() {
  const {
    imageUri,
    propertyType,
    propertySize,
    constructionYear,
    city,
    inspectionArea,
    detectedPropertyType,
    detectedInspectionArea,
    defectType,
    affectedComponents,
    severity,
    defects,
    estimatedCost,
    repairSuggestion,
    structuralCondition,
    safetyCondition,
    maintenanceUrgencyScore,
    energyEfficiencyImpact,
    repairUrgency,
    overallScore,
    rootCause,
    riskLevel,
  } = useLocalSearchParams<{
    imageUri?: string;
    propertyType?: string;
    propertySize?: string;
    constructionYear?: string;
    city?: string;
    inspectionArea?: string;
    detectedPropertyType?: string;
    detectedInspectionArea?: string;
    defectType?: string;
    affectedComponents?: string;
    severity?: string;
    defects?: string;
    estimatedCost?: string;
    repairSuggestion?: string;
    structuralCondition?: string;
    safetyCondition?: string;
    maintenanceUrgencyScore?: string;
    energyEfficiencyImpact?: string;
    repairUrgency?: string;
    overallScore?: string;
    rootCause?: string;
    riskLevel?: string;
  }>();

  const displayPropertyType = propertyType || detectedPropertyType || 'Residential Property';
  const displayPropertySize = propertySize || 'Not provided';
  const displayConstructionYear = constructionYear || 'Not provided';
  const displayCity = city || 'Not provided';
  const displayInspectionArea = inspectionArea || detectedInspectionArea || 'Unknown Area';
  const displayDefectType = defectType || 'Visible Property Defect';
  const displaySeverity = severity || 'Moderate';
  const displayRootCause = rootCause || 'Further inspection required';
  const displayRiskLevel = riskLevel || 'Medium';
  const displayEstimatedCost = estimatedCost || 'PKR 15,000 - 35,000';
  const displayRepairSuggestion =
    repairSuggestion ||
    'Recommended repair includes professional inspection, defect repair, surface preparation, and finishing work.';

  const displayStructuralCondition = structuralCondition || '80';
  const displaySafetyCondition = safetyCondition || '85';
  const displayMaintenanceUrgencyScore = maintenanceUrgencyScore || '70';
  const displayEnergyEfficiencyImpact = energyEfficiencyImpact || 'Medium';
  const displayRepairUrgency = repairUrgency || 'Medium';
  const displayOverallScore = overallScore || '82';

  const defectsList =
    defects && defects !== 'undefined'
      ? JSON.parse(defects)
      : ['Visible property defect detected'];

  const componentsList =
    affectedComponents && affectedComponents !== 'undefined'
      ? JSON.parse(affectedComponents)
      : ['Building Surface'];

  const saveReport = async () => {
    const newReport = {
      id: Date.now().toString(),
      imageUri,
      propertyType: displayPropertyType,
      propertySize: displayPropertySize,
      constructionYear: displayConstructionYear,
      city: displayCity,
      inspectionArea: displayInspectionArea,
      defectType: displayDefectType,
      rootCause: displayRootCause,
      riskLevel: displayRiskLevel,
      affectedComponents: componentsList,
      severity: displaySeverity,
      defects: defectsList,
      estimatedCost: displayEstimatedCost,
      repairSuggestion: displayRepairSuggestion,
      structuralCondition: displayStructuralCondition,
      safetyCondition: displaySafetyCondition,
      maintenanceUrgencyScore: displayMaintenanceUrgencyScore,
      energyEfficiencyImpact: displayEnergyEfficiencyImpact,
      repairUrgency: displayRepairUrgency,
      overallScore: displayOverallScore,
      date: new Date().toLocaleDateString(),
    };

    const oldReports = await AsyncStorage.getItem('homeInspectionReports');
    const reports = oldReports ? JSON.parse(oldReports) : [];

    reports.unshift(newReport);
    await AsyncStorage.setItem('homeInspectionReports', JSON.stringify(reports));
const oldNotifications = await AsyncStorage.getItem('homeInspectionNotifications');
const notifications = oldNotifications ? JSON.parse(oldNotifications) : [];

notifications.unshift({
  id: Date.now().toString(),
  title:
    displaySeverity === 'Severe'
      ? 'Critical Property Issue'
      : displaySeverity === 'Moderate'
      ? 'Property Repair Recommended'
      : 'Inspection Completed',

  message: defectsList?.[0] || 'Property inspection completed.',

  severity: displaySeverity,

  time: new Date().toLocaleString(),

  read: false,
});

await AsyncStorage.setItem(
  'homeInspectionNotifications',
  JSON.stringify(notifications)
);
    Alert.alert('Saved', 'Home inspection report saved successfully.');
  };

  const generatePDF = async () => {
    const defectsHtml = defectsList.map((item: string) => `<li>${item}</li>`).join('');
    const componentsHtml = componentsList.map((item: string) => `<li>${item}</li>`).join('');

    const html = `
      <html>
      <head>
        <style>
          body { font-family: Arial; padding: 30px; color: #111827; }
          h1 { color: #2563eb; text-align: center; }
          .section {
            margin-top: 18px;
            padding: 12px;
            border: 1px solid #d1d5db;
            border-radius: 8px;
          }
          .section h2 { margin-top: 0; color: #1e40af; }
          .score { font-size: 24px; font-weight: bold; color: #2563eb; }
          .footer { margin-top: 25px; font-size: 12px; color: #6b7280; }
        </style>
      </head>

      <body>
        <h1>AI Home Inspector Report</h1>
        <p><strong>Generated Date:</strong> ${new Date().toLocaleDateString()}</p>

        <div class="section">
          <h2>Property Information</h2>
          <p><strong>Property Type:</strong> ${displayPropertyType}</p>
          <p><strong>Property Size:</strong> ${displayPropertySize}</p>
          <p><strong>Construction Year:</strong> ${displayConstructionYear}</p>
          <p><strong>City / Area:</strong> ${displayCity}</p>
          <p><strong>Inspection Area:</strong> ${displayInspectionArea}</p>
        </div>

        <div class="section">
          <h2>Inspection Scores</h2>
          <p>Structural Condition: ${displayStructuralCondition}/100</p>
          <p>Safety Condition: ${displaySafetyCondition}/100</p>
          <p>Maintenance Urgency Score: ${displayMaintenanceUrgencyScore}/100</p>
          <p>Energy Efficiency Impact: ${displayEnergyEfficiencyImpact}</p>
          <p>Repair Urgency: ${displayRepairUrgency}</p>
          <p class="score">Overall Property Score: ${displayOverallScore}/100</p>
        </div>

        <div class="section">
          <h2>Defect Assessment</h2>
          <p><strong>Defect Type:</strong> ${displayDefectType}</p>
          <p><strong>Root Cause:</strong> ${displayRootCause}</p>
          <p><strong>Risk Level:</strong> ${displayRiskLevel}</p>
          <p><strong>Severity:</strong> ${displaySeverity}</p>
          <ul>${defectsHtml}</ul>
        </div>

        <div class="section">
          <h2>Affected Components</h2>
          <ul>${componentsHtml}</ul>
        </div>

        <div class="section">
          <h2>Estimated Repair Cost</h2>
          <p style="font-size:20px;"><strong>${displayEstimatedCost}</strong></p>
        </div>

        <div class="section">
          <h2>Repair Recommendation</h2>
          <p>${displayRepairSuggestion}</p>
        </div>

        <div class="section">
          <h2>Inspection Note</h2>
          <p>
            This report is generated using AI-assisted visual property inspection.
            Final repair cost may vary based on site visit, material quality,
            labor rates, and professional inspection.
          </p>
        </div>

        <div class="footer">
          Generated by AI Home Inspector. This report is AI-assisted and should not replace certified structural, electrical, or plumbing inspection.
        </div>
      </body>
      </html>
    `;

    const file = await Print.printToFileAsync({ html });

    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(file.uri);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={22} color="#0f172a" />
          </TouchableOpacity>

          <View>
            <Text style={styles.title}>Inspection Report</Text>
            <Text style={styles.subtitle}>AI property diagnostic result</Text>
          </View>
        </View>

        {imageUri && <Image source={{ uri: imageUri }} style={styles.propertyImage} />}

        <LinearGradient colors={['#0f172a', '#1d4ed8']} style={styles.scoreCard}>
          <Text style={styles.scoreLabel}>Overall Property Score</Text>
          <Text style={styles.scoreValue}>{displayOverallScore}/100</Text>
          <Text style={styles.scoreText}>
            Severity: {displaySeverity} • Risk: {displayRiskLevel}
          </Text>
        </LinearGradient>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Property Information</Text>
          <Text style={styles.cardValue}>Type: {displayPropertyType}</Text>
          <Text style={styles.cardValue}>Size: {displayPropertySize}</Text>
          <Text style={styles.cardValue}>Construction Year: {displayConstructionYear}</Text>
          <Text style={styles.cardValue}>City: {displayCity}</Text>
          <Text style={styles.cardValue}>Inspection Area: {displayInspectionArea}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Inspection Scores</Text>
          <Text style={styles.cardValue}>Structural Condition: {displayStructuralCondition}/100</Text>
          <Text style={styles.cardValue}>Safety Condition: {displaySafetyCondition}/100</Text>
          <Text style={styles.cardValue}>Maintenance Urgency: {displayMaintenanceUrgencyScore}/100</Text>
          <Text style={styles.cardValue}>Energy Efficiency Impact: {displayEnergyEfficiencyImpact}</Text>
          <Text style={styles.cardValue}>Repair Urgency: {displayRepairUrgency}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Defect Assessment</Text>
          <Text style={styles.cardValue}>Defect Type: {displayDefectType}</Text>
          <Text style={styles.cardValue}>Root Cause: {displayRootCause}</Text>
          <Text style={styles.cardValue}>Risk Level: {displayRiskLevel}</Text>
          <Text style={styles.cardValue}>Severity: {displaySeverity}</Text>

          {defectsList.map((item: string, index: number) => (
            <View key={index} style={styles.listItem}>
              <Ionicons name="alert-circle-outline" size={20} color="#2563eb" />
              <Text style={styles.listText}>{item}</Text>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Affected Components</Text>
          {componentsList.map((item: string, index: number) => (
            <Text key={index} style={styles.cardValue}>• {item}</Text>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Estimated Repair Cost</Text>
          <Text style={styles.price}>{displayEstimatedCost}</Text>
          <Text style={styles.note}>Estimate may vary depending on property condition and local labor rates.</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Repair Suggestion</Text>
          <Text style={styles.paragraph}>{displayRepairSuggestion}</Text>
        </View>

        <TouchableOpacity style={styles.primaryButton} onPress={saveReport}>
          <Text style={styles.primaryText}>Save Report</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton} onPress={generatePDF}>
          <Text style={styles.secondaryText}>Generate PDF</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f4f7fb' },
  container: { padding: 22, paddingBottom: 40 },
  header: {
    marginTop: 18,
    marginBottom: 22,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  backButton: {
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  title: { fontSize: 28, fontWeight: '900', color: '#0f172a' },
  subtitle: {
    marginTop: 3,
    fontSize: 14,
    color: '#64748b',
    fontWeight: '600',
  },
  propertyImage: {
    width: '100%',
    height: 220,
    borderRadius: 26,
    marginBottom: 18,
  },
  scoreCard: {
    borderRadius: 30,
    padding: 24,
    marginBottom: 18,
  },
  scoreLabel: {
    color: '#bfdbfe',
    fontSize: 13,
    fontWeight: '800',
  },
  scoreValue: {
    marginTop: 8,
    color: '#ffffff',
    fontSize: 34,
    fontWeight: '900',
  },
  scoreText: {
    marginTop: 8,
    color: '#dbeafe',
    fontSize: 15,
    lineHeight: 22,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '900',
    color: '#0f172a',
    marginBottom: 10,
  },
  cardValue: {
    fontSize: 16,
    color: '#334155',
    fontWeight: '700',
    marginBottom: 6,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  listText: {
    fontSize: 15,
    color: '#334155',
    fontWeight: '600',
    flex: 1,
  },
  price: {
    fontSize: 25,
    fontWeight: '900',
    color: '#2563eb',
  },
  note: {
    marginTop: 8,
    fontSize: 13,
    lineHeight: 19,
    color: '#64748b',
  },
  paragraph: {
    fontSize: 15,
    lineHeight: 23,
    color: '#334155',
    fontWeight: '500',
  },
  primaryButton: {
    marginTop: 8,
    height: 60,
    borderRadius: 20,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '900',
  },
  secondaryButton: {
    marginTop: 12,
    height: 60,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  secondaryText: {
    color: '#0f172a',
    fontSize: 16,
    fontWeight: '900',
  },
});