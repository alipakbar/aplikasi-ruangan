import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useRoomContext } from '../../context/RoomContext';

type RoomStatus = 'aktif' | 'menunggu' | 'kosong' | 'tidak_hadir';

type Room = {
  id: string;
  number: string;
  dosen: string;
  matkul: string;
  waktuMulai: string;
  waktuSelesai: string;
  status: RoomStatus;
};

type FloorKey = 'lantai6' | 'lantai7';

type FloorData = {
  label: string;
  rooms: Room[];
};

const floorData: Record<FloorKey, FloorData> = {
  lantai6: {
    label: 'Lantai 6',
    rooms: [
      { id: '601', number: '601', dosen: 'Dosen A', matkul: 'Pemrograman Web',       waktuMulai: '08:00', waktuSelesai: '09:40', status: 'aktif'       },
      { id: '602', number: '602', dosen: 'Dosen B', matkul: 'Basis Data',             waktuMulai: '10:00', waktuSelesai: '11:40', status: 'menunggu'    },
      { id: '603', number: '603', dosen: 'Dosen C', matkul: 'Jaringan Komputer',      waktuMulai: '13:00', waktuSelesai: '14:40', status: 'menunggu'    },
      { id: '604', number: '604', dosen: 'Dosen D', matkul: 'Kecerdasan Buatan',      waktuMulai: '08:00', waktuSelesai: '09:40', status: 'tidak_hadir' },
    ],
  },
  lantai7: {
    label: 'Lantai 7',
    rooms: [
      { id: '701', number: '701', dosen: 'Dosen A', matkul: 'Struktur Data',            waktuMulai: '08:00', waktuSelesai: '09:40', status: 'menunggu' },
      { id: '702', number: '702', dosen: 'Dosen B', matkul: 'Sistem Operasi',           waktuMulai: '10:00', waktuSelesai: '11:40', status: 'menunggu' },
      { id: '703', number: '703', dosen: '',         matkul: 'Tidak ada jadwal',         waktuMulai: '',      waktuSelesai: '',      status: 'kosong'   },
      { id: '704', number: '704', dosen: '',         matkul: 'Tidak ada jadwal',         waktuMulai: '',      waktuSelesai: '',      status: 'kosong'   },
      { id: '705', number: '705', dosen: 'Dosen C', matkul: 'Rekayasa Perangkat Lunak', waktuMulai: '13:00', waktuSelesai: '14:40', status: 'menunggu' },
      { id: '706', number: '706', dosen: 'Dosen D', matkul: 'Keamanan Siber',           waktuMulai: '08:00', waktuSelesai: '09:40', status: 'menunggu' },
      { id: '707', number: '707', dosen: '',         matkul: 'Tidak ada jadwal',         waktuMulai: '',      waktuSelesai: '',      status: 'kosong'   },
      { id: '708', number: '708', dosen: '',         matkul: 'Tidak ada jadwal',         waktuMulai: '',      waktuSelesai: '',      status: 'kosong'   },
    ],
  },
};

const statusConfig: Record<RoomStatus, { label: string; color: string; bg: string; dot: string }> = {
  aktif:       { label: '✓ DOSEN MASUK',       color: '#1a6e3c', bg: '#ecfef3', dot: '#27ae60' },
  menunggu:    { label: '⏱ MENUNGGU',          color: '#ffb62d', bg: '#fff5e7', dot: '#f0ad4e' },
  kosong:      { label: '— KOSONG',             color: '#5a6a7a', bg: '#e8edf2', dot: '#b0bec5' },
  tidak_hadir: { label: '✗ DOSEN TIDAK MASUK',  color: '#8b1a1a', bg: '#fef1f1', dot: '#e74c3c' },
};

const statusLabelMap: Record<RoomStatus, string> = {
  aktif:       'Berlangsung',
  menunggu:    'Menunggu',
  kosong:      'Kosong',
  tidak_hadir: 'Tidak Hadir',
};

