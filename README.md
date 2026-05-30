# FIKTI Room — Aplikasi Ketersediaan Ruangan

Aplikasi mobile untuk memantau status ruangan dan kehadiran dosen di lingkungan FIKTI UMSU.

## Teknologi

- **Framework**: React Native + Expo (Expo Router)
- **Bahasa**: TypeScript
- **Arsitektur**: MVVM

## Cara Menjalankan

### Prasyarat
- Node.js v18+
- npm atau yarn
- Expo Go (install di HP) atau emulator Android

### Langkah

```bash
# 1. Clone atau ekstrak project
cd APLIKASI-KETERSEDIAAN-RUANGAN

# 2. Install dependencies
npm install

# 3. Jalankan aplikasi
npx expo start
```

Scan QR code menggunakan aplikasi **Expo Go** di HP.

## Cara Build APK

```bash
# Install EAS CLI
npm install -g eas-cli

# Login akun Expo
eas login

# Build APK
eas build -p android --profile preview
```

## Fitur Aplikasi

| Fitur | Keterangan |
|---|---|
| Splash Screen | Animasi loading saat app dibuka |
| Login | Pilih peran: Relator Kelas atau Mahasiswa |
| Dashboard Relator | Melihat status semua ruangan per lantai |
| Detail Ruangan | Informasi dosen, mata kuliah, waktu |
| Konfirmasi Kehadiran | Relator dapat mengubah status dosen masuk/tidak |
| Toast Notifikasi | Konfirmasi perubahan status secara visual |


## Akun / Role

| Role | Akses |
|---|---|
| Relator Kelas | Konfirmasi kehadiran dosen di ruangan |
| Mahasiswa | Melihat ketersediaan ruangan & status dosen |

## Screenshot

Terlampir dalam folder `screenshots/`.