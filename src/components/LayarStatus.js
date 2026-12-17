import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WARNA } from '@/constants/warna';

export function LayarMemuat() {
  return (
    <View style={styles.tengah}>
      <ActivityIndicator size="large" color={WARNA.utama} />
      <Text style={styles.teksMemuat}>Memuat data...</Text>
    </View>
  );
}

export function LayarError({ pesan, onCobaLagi }) {
  return (
    <View style={styles.tengah}>
      <Ionicons name="cloud-offline-outline" size={56} color={WARNA.favorit ?? WARNA.utama} />
      <Text style={styles.judulError}>Gagal Memuat Data</Text>
      <Text style={styles.pesanError}>{pesan}</Text>
      {onCobaLagi && (
        <Pressable style={styles.tombolCobaLagi} onPress={onCobaLagi}>
          <Ionicons name="refresh" size={18} color={WARNA.kartu} />
          <Text style={styles.teksTombol}>Coba Lagi</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  tengah: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: WARNA.latar,
    gap: 10,
  },
  teksMemuat: {
    fontSize: 14,
    color: WARNA.teksRedup,
    marginTop: 4,
  },
  judulError: {
    fontSize: 18,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginTop: 6,
  },
  pesanError: {
    fontSize: 14,
    color: WARNA.teksRedup,
    textAlign: 'center',
  },
  tombolCobaLagi: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: WARNA.utama,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
    marginTop: 8,
  },
  teksTombol: {
    color: WARNA.kartu,
    fontSize: 14,
    fontWeight: 'bold',
  },
});