export default function RelatorDashboard(): React.JSX.Element {
  const router = useRouter();
  const { statusMap } = useRoomContext();
  const [activeFloor, setActiveFloor] = useState<FloorKey>('lantai6');

  const allRooms = Object.values(floorData).flatMap((f) =>
    f.rooms.map((r) => ({
      ...r,
      status: (statusMap[r.id] ?? r.status) as RoomStatus,
    }))
  );

  const countStatus = (s: RoomStatus): number => allRooms.filter((r) => r.status === s).length;

  const totalAktif    = countStatus('aktif');
  const totalMenunggu = countStatus('menunggu');
  const totalKosong   = countStatus('kosong');

  const currentRooms = floorData[activeFloor].rooms.map((r) => ({
    ...r,
    status: (statusMap[r.id] ?? r.status) as RoomStatus,
  }));

  const handleRoomPress = (room: Room) => {
    if (room.status === 'kosong') return;
    router.replace({
      pathname: '/relator/room-detail',
      params: {
        roomNumber:   room.number,
        status:       statusLabelMap[room.status],
        dosenName:    room.dosen,
        mataKuliah:   room.matkul,
        waktuMulai:   room.waktuMulai,
        waktuSelesai: room.waktuSelesai,
      },
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a3a6c" />

      <View style={styles.header}>
        <View>
          <Text style={styles.headerRole}>RELATOR KELAS</Text>
          <Text style={styles.headerTitle}>FIKTI UMSU</Text>
        </View>
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => router.replace('/login')}
          activeOpacity={0.75}
        >
          <Text style={styles.logoutText}>Keluar</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>

        <View style={styles.statsRow}>
          <View style={[styles.statCard, { borderLeftColor: '#27ae60' }]}>
            <Text style={styles.statNumber}>{totalAktif}</Text>
            <Text style={styles.statLabel}>AKTIF</Text>
          </View>
          <View style={[styles.statCard, { borderLeftColor: '#f0ad4e' }]}>
            <Text style={styles.statNumber}>{totalMenunggu}</Text>
            <Text style={styles.statLabel}>MENUNGGU</Text>
          </View>
          <View style={[styles.statCard, { borderLeftColor: '#b0bec5' }]}>
            <Text style={styles.statNumber}>{totalKosong}</Text>
            <Text style={styles.statLabel}>KOSONG</Text>
          </View>
        </View>

        <View style={styles.tabRow}>
          {(['lantai6', 'lantai7'] as FloorKey[]).map((key) => (
            <TouchableOpacity
              key={key}
              style={[styles.tab, activeFloor === key && styles.tabActive]}
              onPress={() => setActiveFloor(key)}
              activeOpacity={0.8}
            >
              <Text style={[styles.tabText, activeFloor === key && styles.tabTextActive]}>
                {floorData[key].label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.grid}>
          {currentRooms.map((room) => {
            const cfg = statusConfig[room.status];
            const isKosong = room.status === 'kosong';

            return (
              <TouchableOpacity
                key={room.id}
                style={[styles.roomCard, isKosong && styles.roomCardDisabled]}
                onPress={() => handleRoomPress(room)}
                activeOpacity={isKosong ? 1 : 0.75}
              >
                <View style={styles.roomHeader}>
                  <Text style={styles.roomNumber}>{room.number}</Text>
                  <View style={[styles.statusDot, { backgroundColor: cfg.dot }]} />
                </View>

                {isKosong ? (
                  <Text style={styles.roomEmpty}>Tidak ada jadwal</Text>
                ) : (
                  <>
                    <Text style={styles.roomDosen}>{room.dosen}</Text>
                    <Text style={styles.roomMatkul}>{room.matkul}</Text>
                  </>
                )}

                <View style={[styles.statusBadge, { backgroundColor: cfg.bg }]}>
                  <Text style={[styles.statusText, { color: cfg.color }]}>{cfg.label}</Text>
                </View>

                {!isKosong && <Text style={styles.arrowIndicator}>›</Text>}
              </TouchableOpacity>
            );
          })}
        </View>

      </ScrollView>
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
    paddingTop: 20,
    paddingBottom: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerRole: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 2,
  },
  logoutBtn: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  logoutText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  body: {
    padding: 16,
    paddingBottom: 40,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    flexDirection: 'column',
    alignItems: 'flex-start',
    borderLeftWidth: 4,
    boxShadow: '0px 1px 4px rgba(0, 0, 0, 0.06)',
    elevation: 2,
  },
  statNumber: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1a3a6c',
    lineHeight: 30,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#7a8a9b',
    letterSpacing: 0.4,
    marginTop: 2,
  },
  tabRow: {
    flexDirection: 'row',
    backgroundColor: '#e2e8ef',
    borderRadius: 10,
    padding: 3,
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: '#1a3a6c',
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#7a8a9b',
  },
  tabTextActive: {
    color: '#ffffff',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  roomCard: {
    width: '47%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    boxShadow: '0px 1px 6px rgba(0, 0, 0, 0.06)',
    elevation: 2,
    position: 'relative',
  },
  roomCardDisabled: {
    opacity: 0.6,
  },
  roomHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  roomNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a3a6c',
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  roomDosen: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1a3a6c',
  },
  roomMatkul: {
    fontSize: 11,
    color: '#7a8a9b',
    marginTop: 2,
    marginBottom: 10,
    lineHeight: 15,
  },
  roomEmpty: {
    fontSize: 11,
    color: '#b0bec5',
    fontStyle: 'italic',
    marginBottom: 10,
  },
  statusBadge: {
    borderRadius: 6,
    paddingVertical: 5,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  arrowIndicator: {
    position: 'absolute',
    bottom: 10,
    right: 12,
    fontSize: 16,
    color: '#b0bec5',
    fontWeight: '300',
  },
});