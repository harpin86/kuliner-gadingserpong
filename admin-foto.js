// Bagian "Foto website" di halaman admin
const ASET = [['banner-1', 'Banner 1: Mau makan apa'], ['banner-2', 'Banner 2: Hidden gems malam ini'], ['ssb-kartu', 'soursweetbake: foto kartu'], ['ssb-bakpao', 'soursweetbake: bakpao'], ['ssb-fu-bowl', 'soursweetbake: Fú Bowl'], ['ssb-lapis-mocca', 'soursweetbake: bolu lapis mocca'], ['ssb-lapis-keju', 'soursweetbake: bolu lapis keju'], ['ssb-roti-sisir', 'soursweetbake: roti box Natal'], ['ssb-hampers', 'soursweetbake: hampers Natal']];
const jpg = async f => {
  const u = URL.createObjectURL(f), m = new Image(); m.src = u; await m.decode();
  const r = Math.min(1, 1600 / Math.max(m.naturalWidth, m.naturalHeight)), c = document.createElement('canvas');
  c.width = m.naturalWidth * r; c.height = m.naturalHeight * r;
  const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(m, 0, 0, c.width, c.height);
  URL.revokeObjectURL(u); let q = .85, d; do { d = c.toDataURL('image/jpeg', q); q -= .1; } while (d.length > 15e5 && q > .3);
  return d;
};
window.fotoSitus = api => {
  const s = document.createElement('section'), h = document.createElement('h2'); h.textContent = 'Foto website'; s.append(h);
  const g = document.createElement('div'); g.className = 'aset'; s.append(g);
  ASET.forEach(([n, judul]) => {
    const l = document.createElement('label'), i = new Image(), t = document.createElement('b'), k = document.createElement('small'), f = document.createElement('input');
    t.textContent = judul; k.textContent = 'Memeriksa…'; i.alt = '';
    i.onload = () => { if (k.textContent[0] === 'M') k.textContent = 'Sudah terpasang. Pilih foto untuk mengganti.'; };
    i.onerror = () => { i.removeAttribute('src'); k.textContent = 'Belum ada foto. Pilih foto.'; };
    i.src = '/foto/' + n + '.jpg?' + Date.now();
    f.type = 'file'; f.accept = 'image/*'; f.id = 'a-' + n;
    f.onchange = async () => {
      if (!f.files[0]) return; f.disabled = true; k.textContent = 'Mengunggah…';
      try { const d = await jpg(f.files[0]); await api('/api/aset?n=' + n, { method: 'POST', body: JSON.stringify({ foto: d.split(',')[1] }) }); i.onload = null; i.src = d; k.textContent = 'Terpasang. Tampil di website dalam beberapa menit.'; }
      catch (e) { k.textContent = 'Gagal: ' + (e.message || 'foto tidak bisa dibaca, pakai JPG atau PNG'); }
      f.disabled = false; f.value = '';
    };
    l.append(i, t, k, f); g.append(l);
  });
  return s;
};
