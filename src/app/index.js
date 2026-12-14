import { ScrollView, StyleSheet, Text, View } from 'react-native';
import KartuKontak from '@/components/KartuKontak';
import { WARNA } from '@/constants/warna';
import { DAFTAR_KONTAK } from '@/data/kontak';

export default function BerandaRelasi() {
  const kontakTerurut = [...DAFTAR_KONTAK].sort((a, b) =>
    a.firstName.localeCompare(b.firstName)
  );

  return (
    <ScrollView style={styles.layar} contentContainerStyle={styles.isi}>
      <Text style={styles.sapaan}>Buku alamat & jaringan</Text>
      <Text style={styles.judul}>Daftar Relasi</Text>

      <View style={styles.daftar}>
        {kontakTerurut.map((kontak) => (
          <KartuKontak key={kontak.id} kontak={kontak} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
    backgroundColor: WARNA.latar,
  },
  isi: {
    padding: 16,
  },
  sapaan: {
    fontSize: 14,
    color: WARNA.teksRedup,
  },
  judul: {
    fontSize: 22,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginTop: 4,
    marginBottom: 16,
  },
  daftar: {
    flexDirection: 'column',
  },
});