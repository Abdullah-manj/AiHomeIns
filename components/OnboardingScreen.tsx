import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');

const SLIDES = [
  {
    icon: '📸',
    title: 'Snap a Photo',
    description:
      'Take a picture of any room, wall, ceiling, or area of concern in your home.',
    accent: '#2563eb',
    bg: '#eff6ff',
  },
  {
    icon: '🤖',
    title: 'AI Analysis',
    description:
      'Our AI engine detects cracks, leakage, paint damage and other defects automatically.',
    accent: '#0891b2',
    bg: '#ecfeff',
  },
  {
    icon: '📋',
    title: 'Instant Report',
    description:
      'Get a detailed inspection report with severity rating, cost estimate, and repair suggestions.',
    accent: '#7c3aed',
    bg: '#f5f3ff',
  },
  {
    icon: '📍',
    title: 'Local Cost Guide',
    description:
      'See real repair cost ranges for Gujranwala, Lahore, and Islamabad — no guessing.',
    accent: '#059669',
    bg: '#ecfdf5',
  },
];

type Props = {
  onFinish: () => void;
};

export default function OnboardingScreen({ onFinish }: Props) {
  const [current, setCurrent] = useState(0);
  const slideAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const goTo = (index: number) => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 180,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: -30,
        duration: 180,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setCurrent(index);
      slideAnim.setValue(30);
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 220,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 220,
          useNativeDriver: true,
        }),
      ]).start();
    });
  };

  const handleNext = () => {
    if (current < SLIDES.length - 1) {
      goTo(current + 1);
    } else {
      handleFinish();
    }
  };

  const handleFinish = async () => {
    await AsyncStorage.setItem('onboardingDone', 'true');
    onFinish();
  };

  const slide = SLIDES[current];

  return (
    <View style={styles.container}>
      {/* Skip button */}
      <TouchableOpacity style={styles.skipBtn} onPress={handleFinish}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      {/* Slide content */}
      <Animated.View
        style={[
          styles.slideWrap,
          {
            opacity: fadeAnim,
            transform: [{ translateX: slideAnim }],
          },
        ]}
      >
        <View style={[styles.iconCircle, { backgroundColor: slide.bg }]}>
          <Text style={styles.icon}>{slide.icon}</Text>
        </View>

        <Text style={styles.title}>{slide.title}</Text>
        <Text style={styles.description}>{slide.description}</Text>
      </Animated.View>

      {/* Dots */}
      <View style={styles.dotsRow}>
        {SLIDES.map((_, i) => (
          <TouchableOpacity key={i} onPress={() => goTo(i)}>
            <View
              style={[
                styles.dot,
                {
                  backgroundColor:
                    i === current ? slide.accent : '#e2e8f0',
                  width: i === current ? 24 : 8,
                },
              ]}
            />
          </TouchableOpacity>
        ))}
      </View>

      {/* Next / Get Started button */}
      <TouchableOpacity
        style={[styles.nextBtn, { backgroundColor: slide.accent }]}
        onPress={handleNext}
        activeOpacity={0.85}
      >
        <Text style={styles.nextText}>
          {current === SLIDES.length - 1 ? 'Get Started 🚀' : 'Next →'}
        </Text>
      </TouchableOpacity>

      {/* Step count */}
      <Text style={styles.stepCount}>
        {current + 1} / {SLIDES.length}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingBottom: 60,
  },
  skipBtn: {
    position: 'absolute',
    top: 56,
    right: 24,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f1f5f9',
  },
  skipText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#64748b',
  },
  slideWrap: {
    alignItems: 'center',
    marginBottom: 48,
    paddingHorizontal: 12,
  },
  iconCircle: {
    width: 130,
    height: 130,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  icon: {
    fontSize: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#0f172a',
    textAlign: 'center',
    marginBottom: 14,
  },
  description: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 24,
    fontWeight: '500',
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    marginBottom: 32,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  nextBtn: {
    paddingHorizontal: 48,
    paddingVertical: 16,
    borderRadius: 22,
    marginBottom: 16,
  },
  nextText: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: '900',
  },
  stepCount: {
    fontSize: 13,
    color: '#94a3b8',
    fontWeight: '600',
  },
});