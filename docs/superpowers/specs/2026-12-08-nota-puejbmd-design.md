# Nota PUEJBMD — reka bentuk ringkas

Tarikh: 8 Disember 2026
Sumber: `C:\Users\SufiGamerZ\Downloads\pedoman-ejaan-jawi-terkini.md` (slaid Adi Yasran, 2021) dan PUEJBMD 2020 (DBP).

## Niat

Naik taraf bahagian **Nota** dalam `jawi-converter.html` supaya ia menjadi rujukan pembelajaran yang tepat, padat dan selaras dengan PUEJBMD 2020. Sasaran: pelajar yang sudah boleh membaca Jawi asas dan mahu memahami peraturan ejaan.

## Matlamat

- Betulkan ketidaktepatan dalam panel sedia ada.
- Tambah topik PUEJBMD yang belum ada: hamzah, ta marbutah, kata nama khas, akronim, singkatan dan angka.
- Nyatakan hierarki sumber: PUEJBMD 2020 → KDP 2020 → DKBM 2016 → PRPM.
- Kekalkan satu fail HTML luar talian; tiada perubahan enjin, JS, ID sedia ada atau rangkaian.

## Bukan matlamat

- Tidak menyalin keseluruhan 35 slaid.
- Tidak mengubah enjin Rumi→Jawi atau Jawi→Rumi.
- Tidak mendakwa enjin mematuhi setiap contoh nama khas/akronim.
- Tidak menambah audio, carian nota atau fail baharu.

## Pendekatan

1. **Kemas kini menyeluruh (dipilih):** betulkan panel sedia ada + tiga panel baharu. Liputan terbaik; halaman lebih panjang tetapi kekal accordion.
2. **Satu panel lanjutan:** lebih padat, tetapi topik bercampur dan sukar dirujuk.
3. **Pembetulan sahaja:** perubahan kecil, tetapi topik penting PUEJBMD masih hilang.

## Kandungan

### 1. Asas membaca Jawi

- Kekalkan arah kanan ke kiri dan konsep huruf bersambung.
- Betulkan jadual sambungan: A (`ا ة د ذ ر ز و ۏ`), B (huruf bersambung dua arah), AB (`ي ى ڽ`), C (`ء`).
- Tambah nota ye: `ي` boleh bersambung apabila menerima akhiran, contoh `تنتىڽ` (tantenya).
- Tambah ringkasan tiga prinsip (ekonomi, kepastian, ramai pengguna) dan tiga kelompok kata (Melayu jati, serapan Arab, serapan Inggeris).

### 2. Kaedah ejaan PUEJBMD

- Tukar tajuk daripada “Lapan kaedah ejaan PUEJBMD” kepada “Kaedah ejaan PUEJBMD”; lapan pola ialah ringkasan enjin, bukan bilangan rasmi pedoman.
- Kekalkan baris: ejaan lazim, KVK, e pepet, hentian glotis/qaf, diftong.
- Betulkan hamzah: pemisah vokal `ai, ao, au, ui, oi, ué, ue`; contoh `كوءيني`, `ڤوءيسي`, `کونستيتوءن`, `فريکوءنسي`.
- Ganti baris homograf dengan contoh pedoman: `ايه` (ayah) vs `إيه` (eh), `اين` (ini) vs `إين` (inn), `اوڠ` (Awang) vs `أوڠ` (Ong).
- Nyatakan qaf akhir ialah konvensyen ejaan Melayu jati yang digunakan enjin; istilah Arab kekal mengikut ejaan asal.

### 3. Hamzah dan ta marbutah (baharu)

- Hamzah pemisah dua vokal.
- Hamzah istilah keislaman mengikut kedudukan Arab: `دار الآخرة`, `مؤذن`, `مؤمن`, `قارئة`.
- Hamzah tanpa “rumah” pada kata serapan Arab: `داءيره`, `فاءيده`, `سوءال`, `وباء`.
- Ta marbutah: istilah keislaman kekal `ة` (`اخرة`, `حضرة`, `استراحة`, `كلمة`); sebutan [t] guna `ت` (`عاقبت`, `سورت`, `طبيعت`); sebutan [h] guna `ه` (`داءيره`, `فاءيده`, `فلسفه`).

### 4. Kata nama khas (baharu)

- Arab: kekalkan ejaan asal walaupun sebutan Melayu berbeza; contoh `عبد الله`, `عائشة`, `فاطمة`, `عثمان`, `فلسطين`.
- Inggeris: ikut sebutan British terkini; contoh `ايۏون` (Yvonne), `جيمز بوند` (James Bond), `نيلسن منديلا` (Nelson Mandela), `وهتساڤ` (WhatsApp).
- Boleh tambah ejaan Rumi dalam kurungan pada penggunaan pertama: `مکدونلدز (McDonald's)`.

### 5. Akronim, singkatan dan angka (baharu)

- Akronim dieja mengikut bunyi sebutan: `ڤلوس` (PLUS), `يونيسکو` (UNESCO), `اسيان` (ASEAN).
- Singkatan yang dilafazkan huruf demi huruf guna nama huruf Rumi dan titik: `دي.بي.ڤي.` (DBP), `يو.ڤي.عيم.` (UPM).
- Nombor: angka Arab `0–9` lazim; angka Hindi dan angka Roman untuk senarai/pembutiran.

### 6. Cara mengeja dan membaca

- Tambah langkah mengenal kelompok kata dan menyemak sumber selepas mengeja.
- Kekalkan contoh mudah `بوكو` dan `ماكن`.

### 7. Had enjin dan sumber

- Tulis hierarki sumber dan peranan setiap satu.
- Nyatakan had: e pepet/taling heuristic, nama khas/akronim tidak semestinya ada entri, output `[tekaan]`/`perlu semak` patut disemak dengan PRPM.
- Kekalkan kenyataan luar talian.

## Keputusan

- Guna contoh yang jelas dalam fail; elak jadual yang ditandakan tidak jelas oleh nota ekstraksi.
- Jawi dalam nota dipaparkan sebagai contoh pedoman, bukan jaminan output enjin.
- Tiada JS baharu; semua kandungan statik dalam HTML.
- Tiga panel baharu guna `details.panel` dan kelas jadual sedia ada.

## Verifikasi

- `node tools/check-ids.js` tiada ID hilang.
- `node tools/test-jawi.js`, `node tools/test-jawi-rumi.js`, `node tools/audit/test-alat.js`, `node tools/audit/regresi-rj.js` lulus.
- `npx.cmd playwright test` lulus; semakan istilah Malaysia kekal bersih.
- Tiada rujukan rangkaian baharu; saiz HTML < `1,500,000` bait.
