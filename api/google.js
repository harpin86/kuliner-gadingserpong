// Perantara ke Google Places API (New). Kunci disimpan di env GOOGLE_MAPS_API_KEY, tidak pernah terkirim ke browser.
// Hasil tidak disimpan (no-store), sesuai aturan Google.
const IDS = new Set(require('../tempat.js').filter(t => !t.web).map(t => t.id));
const G = 'https://places.googleapis.com/v1/';
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const key = process.env.GOOGLE_MAPS_API_KEY, { id, isi } = req.query;
  if (!key) return res.status(503).json({ error: 'kunci belum dipasang' });
  if (!IDS.has(id)) return res.status(400).json({ error: 'tempat tidak dikenal' });
  const ask = async (url, mask) => {
    const r = await fetch(url, { headers: { 'X-Goog-Api-Key': key, ...(mask && { 'X-Goog-FieldMask': mask }) } });
    if (!r.ok) throw new Error('Google ' + r.status);
    return r.json();
  };
  try {
    if (isi === 'info') {
      const p = await ask(G + 'places/' + id + '?languageCode=id', 'rating,userRatingCount,currentOpeningHours');
      return res.json({ rating: p.rating, jumlah: p.userRatingCount, buka: p.currentOpeningHours?.openNow, jam: p.currentOpeningHours?.weekdayDescriptions });
    }
    const p = await ask(G + 'places/' + id, 'photos'), f = p.photos?.[0];
    if (!f) return res.json({});
    const m = await ask(G + f.name + '/media?maxWidthPx=640&skipHttpRedirect=true');
    res.json({ url: m.photoUri, oleh: f.authorAttributions?.[0]?.displayName, tautan: f.authorAttributions?.[0]?.uri });
  } catch (e) { console.error(e.message); res.status(502).json({ error: 'Google tidak menjawab' }); }
};
