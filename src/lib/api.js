const ALAMAT_API = 'https://dummyjson.com';

export async function ambilDaftarKontak() {
  const respon = await fetch(`${ALAMAT_API}/users`);
  if (!respon.ok) {
    throw new Error('Gagal mengambil daftar kontak dari server');
  }
  const data = await respon.json();
  return data.users;
}

export async function ambilDetailKontak(id) {
  const respon = await fetch(`${ALAMAT_API}/users/${id}`);
  if (!respon.ok) {
    throw new Error('Gagal mengambil detail kontak dari server');
  }
  return respon.json();
}
