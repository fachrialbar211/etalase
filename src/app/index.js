import { useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import KartuKontak from '@/components/KartuKontak';
import { WARNA } from '@/constants/warna';
import { DAFTAR_KONTAK } from '@/data/kontak';

export default function BerandaRelasi() {
  const [penting, setPenting] = useState([]);
  const [kataKunci, setKataKunci] = useState('');

  function ubahPenting(id) {
    if (penting.includes(id)) {
      setPenting(penting.filter((idPenting) => idPenting !== id));
    } else {
      setPenting([...penting, id]);
    }
  }

  const kata = kataKunci.toLowerCase();

  const kontakTerurut = [...DAFTAR_KONTAK]
    .sort((a, b) => a.firstName.localeCompare(b.firstName))
    .filter((kontak) =>
      `${kontak.firstName} ${kontak.lastName}`.toLowerCase().includes(kata)
    );

  return (
    <View style={styles.layar}>
      <View style={styles.kepala}>
        <Text style={styles.sapaan}>Buku alamat & jaringan</Text>
        <Text style={styles.judul}>Daftar Relasi</Text>

        <View style={styles.kotakCari}>
          <Ionicons name="search" size={20} color={WARNA.teksRedup} />
          <TextInput
            style={styles.inputCari}
            placeholder="Cari kontak..."
            placeholderTextColor={WARNA.teksRedup}
            value={kataKunci}
            onChangeText={setKataKunci}
          />
          {kataKunci !== '' && (
            <Pressable onPress={() => setKataKunci('')} hitSlop={8}>
              <Ionicons
                name="close-circle"
                size={20}
                color={WARNA.teksRedup}
              />
            </Pressable>
          )}
        </View>

        <Text style={styles.jumlah}>{kontakTerurut.length} kontak ditemukan</Text>
      </View>

      <FlatList
        data={kontakTerurut}
        keyExtractor={(kontak) => kontak.id.toString()}
        contentContainerStyle={styles.isiDaftar}
        renderItem={({ item }) => (
          <KartuKontak
            kontak={item}
            penting={penting.includes(item.id)}
            onTekanPenting={() => ubahPenting(item.id)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.kosong}>
            <Ionicons name="search-outline" size={56} color={WARNA.garis} />
            <Text style={styles.judulKosong}>Kontak tidak ditemukan</Text>
            <Text style={styles.teksKosong}>
              Coba kata kunci lain untuk nama depan atau nama belakang.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
    backgroundColor: WARNA.latar,
  },
  kepala: {
    paddingHorizontal: 16,
    paddingTop: 16,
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
  kotakCari: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: WARNA.kartu,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: WARNA.garis,
    paddingHorizontal: 12,
  },
  inputCari: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 15,
    color: WARNA.teks,
  },
  jumlah: {
    fontSize: 13,
    color: WARNA.teksRedup,
    marginTop: 12,
    marginBottom: 12,
  },
  isiDaftar: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  kosong: {
    alignItems: 'center',
    paddingTop: 48,
    paddingHorizontal: 32,
  },
  judulKosong: {
    fontSize: 16,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginTop: 12,
  },
  teksKosong: {
    fontSize: 14,
    color: WARNA.teksRedup,
    textAlign: 'center',
    marginTop: 4,
  },
});