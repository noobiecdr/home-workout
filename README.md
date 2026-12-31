# HOME WORKOUT

Aplikasi web responsif dan fondasi Android (Capacitor).

## Menjalankan versi web di Windows
1. Install Node.js LTS.
2. Buka PowerShell di folder project.
3. Jalankan `npm.cmd install`
4. Jalankan `npm.cmd run dev`
5. Buka `http://127.0.0.1:1421/`

## Build web
`npm.cmd run build`

## Menyiapkan Android
1. Install Android Studio dan Android SDK yang kompatibel.
2. Jalankan `npm.cmd install`
3. Jalankan `npm.cmd run build`
4. Jalankan `npx.cmd cap add android` (sekali saja).
5. Jalankan `npm.cmd run android:sync`
6. Jalankan `npm.cmd run android:open`, lalu build APK dari Android Studio.

## Catatan
- Data program dan sesi disimpan lokal di browser/perangkat via localStorage.
- Web app bisa di-install sebagai PWA dari browser yang mendukung.
- APK belum dibangun; Android Studio/SDK diperlukan untuk menghasilkan APK.
- Ilustrasi tubuh hanya menunjukkan area latihan, bukan prediksi perubahan bentuk tubuh.
- Gerakan di dalam aplikasi adalah contoh umum. Sesuaikan dengan kemampuan, gunakan teknik yang aman, dan istirahat bila perlu.
