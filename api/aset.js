// Foto website (banner dan soursweetbake). GET umum lewat /foto/<nama>.jpg, POST khusus admin.
const S = require('./_simpan.js');
const NAMA = /^(banner-[12]|ssb-(kartu|logo|bakpao|fu-bowl|lapis-mocca|lapis-keju|roti-sisir|hampers))$/;
module.exports = async (req, res) => {
  const n = String(req.query.n || '');
  if (!NAMA.test(n) || !S.siap()) return res.status(404).end();
  const p = `aset/${n}.jpg`;
  try {
    if (req.method === 'POST') {
      if (!S.admin(req)) { await new Promise(r => setTimeout(r, 1000)); return res.status(401).json({ error: 'Kata sandi salah' }); }
      const b = Buffer.from(String((req.body || {}).foto || ''), 'base64');
      if (b.length < 100 || b.length > 15e5 || b[0] !== 0xff || b[1] !== 0xd8) return res.status(400).json({ error: 'Foto belum benar' });
      await S.tulis(p, b, 'image/jpeg');
      return res.json({ ok: true });
    }
    const b = await S.baca(p);
    res.setHeader('Cache-Control', b ? 'public, max-age=60, s-maxage=300' : 'public, max-age=0, s-maxage=20');
    // Belum ada unggahan admin: pakai foto bawaan dari folder /bawaan
    if (!b) { res.statusCode = 302; res.setHeader('Location', `/bawaan/${n}.jpg`); return res.end(); }
    res.setHeader('Content-Type', 'image/jpeg');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.end(b);
  } catch (e) { console.error(e); res.status(500).json({ error: 'Gagal, coba lagi' }); }
};
