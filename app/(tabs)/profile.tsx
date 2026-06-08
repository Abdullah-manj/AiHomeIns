import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.container}>
        <LinearGradient colors={['#020617', '#0f172a', '#2563eb']} style={styles.headerCard}>
          <View style={styles.logoCircle}>
            <Ionicons name="home-outline" size={46} color="#ffffff" />
          </View>

          <Text style={styles.appName}>AI Home Inspector</Text>
          <Text style={styles.tagline}>AI-Powered Autonomous Residential Property Diagnostics System</Text>
        </LinearGradient>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>About Project</Text>
          <Text style={styles.paragraph}>
            AI Home Inspector is a mobile-based property inspection system that uses artificial intelligence to analyze residential property images, identify visible defects, estimate repair urgency, and generate structured inspection reports.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Project Features</Text>

          <Feature icon="camera-outline" text="Camera and gallery based property image inspection" />
          <Feature icon="sparkles-outline" text="AI-powered defect classification using Groq vision model" />
          <Feature icon="alert-circle-outline" text="Defect severity, risk level, and repair urgency assessment" />
          <Feature icon="cash-outline" text="Estimated repair cost in Pakistani Rupees" />
          <Feature icon="document-text-outline" text="Professional PDF inspection report generation" />
          <Feature icon="archive-outline" text="Saved inspection history using local storage" />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Inspection Categories</Text>

          <Badge text="Wall Cracks" />
          <Badge text="Water Seepage" />
          <Badge text="Roof Leakage" />
          <Badge text="Dampness" />
          <Badge text="Mold Growth" />
          <Badge text="Paint Peeling" />
          <Badge text="Tile Damage" />
          <Badge text="Electrical Risk" />
          <Badge text="Plumbing Issue" />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Technology Stack</Text>

          <Info label="Framework" value="React Native Expo" />
          <Info label="AI Model" value="Groq Vision API" />
          <Info label="Storage" value="AsyncStorage" />
          <Info label="Reports" value="Expo Print + Sharing" />
          <Info label="Platform" value="Android / Mobile" />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>SDG Alignment</Text>
          <Text style={styles.paragraph}>
            This project supports Sustainable Cities and Communities, Industry Innovation and Infrastructure, and Responsible Consumption by helping users detect property issues early and plan maintenance more responsibly.
          </Text>
        </View>

        <View style={styles.footerCard}>
          <Ionicons name="shield-checkmark-outline" size={26} color="#2563eb" />
          <Text style={styles.footerTitle}>AI-Assisted Inspection</Text>
          <Text style={styles.footerText}>
            Reports are generated using AI-assisted visual analysis and should be verified by certified professionals for structural, electrical, or plumbing decisions.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Feature({ icon, text }: { icon: any; text: string }) {
  return (
    <View style={styles.featureRow}>
      <View style={styles.featureIcon}>
        <Ionicons name={icon} size={20} color="#2563eb" />
      </View>
      <Text style={styles.featureText}>{text}</Text>
    </View>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

function Badge({ text }: { text: string }) {
  return (
    <View style={styles.badge}>
      <Text style={styles.badgeText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f4f7fb',
  },
  container: {
  paddingHorizontal: 22,
  paddingTop: 60,
  paddingBottom: 95,
},
  headerCard: {
    borderRadius: 32,
    padding: 26,
    alignItems: 'center',
    marginBottom: 30,
  },
  logoCircle: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  appName: {
    fontSize: 28,
    fontWeight: '900',
    color: '#ffffff',
    textAlign: 'center',
  },
  tagline: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 21,
    color: '#dbeafe',
    textAlign: 'center',
    fontWeight: '600',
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
    fontSize: 18,
    fontWeight: '900',
    color: '#0f172a',
    marginBottom: 12,
  },
  paragraph: {
    fontSize: 14,
    lineHeight: 22,
    color: '#475569',
    fontWeight: '600',
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  featureIcon: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: '#eff6ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: '#334155',
    fontWeight: '700',
  },
  badge: {
    backgroundColor: '#eff6ff',
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 14,
    marginBottom: 8,
    alignSelf: 'flex-start',
  },
  badgeText: {
    color: '#2563eb',
    fontSize: 13,
    fontWeight: '900',
  },
  infoRow: {
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    paddingVertical: 10,
  },
  infoLabel: {
    fontSize: 12,
    color: '#64748b',
    fontWeight: '800',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 15,
    color: '#0f172a',
    fontWeight: '900',
  },
  footerCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  footerTitle: {
    marginTop: 10,
    fontSize: 17,
    fontWeight: '900',
    color: '#0f172a',
  },
  footerText: {
    marginTop: 6,
    fontSize: 13,
    lineHeight: 20,
    color: '#64748b',
    textAlign: 'center',
    fontWeight: '600',
  },
});