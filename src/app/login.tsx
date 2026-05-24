import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';

type Role = 'relator' | 'mahasiswa';

export default function LoginScreen(): React.JSX.Element {
  const router = useRouter();

  const handleSelectRole = (role: Role): void => {
    if (role === 'relator') {
      router.replace('/relator/dashboard');
    } else {
      router.replace('/mahasiswa/dashboard');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a3a6c" />

      <View style={styles.header}>
        <View style={styles.iconWrapper}>
          <View style={styles.iconGrid}>
            <View style={styles.iconBlockTop} />
            <View style={styles.iconRow}>
              <View style={styles.iconBlockSmall} />
              <View style={styles.iconBlockSmall} />
            </View>
          </View>
        </View>
        <Text style={styles.welcomeTitle}>Selamat Datang</Text>
        <Text style={styles.welcomeSubtitle}>Pilih peran Anda untuk melanjutkan</Text>
      </View>

      <View style={styles.cardsContainer}>

        <TouchableOpacity
          style={styles.roleCard}
          onPress={() => handleSelectRole('relator')}
          activeOpacity={0.75}
        >
          <View style={styles.roleIconWrapper}>
            <Text style={styles.roleEmoji}>📋</Text>
          </View>
          <View style={styles.roleInfo}>
            <Text style={styles.roleName}>Relator Kelas</Text>
            <Text style={styles.roleDesc}>Konfirmasi kehadiran dosen di ruangan</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.roleCard}
          onPress={() => handleSelectRole('mahasiswa')}
          activeOpacity={0.75}
        >
          <View style={styles.roleIconWrapper}>
            <Text style={styles.roleEmoji}>🎓</Text>
          </View>
          <View style={styles.roleInfo}>
            <Text style={styles.roleName}>Mahasiswa</Text>
            <Text style={styles.roleDesc}>Lihat ketersediaan ruangan & status dosen</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },

  header: {
    backgroundColor: '#1a3a6c',
    paddingTop: 52,
    paddingBottom: 64,
    alignItems: 'center',
  },
  iconWrapper: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  iconGrid: {
    width: 30,
    height: 26,
    gap: 4,
  },
  iconBlockTop: {
    width: 30,
    height: 3,
    backgroundColor: '#5b80b8'
  },
  iconRow: {
    flexDirection: 'row',
    gap: 4,
    marginTop: 4,
  },
  iconBlockSmall: {
    width: 13,
    height: 11,
    backgroundColor: '#5b80b8',
  },
  welcomeTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  welcomeSubtitle: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 12,
    marginTop: 5,
  },

  cardsContainer: {
    paddingHorizontal: 16,
    marginTop: -36,
    gap: 10,
  },
  roleCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingVertical: 13,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 3,
  },
  roleIconWrapper: {
    width: 38,
    height: 38,
    backgroundColor: '#eef3fa',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roleEmoji: {
    fontSize: 18,
  },
  roleInfo: {
    flex: 1,
  },
  roleName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a3a6c',
  },
  roleDesc: {
    fontSize: 11,
    color: '#7a8a9b',
    marginTop: 2,
    lineHeight: 16,
  },
  chevron: {
    fontSize: 20,
    color: '#b0bec5',
    fontWeight: '300',
  },
});