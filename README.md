# Kuliner Gading Serpong

Direktori kuliner Gading Serpong: https://kulinergadingserpong.biz.id

## Isi repo

| Berkas | Fungsi |
| --- | --- |
| `index.html`, `app.js` | Halaman utama: banner, pencarian, kartu tempat, formulir pendaftaran |
| `tempat-dasar.js`, `tambahan.js` | Daftar tempat. `tempat.js` memuat keduanya |
| `admin.html`, `admin-foto.js` | Halaman admin: persetujuan toko dan foto website |
| `api/` | Fungsi server di Vercel (pendaftaran, admin, foto) |
| `bawaan/` | Foto bawaan, dipakai selama admin belum mengunggah gantinya |

## Mengubah website

Perubahan di branch `main` dipasang otomatis ke website oleh Vercel.

## Pengaturan di Vercel

Isi di Settings > Environment Variables, jangan ditulis di repo ini:

- `ADMIN_PASSWORD`: kata sandi halaman `/admin`
- `BLOB_READ_WRITE_TOKEN`: terisi otomatis saat Blob store dihubungkan
- `GOOGLE_MAPS_API_KEY`: opsional, untuk foto dan jam buka dari Google

Data pendaftaran toko dan foto unggahan tersimpan di Vercel Blob, bukan di repo.

Sebagian data tempat: © kontributor OpenStreetMap (ODbL).
