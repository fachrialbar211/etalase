import { Image, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WARNA } from '@/constants/warna';

export default function KartuKontak({ kontak }) {
  return (
    <View style={styles.kartu}>
      <Image
      
        source={{ uri: kontak.image }}
        style={styles.avatar}
        resizeMode="cover"
      />

      <View style={styles.info}>
        <Text style={styles.nama} numberOfLines={1}>
          {`${kontak.firstName} ${kontak.lastName}`}
        </Text>
        <Text style={styles.jabatan} numberOfLines={1}>
          {kontak.company.title} • {kontak.company.name}
        </Text>
        <Text style={styles.email} numberOfLines={1}>
          {kontak.email}
        </Text>

        <View style={styles.barisLokasi}>
          <Ionicons
            name="location-outline"
            size={14}
            color={WARNA.teksRedup}
          />
          <Text style={styles.kota} numberOfLines={1}>
            {kontak.address.city}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  kartu: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: WARNA.kartu,
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    gap: 12,
    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.08)',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: WARNA.latarGambar,
  },
  info: {
    flex: 1,
    gap: 3,
  },
  nama: {
    fontSize: 15,
    fontWeight: 'bold',
    color: WARNA.teks,
  },
  jabatan: {
    fontSize: 12,
    fontWeight: '600',
    color: WARNA.utama,
  },
  email: {
    fontSize: 12,
    color: WARNA.teksRedup,
  },
  barisLokasi: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  kota: {
    fontSize: 12,
    color: WARNA.teksRedup,
  },
});