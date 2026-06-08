import { useEffect, useRef } from 'react';
import { Animated, Dimensions, Easing, StyleSheet, Text, View } from 'react-native';

const { width } = Dimensions.get('window');

type Props = {
  onFinish: () => void;
};

export default function SplashScreen({ onFinish }: Props) {
  const logoScale   = useRef(new Animated.Value(0.6)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const tagOpacity  = useRef(new Animated.Value(0)).current;
  const barWidth    = useRef(new Animated.Value(0)).current;
  const screenOpacity = useRef(new Animated.Value(1)).current;
  const dot1 = useRef(new Animated.Value(0.3)).current;
  const dot2 = useRef(new Animated.Value(0.3)).current;
  const dot3 = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    // Guard: ensure onFinish is valid
    if (typeof onFinish !== 'function') {
      console.warn('SplashScreen: onFinish prop is not a function');
      return;
    }

    const makePulse = (dot: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(dot, { toValue: 1, duration: 400, useNativeDriver: true }),
          Animated.timing(dot, { toValue: 0.3, duration: 400, useNativeDriver: true }),
        ])
      );

    const d1 = makePulse(dot1, 0);
    const d2 = makePulse(dot2, 150);
    const d3 = makePulse(dot3, 300);
    d1.start();
    d2.start();
    d3.start();

    const sequence = Animated.sequence([
      Animated.parallel([
        Animated.spring(logoScale, { toValue: 1, tension: 60, friction: 8, useNativeDriver: true }),
        Animated.timing(logoOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
      ]),
      Animated.delay(200),
      Animated.timing(tagOpacity, { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.delay(300),
      Animated.timing(barWidth, {
        toValue: width - 80,
        duration: 1400,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: false,
      }),
      Animated.delay(300),
      Animated.timing(screenOpacity, { toValue: 0, duration: 400, useNativeDriver: true }),
    ]);

    sequence.start(({ finished }) => {
      d1.stop();
      d2.stop();
      d3.stop();
      if (finished) {
        onFinish();
      }
    });

    return () => {
      sequence.stop();
      d1.stop();
      d2.stop();
      d3.stop();
    };
  }, []);

  return (
    <Animated.View style={[styles.container, { opacity: screenOpacity }]}>
      <View style={styles.circleTopRight} />
      <View style={styles.circleBottomLeft} />

      <Animated.View
        style={[
          styles.logoWrap,
          { opacity: logoOpacity, transform: [{ scale: logoScale }] },
        ]}
      >
        <View style={styles.logoBox}>
          <Text style={styles.logoIcon}>🏠</Text>
        </View>
        <Text style={styles.appName}>AI Home Inspector</Text>
      </Animated.View>

      <Animated.Text style={[styles.tagline, { opacity: tagOpacity }]}>
        Smart diagnostics for your property
      </Animated.Text>

      <View style={styles.dotsRow}>
        <Animated.View style={[styles.dot, { opacity: dot1 }]} />
        <Animated.View style={[styles.dot, { opacity: dot2 }]} />
        <Animated.View style={[styles.dot, { opacity: dot3 }]} />
      </View>

      <View style={styles.barTrack}>
        <Animated.View style={[styles.barFill, { width: barWidth }]} />
      </View>
      <Text style={styles.loadingText}>Initializing inspection engine...</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, backgroundColor: '#020617',
    alignItems: 'center', justifyContent: 'center',
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 999,
  },
  circleTopRight: {
    position: 'absolute', top: -60, right: -60,
    width: 220, height: 220, borderRadius: 110,
    backgroundColor: 'rgba(37,99,235,0.12)',
  },
  circleBottomLeft: {
    position: 'absolute', bottom: -80, left: -80,
    width: 280, height: 280, borderRadius: 140,
    backgroundColor: 'rgba(37,99,235,0.08)',
  },
  logoWrap: { alignItems: 'center', marginBottom: 20 },
  logoBox: {
    width: 90, height: 90, borderRadius: 28,
    backgroundColor: '#1e3a8a', alignItems: 'center', justifyContent: 'center',
    marginBottom: 18, borderWidth: 1.5, borderColor: '#2563eb',
  },
  logoIcon:  { fontSize: 42 },
  appName:   { fontSize: 26, fontWeight: '900', color: '#ffffff', letterSpacing: 0.5 },
  tagline:   { fontSize: 15, color: '#93c5fd', fontWeight: '600', marginBottom: 40 },
  dotsRow:   { flexDirection: 'row', gap: 8, marginBottom: 40 },
  dot:       { width: 8, height: 8, borderRadius: 4, backgroundColor: '#2563eb' },
  barTrack:  {
    width: width - 80, height: 4, borderRadius: 2,
    backgroundColor: '#1e293b', overflow: 'hidden', marginBottom: 12,
  },
  barFill:   { height: 4, borderRadius: 2, backgroundColor: '#2563eb' },
  loadingText: { fontSize: 12, color: '#475569', fontWeight: '600', letterSpacing: 0.5 },
});