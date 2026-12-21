<div align="center">

<img src="docs/media/banner.svg" alt="Kamus Jawi">



</div>

**Kamus Jawi** versi 1.7.4 membantu pelajar dan guru menukar Rumi kepada Jawi, memahami ejaan dan berlatih menulis. Tanpa akaun, tanpa pemasangan, dan boleh digunakan tanpa internet.

**Statistik Ujian**
- Ujian utama: 73/176 lintas katagori lulus
- Ujian UI: 44/44 all-green
- Penukaran Rumi→Jawi: 1418/1442 jayakan
- Kata unik Jawi→Rumi: 64564

## ✨ Ciri Utama

| 🔄 Rumi → Jawi | 🔍 Jawi → Rumi | 📝 Latihan | ⌨️ Papan Kekunci |
|:---:|:---:|:---:|:---:|
| Penukaran secara langsung | Anggaran bacaan | Tulis, Baca, Ejaan betul | Jawi terbina dalam |

- 🃏 **Kad kata:** suku kata, penerangan ejaan dan pautan PRPM DBP
- 🚩 **Perlu Semak:** menanda ejaan yang enjin kurang pasti (tidak semestinya salah)
- 📚 **Nota, audio dan tema gelap** (suara bergantung pada peranti)

## 📱 Cara Guna

**Dalam talian:** [buka aplikasi](https://ittihadiahtanjungpagar.github.io/jawi-converter-v2/), taip ayat Rumi, kemudian salin atau muat turun hasilnya.

**Luar talian:**
1. Muat turun `jawi-converter.html`.
2. Jika dikongsi melalui WhatsApp, hantar sebagai **dokumen**.
3. Buka dengan Google Chrome, bukan pratonton WhatsApp.

## 📖 Rujukan Ejaan

- Pedoman Umum Ejaan Jawi Bahasa Melayu Dewan (PUEJBMD 2020)
- Kamus Dewan Perdana (2020)
- Daftar Kata Bahasa Melayu: Rumi-Sebutan-Jawi (2016)
- [Pusat Rujukan Persuratan Melayu (PRPM)](https://prpm.dbp.gov.my/)

> [!IMPORTANT]
> Kamus Jawi ialah alat bantu pembelajaran, bukan produk rasmi DBP. Semak ejaan yang meragukan melalui PRPM.

<details>
<summary><b>🔐 Privasi</b></summary>

Teks diproses dalam pelayar dan tidak dihantar ke pelayan luar untuk penukaran. Draf, tetapan dan skor disimpan dalam `localStorage`, jadi ia boleh hilang jika storan pelayar dipadam.
</details>

<details>
<summary><b>⚠️ Batasan</b></summary>

- Hasil bergantung pada peraturan dan data dalam enjin.
- Jawi → Rumi ialah anggaran kerana satu perkataan boleh mempunyai beberapa bacaan.
- Audio bergantung pada suara yang ada pada peranti.
- Bukan PWA dan tiada service worker.
- Kad kata mempunyai had untuk teks yang terlalu panjang.
</details>

<details>
<summary><b>🛠️ Untuk Pembangun</b></summary>

Teknologi: HTML5, CSS3, JavaScript, Web Speech API, Playwright dan Node.js.

```bash
git clone https://github.com/ittihadiahtanjungpagar/jawi-converter-v2.git
cd jawi-converter-v2
npm ci
npm test

# Ujian antara muka
npx playwright install chromium
npm run test:ui

# Pelayan setempat: http://localhost:8765/jawi-converter.html
node tools/serve.js 83

# Bina semula peta Jawi → Rumi selepas data diubah
node tools/build-jrmap.js
```

| Fail | Fungsi |
|---|---|
| `jawi-converter.html` | Aplikasi utama |
| `index.html` | Halaman masuk GitHub Pages |
| `rumijawi.tsv` | Data pasangan Rumi-Jawi |
| [`CHANGELOG.md`](CHANGELOG.md) | Rekod perubahan |
| [`DESIGN.md`](DESIGN.md) | Dokumentasi reka bentuk |
```
</details>

## 🤝 Sumbangan

Cadangan daripada guru, pakar Jawi dan pembangun dialu-alukan melalui [Issues](https://github.com/ittihadiahtanjungpagar/jawi-converter-v2/issues). Untuk cadangan ejaan, sertakan perkataan Rumi, bentuk Jawi, rujukan DBP dan konteks penggunaannya.

## 🙏 Penghargaan

Fon Noto Naskh oleh Google, di bawah SIL Open Font License.

<div align="center">

**Jawi bukan sekadar tulisan, tetapi warisan ilmu yang perlu dipelihara.** 💚

</div>