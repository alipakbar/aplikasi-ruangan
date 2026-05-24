import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function MahasiswaDashboard(): React.JSX.Element {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Dashboard Mahasiswa</Text>
      <Text style={styles.sub}>Coming soon...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a3a6c',
  },
  sub: {
    fontSize: 13,
    color: '#7a8a9b',
    marginTop: 6,
  },
});