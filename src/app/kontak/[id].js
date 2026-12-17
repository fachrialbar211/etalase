import { useCallback, useEffect, useState } from 'react';
import {
  Image,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LayarError, LayarMemuat } from '@/components/LayarStatus';
import { WARNA } from '@/constants/warna';
import { ambilDetailKontak } from '@/lib/api';

export default function DetailKontak() {
  const { id } = useLocalSearchParams();
  const [kontak, setKontak] = useState(null);
  const [memuat, setMemuat] = useState(true);
  const [pesanError, setPesanError] = useState('');

  const muatDetail = useCallback(async () => {
    setMemuat(true);
    setPesanError('');
    try {
      const data = await ambilDetailKontak(id);
      setKontak(data);
    } catch (error) {
      setPesanError(error.message);
    } finally {
      setMemuat(false);
    }
  }, [id]);

  useEffect(() => {
    muatDetail();
  }, [muatDetail]);

  if (memuat) {
    return <LayarMemuat />;
  }

  if (pesanError || !kontak) {
    return (
      <LayarError
        pesan={pesanError || 'Detail kontak tidak ditemukan.'}
        onCobaLagi={muatDetail}
      />
    );
  }

  function hubungiTelepon() {
    if (kontak.phone) {
      Linking.openURL(`tel:${kontak.phone}`);
    }
  }

  function kirimEmail() {
    if (kontak.email) {
      Linking.openURL(`mailto:${kontak.email}`);
    }
  }

  return (
    <ScrollView style={styles.layar} contentContainerStyle={styles.konten}>
      <View style={styles.kartuUtama}>
        <Image
          source={{ uri: kontak.image }}
          style={styles.foto}
          resizeMode="cover"
        />
        <Text style={styles.nama}>
          {`${kontak.firstName} ${kontak.lastName}`}
        </Text>
        <Text style={styles.umur}>Umur: {kontak.age} tahun</Text>
        <Text style={styles.jabatan}>
          {kontak.company?.title} • {kontak.company?.department}
        </Text>

        <View style={styles.barisAksi}>
          <Pressable style={styles.tombolTelepon} onPress={hubungiTelepon}>
            <Ionicons name="call-outline" size={18} color={WARNA.kartu} />
            <Text style={styles.teksTombol}>Telepon</Text>
          </Pressable>

          <Pressable style={styles.tombolEmail} onPress={kirimEmail}>
            <Ionicons name="mail-outline" size={18} color={WARNA.kartu} />
            <Text style={styles.teksTombol}>Email</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.kartuInfo}>
        <Text style={styles.judulBagian}>Informasi Kontak & Profil</Text>

        <View style={styles.barisData}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.nilai}>{kontak.email}</Text>
        </View>

        <View style={styles.barisData}>
          <Text style={styles.label}>Telepon</Text>
          <Text style={styles.nilai}>{kontak.phone}</Text>
        </View>

        <View style={styles.barisData}>
          <Text style={styles.label}>Perusahaan & Departemen</Text>
          <Text style={styles.nilai}>
            {kontak.company?.name} — {kontak.company?.department}
          </Text>
        </View>

        <View style={styles.barisData}>
          <Text style={styles.label}>Universitas</Text>
          <Text style={styles.nilai}>{kontak.university}</Text>
        </View>

        <View style={styles.barisData}>
          <Text style={styles.label}>Kota & Negara</Text>
          <Text style={styles.nilai}>
            {kontak.address?.city}, {kontak.address?.country}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
    backgroundColor: WARNA.latar,
  },
  konten: {
    padding: 16,
    gap: 16,
  },
  kartuUtama: {
    alignItems: 'center',
    backgroundColor: WARNA.kartu,
    borderRadius: 16,
    padding: 20,
    gap: 6,
    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.08)',
  },
  foto: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: WARNA.latarGambar,
    marginBottom: 6,
  },
  nama: {
    fontSize: 20,
    fontWeight: 'bold',
    color: WARNA.teks,
    textAlign: 'center',
  },
  umur: {
    fontSize: 13,
    color: WARNA.teksRedup,
  },
  jabatan: {
    fontSize: 13,
    fontWeight: '600',
    color: WARNA.utama,
    textAlign: 'center',
  },
  barisAksi: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
    width: '100%',
  },
  tombolTelepon: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: WARNA.utama,
    paddingVertical: 12,
    borderRadius: 12,
  },
  tombolEmail: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: WARNA.teks,
    paddingVertical: 12,
    borderRadius: 12,
  },
  teksTombol: {
    color: WARNA.kartu,
    fontSize: 14,
    fontWeight: 'bold',
  },
  kartuInfo: {
    backgroundColor: WARNA.kartu,
    borderRadius: 16,
    padding: 16,
    gap: 12,
    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.08)',
  },
  judulBagian: {
    fontSize: 16,
    fontWeight: 'bold',
    color: WARNA.teks,
  },
  barisData: {
    borderTopWidth: 1,
    borderTopColor: WARNA.garis,
    paddingTop: 10,
    gap: 2,
  },
  label: {
    fontSize: 12,
    color: WARNA.teksRedup,
  },
  nilai: {
    fontSize: 14,
    fontWeight: '600',
    color: WARNA.teks,
  },
});
