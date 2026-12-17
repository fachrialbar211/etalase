import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { WARNA } from '@/constants/warna';

export function LayarMemuat({ pesan = 'Memuat data...' }) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={WARNA.utama} />
      <Text style={styles.teksMemuat}>{pesan}</Text>
    </View>
  );
}

export function LayarError({ pesan = 'Terjadi kesalahan saat memuat data.', onCobaLagi }) {
  return (
    <View style={styles.container}>
      <Text style={styles.judulError}>Gagal Memuat</Text>
      <Text style={styles.pesanError}>{pesan}</Text>
      {onCobaLagi && (
        <Pressable style={styles.tombolCobaLagi} onPress={onCobaLagi}>
          <Text style={styles.teksTombol}>Coba Lagi</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: WARNA.latar,
    gap: 12,
  },
  teksMemuat: {
    fontSize: 14,
    color: WARNA.teksRedup,
  },
  judulError: {
    fontSize: 18,
    fontWeight: 'bold',
    color: WARNA.teks,
  },
  pesanError: {
    fontSize: 14,
    color: WARNA.teksRedup,
    textAlign: 'center',
  },
  tombolCobaLagi: {
    marginTop: 8,
    backgroundColor: WARNA.utama,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  teksTombol: {
    color: WARNA.kartu,
    fontSize: 14,
    fontWeight: 'bold',
  },
});
