import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  StatusBar,
} from 'react-native';
import { Slot } from 'expo-router';
import { RoomProvider } from './../context/RoomContext';
function SplashScreen({ onFinish }: { onFinish: () => void }): React.JSX.Element {
  const iconScale   = useRef(new Animated.Value(0.6)).current;
  const iconOpacity = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const textTY      = useRef(new Animated.Value(12)).current;
  const univOpacity = useRef(new Animated.Value(0)).current;
  const univTY      = useRef(new Animated.Value(12)).current;
  const dotsOpacity = useRef(new Animated.Value(0)).current;
  const dot1        = useRef(new Animated.Value(0.3)).current;
  const dot2        = useRef(new Animated.Value(0.3)).current;
  const dot3        = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.spring(iconScale,   { toValue: 1, friction: 5, tension: 100, useNativeDriver: false }),
        Animated.timing(iconOpacity, { toValue: 1, duration: 400, useNativeDriver: false }),
      ]),
      Animated.parallel([
        Animated.timing(textOpacity, { toValue: 1, duration: 400, useNativeDriver: false }),
        Animated.timing(textTY,      { toValue: 0, duration: 400, useNativeDriver: false }),
      ]),
      Animated.parallel([
        Animated.timing(univOpacity, { toValue: 1, duration: 350, useNativeDriver: false }),
        Animated.timing(univTY,      { toValue: 0, duration: 350, useNativeDriver: false }),
      ]),
      Animated.timing(dotsOpacity,   { toValue: 1, duration: 300, useNativeDriver: false }),
    ]).start();

    const pulse = (dot: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(dot, { toValue: 1,   duration: 400, useNativeDriver: false }),
          Animated.timing(dot, { toValue: 0.3, duration: 400, useNativeDriver: false }),
        ])
      );

    pulse(dot1, 0).start();
    pulse(dot2, 200).start();
    pulse(dot3, 400).start();

    const timer = setTimeout(() => onFinish(), 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={sp.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a3a6c" />
      <View style={sp.circleTopRight} />
      <View style={sp.circleBottomLeft} />

      <View style={sp.center}>
        <Animated.View style={[sp.iconWrapper, { opacity: iconOpacity, transform: [{ scale: iconScale }] }]}>
          <View style={sp.iconGrid}>
            <View style={sp.iconBar} />
            <View style={sp.iconRow}>
              <View style={sp.iconSquare} />
              <View style={sp.iconSquare} />
            </View>
          </View>
        </Animated.View>

        <Animated.Text style={[sp.appName, { opacity: textOpacity, transform: [{ translateY: textTY }] }]}>
          FIKTI Room
        </Animated.Text>

        <Animated.Text style={[sp.univName, { opacity: univOpacity, transform: [{ translateY: univTY }] }]}>
          Universitas Muhammadiyah Sumatera Utara
        </Animated.Text>

        <Animated.View style={[sp.dotsRow, { opacity: dotsOpacity }]}>
          <Animated.View style={[sp.dot, { opacity: dot1 }]} />
          <Animated.View style={[sp.dot, { opacity: dot2 }]} />
          <Animated.View style={[sp.dot, { opacity: dot3 }]} />
        </Animated.View>
      </View>
    </View>
  );
}

const sp = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a3a6c',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleTopRight: {
    position: 'absolute',
    top: -60,
    right: -60,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  circleBottomLeft: {
    position: 'absolute',
    bottom: -80,
    left: -60,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  center: {
    alignItems: 'center',
  },
  iconWrapper: {
    width: 80,
    height: 80,
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  iconGrid: {
    width: 44,
    height: 38,
    gap: 6,
  },
  iconBar: {
    width: 44,
    height: 6,
    backgroundColor: '#ffffff',
  },
  iconRow: {
    flexDirection: 'row',
    gap: 6,
  },
  iconSquare: {
    width: 19,
    height: 19,
    backgroundColor: '#ffffff',
  },
  appName: {
    color: '#ffffff',
    fontSize: 26,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  univName: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12,
    marginTop: 8,
    textAlign: 'center',
    paddingHorizontal: 32,
    lineHeight: 18,
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 48,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ffffff',
  },
});

export default function Layout(): React.JSX.Element {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <RoomProvider>
      {showSplash ? (
        <SplashScreen onFinish={() => setShowSplash(false)} />
      ) : (
        <Slot />
      )}
    </RoomProvider>
  );
}