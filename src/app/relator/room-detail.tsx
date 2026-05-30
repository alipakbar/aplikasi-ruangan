import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Animated,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useRoomContext } from '../../context/RoomContext';

type ConfirmState = 'masuk' | 'tidak' | null;

export default function RoomDetailScreen(): React.JSX.Element {
  const router = useRouter();
  const { updateStatus } = useRoomContext();
  const params = useLocalSearchParams<{
    roomNumber:   string;
    status:       string;
    dosenName:    string;
    mataKuliah:   string;
    waktuMulai:   string;
    waktuSelesai: string;
  }>();

  const {
    roomNumber   = '601',
    status       = 'Menunggu',
    dosenName    = 'Dosen A',
    mataKuliah   = 'Pemrograman Web',
    waktuMulai   = '08:00',
    waktuSelesai = '09:40',
  } = params;

  const [confirmed, setConfirmed] = useState<ConfirmState>(null);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const toastAnim = useRef(new Animated.Value(0)).current;

  const displayStatus =
    confirmed === 'masuk' ? 'Dosen Masuk' :
    confirmed === 'tidak' ? 'Dosen Tidak Masuk' :
    status;

  const displayStatusColor =
    confirmed === 'masuk'  ? '#10B981' :
    confirmed === 'tidak'  ? '#EF4444' :
    status === 'Berlangsung' ? '#10B981' :
    status === 'Menunggu'    ? '#F59E0B' :
    status === 'Tidak Hadir' ? '#EF4444' : '#6B7280';

  const displayStatusIcon =
    confirmed === 'masuk'  ? '✓' :
    confirmed === 'tidak'  ? '✗' :
    status === 'Berlangsung' ? '▶' :
    status === 'Menunggu'    ? '⏱' :
    status === 'Tidak Hadir' ? '✗' : '—';

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setToastVisible(true);
    toastAnim.setValue(0);

    Animated.timing(toastAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: false,
    }).start();

    setTimeout(() => {
      Animated.timing(toastAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
      }).start(() => setToastVisible(false));
    }, 2000);
  };

  const handleDosenMasuk = () => {
    setConfirmed('masuk');
    updateStatus(roomNumber, 'aktif');
    setTimeout(() => showToast(`✓ Status Ruangan ${roomNumber} diperbarui: Dosen Masuk`), 50);
  };

  const handleDosenTidakMasuk = () => {
    setConfirmed('tidak');
    updateStatus(roomNumber, 'tidak_hadir');
    setTimeout(() => showToast(`✗ Status Ruangan ${roomNumber} diperbarui: Dosen Tidak Masuk`), 50);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#1a3a6c" />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.replace('/relator/dashboard')}
          style={styles.backButton}
        >
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Ruangan {roomNumber}</Text>
        <View style={styles.headerRight} />
      </View>

      <View style={styles.container}>

        <View style={styles.roomCard}>
          <Text style={styles.roomNumber}>{roomNumber}</Text>
          <View style={[
            styles.statusBadge,
            confirmed === 'masuk' && styles.statusBadgeMasuk,
            confirmed === 'tidak' && styles.statusBadgeTidak,
          ]}>
            <Text style={[styles.statusBadgeText, { color: displayStatusColor }]}>
              {displayStatusIcon} {displayStatus}
            </Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Dosen</Text>
            <Text style={styles.infoValue}>{dosenName}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Mata Kuliah</Text>
            <Text style={styles.infoValue}>{mataKuliah}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Waktu</Text>
            <Text style={styles.infoValue}>{waktuMulai} – {waktuSelesai}</Text>
          </View>
        </View>

        <View style={styles.confirmCard}>
          <Text style={styles.confirmTitle}>Konfirmasi Kehadiran</Text>

          <TouchableOpacity
            style={[
              styles.btnMasuk,
              confirmed === 'masuk' && styles.btnMasukConfirmed,
              confirmed === 'tidak' && styles.btnMasukDimmed,
            ]}
            onPress={handleDosenMasuk}
            activeOpacity={0.8}
            disabled={confirmed !== null}
          >
            <Text style={styles.btnMasukText}>✓ Dosen Masuk</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.btnTidak,
              confirmed === 'tidak' && styles.btnTidakConfirmed,
              confirmed === 'masuk' && styles.btnTidakDimmed,
            ]}
            onPress={handleDosenTidakMasuk}
            activeOpacity={0.8}
            disabled={confirmed !== null}
          >
            <Text style={[
              styles.btnTidakText,
              confirmed === 'masuk' && styles.btnTidakTextDimmed,
            ]}>
              ✗ Dosen Tidak Masuk
            </Text>
          </TouchableOpacity>
        </View>

      </View>

      {toastVisible && (
        <Animated.View
          style={[
            styles.toast,
            confirmed === 'masuk' ? styles.toastMasuk : styles.toastTidak,
            {
              opacity: toastAnim,
              transform: [{
                translateY: toastAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [20, 0],
                }),
              }],
            },
          ]}
        >
          <Text style={styles.toastText}>{toastMessage}</Text>
        </Animated.View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1a3a6c',
  },
  header: {
    backgroundColor: '#1a3a6c',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '300',
    lineHeight: 28,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  headerRight: {
    width: 36,
  },
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 24,
  },
  roomCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    alignItems: 'center',
    paddingVertical: 32,
    marginBottom: 16,
    boxShadow: '0px 4px 12px rgba(26, 58, 108, 0.08)',
    elevation: 4,
  },
  roomNumber: {
    fontSize: 64,
    fontWeight: '700',
    color: '#1a3a6c',
    letterSpacing: -2,
    lineHeight: 72,
  },
  statusBadge: {
    marginTop: 10,
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 20,
    backgroundColor: '#FEF3C7',
  },
  statusBadgeMasuk: {
    backgroundColor: '#D1FAE5',
  },
  statusBadgeTidak: {
    backgroundColor: '#FEE2E2',
  },
  statusBadgeText: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 4,
    marginBottom: 16,
    boxShadow: '0px 4px 12px rgba(26, 58, 108, 0.08)',
    elevation: 4,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
  },
  infoLabel: {
    fontSize: 13,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 14,
    color: '#1a3a6c',
    fontWeight: '600',
    textAlign: 'right',
    flexShrink: 1,
    marginLeft: 12,
  },
  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
  },
  confirmCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    boxShadow: '0px 4px 12px rgba(26, 58, 108, 0.08)',
    elevation: 4,
  },
  confirmTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1a3a6c',
    marginBottom: 16,
    letterSpacing: 0.2,
  },
  btnMasuk: {
    backgroundColor: '#10B981',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    marginBottom: 10,
  },
  btnMasukConfirmed: {
    backgroundColor: '#059669',
  },
  btnMasukDimmed: {
    backgroundColor: '#A7F3D0',
  },
  btnMasukText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  btnTidak: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#EF4444',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
  },
  btnTidakConfirmed: {
    backgroundColor: '#FEE2E2',
    borderColor: '#EF4444',
  },
  btnTidakDimmed: {
    borderColor: '#FCA5A5',
    backgroundColor: '#FFFFFF',
  },
  btnTidakText: {
    color: '#EF4444',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  btnTidakTextDimmed: {
    color: '#FCA5A5',
  },
  toast: {
    position: 'absolute',
    bottom: 32,
    left: 20,
    right: 20,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 18,
    alignItems: 'center',
    elevation: 8,
  },
  toastMasuk: {
    backgroundColor: '#1a3a6c',
  },
  toastTidak: {
    backgroundColor: '#DC2626',
  },
  toastText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
    letterSpacing: 0.2,
  },
});