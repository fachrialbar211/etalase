import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import KartuKontak from '@/components/KartuKontak';
import { LayarError, LayarMemuat } from '@/components/LayarStatus';
import { WARNA } from '@/constants/warna';
import { ambilDaftarKontak } from '@/lib/api';

export default function BerandaRelasi() {
  const [kontak, setKontak] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [pesanError, setPesanError] = useState('');
  const [kataKunci, setKataKunci] = useState('');
  const [urutAz, setUrutAz] = useState(false);
  const [penandaIds, setPenandaIds] = useState([]);

  const muatData = useCallback(async () => {
    setMemuat(true);
    setPesanError('');
    try {
      const data = await ambilDaftarKontak();
      setKontak(Array.isArray(data) ? data : []);
    } catch (error) {
      setPesanError(error.message || 'Gagal mengambil daftar kontak dari server.');
    } finally {
      setMemuat(false);
    }
  }, []);

  useEffect(() => {
    muatData();
  }, [muatData]);

  function togglePenanda(id) {
    setPenandaIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  const daftarTampil = useMemo(() => {
    const query = kataKunci.trim().toLowerCase();
    let hasil = kontak.filter((item) => {
      if (!query) return true;
      const namaLengkap = `${item.firstName || ''} ${item.lastName || ''}`.toLowerCase();
      const email = (item.email || '').toLowerCase();
      const kota = (item.address?.city || '').toLowerCase();
      const jabatan = (item.company?.title || '').toLowerCase();
      const perusahaan = (item.company?.name || '').toLowerCase();
      return (
        namaLengkap.includes(query) ||
        email.includes(query) ||
        kota.includes(query) ||
        jabatan.includes(query) ||
        perusahaan.includes(query)
      );
    });

    if (urutAz) {
      hasil = [...hasil].sort((a, b) => {
        const namaA = `${a.firstName || ''} ${a.lastName || ''}`.trim();
        const namaB = `${b.firstName || ''} ${b.lastName || ''}`.trim();
        return namaA.localeCompare(namaB, 'id', { sensitivity: 'base' });
      });
    }

    return hasil;
  }, [kontak, kataKunci, urutAz]);

  if (memuat) {
    return <LayarMemuat pesan="Memuat daftar relasi..." />;
  }

  if (pesanError) {
    return <LayarError pesan={pesanError} onCobaLagi={muatData} />;
  }

  return (
    <View style={styles.layar}>
      <View style={styles.header}>
        <Text style={styles.subJudul}>Relasi</Text>
        <Text style={styles.deskripsi}>Buku alamat & jaringan</Text>
        <Text style={styles.judulUtama}>Daftar Relasi</Text>

        <View style={styles.kotakCari}>
          <Ionicons name="search-outline" size={18} color={WARNA.teksRedup} />
          <TextInput
            value={kataKunci}
            onChangeText={setKataKunci}
            placeholder="Cari kontak..."
            placeholderTextColor={WARNA.teksRedup}
            style={styles.inputCari}
          />
          {kataKunci.length > 0 && (
            <Pressable onPress={() => setKataKunci('')}>
              <Ionicons name="close-circle" size={18} color={WARNA.teksRedup} />
            </Pressable>
          )}
        </View>

        <View style={styles.barisInfo}>
          <Text style={styles.jumlahKontak}>
            {daftarTampil.length} kontak ditemukan
          </Text>

          <Pressable
            style={[styles.tombolUrut, urutAz && styles.tombolUrutAktif]}
            onPress={() => setUrutAz((prev) => !prev)}
          >
            <Ionicons
              name="swap-vertical-outline"
              size={15}
              color={urutAz ? WARNA.kartu : WARNA.teks}
            />
            <Text style={[styles.teksUrut, urutAz && styles.teksUrutAktif]}>
              A–Z
            </Text>
          </Pressable>
        </View>
      </View>

      <FlatList
        data={daftarTampil}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.daftar}
        renderItem={({ item }) => (
          <KartuKontak
            kontak={item}
            penting={penandaIds.includes(item.id)}
            onTekanPenting={() => togglePenanda(item.id)}
            onTekan={() => router.push(`/kontak/${item.id}`)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.kosong}>
            <Text style={styles.teksKosong}>Kontak tidak ditemukan.</Text>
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
  header: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 8,
    gap: 8,
  },
  subJudul: {
    fontSize: 13,
    fontWeight: '600',
    color: WARNA.teksRedup,
  },
  deskripsi: {
    fontSize: 13,
    color: WARNA.teksRedup,
  },
  judulUtama: {
    fontSize: 22,
    fontWeight: 'bold',
    color: WARNA.teks,
  },
  kotakCari: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: WARNA.kartu,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: WARNA.garis,
  },
  inputCari: {
    flex: 1,
    fontSize: 14,
    color: WARNA.teks,
    paddingVertical: 0,
  },
  barisInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  jumlahKontak: {
    fontSize: 13,
    color: WARNA.teksRedup,
  },
  tombolUrut: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: WARNA.kartu,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: WARNA.garis,
  },
  tombolUrutAktif: {
    backgroundColor: WARNA.utama,
    borderColor: WARNA.utama,
  },
  teksUrut: {
    fontSize: 12,
    fontWeight: '600',
    color: WARNA.teks,
  },
  teksUrutAktif: {
    color: WARNA.kartu,
  },
  daftar: {
    padding: 16,
    paddingTop: 8,
    gap: 12,
  },
  kosong: {
    paddingVertical: 32,
    alignItems: 'center',
  },
  teksKosong: {
    fontSize: 14,
    color: WARNA.teksRedup,
  },
});
