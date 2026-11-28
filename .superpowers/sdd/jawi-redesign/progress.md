# SDD ledger — plan: C:/Users/SufiGamerZ/Desktop/Webapps/jawiconverterv2/docs/superpowers/plans/2026-11-27-jawi-converter-student-redesign.md

Ruling: tiada git dalam folder ini — checkpoint salinan fail dalam tools/checkpoints/ menggantikan commit — kos jika salah: rollback manual, bukan git revert.

## Pre-flight scan (antara muka dikongsi)

- Task 2 → Task 3/5/6: produces `needsReview`, `KNOWN`; consumers expect signature `(word: string) => boolean`. Selaras.
- Task 3 → Task 5: produces `convert(text, {marked})` dengan penanda `\uE100 idx \uE101` … `\uE102`; consumer `renderKataHTML(marked)` expects exactly that. Selaras.
- Task 3 → Task 6: `convert` mesti berhenti menanda selepas 200 unit; Task 6 owns the counter. Ruling: kiraan dibuat dalam `convert` (bukan UI) supaya salinan dan output konsisten — kos jika salah: teks panjang hilang kad kata selepas 200, seperti yang dirancang.
- Task 4 → Task 5/6/7: DOM ids `#senaraiKata`, `#semakBadge`, `#notaPanjang`, `#contoh`, `#kadKata`; consumers bind to them. Selaras.

Task 1: complete (checkpoint 01-baseline.html, tests: node tools/test-jawi.js -> 710/710)

Task 2: complete (checkpoint 02-semak.html, tests: node tools/test-jawi.js -> 718/718)

Task 3: complete (checkpoint 03-penanda.html, tests: node tools/test-jawi.js -> 720/720)

Task 4: complete (checkpoint 04-rupa.html, tests: 720/720 node; page 709/709, sifar ralat konsol; 1000px dan 360px tiada limpahan mendatar; `#btnRunTests` dedah `#testOut`)

Task 5: complete (checkpoint 05-kad.html; `renderKataHTML`, kad kata, dialog senarai, delegasi klik/papan kekunci, fokus pulih)

Task 6: complete (checkpoint 06-semak.html; lencana `N perlu semak`, had 200 unit dalam `convert`, nota panjang, senarai tertapis)

Task 7: complete (checkpoint 07-audio.html; `speakRumi` ms-MY 0.9, butang Dengar bersyarat, chip contoh, footer)

Nota: Task 5-7 dilaksanakan dalam satu siri suntingan; checkpoint 05/06/07 ialah salinan keadaan akhir yang sama.

Task 8: complete (checkpoint 08-final.html; Node 720/720, halaman 709/709, 243,620 bait, sifar rujukan rangkaian, kontras terang 15.42:1 / gelap 15.37:1, 360px tiada limpahan; `jawiconverter.md` dikemas kini)

Semakan bebas: 0 Critical. 3 Important dibaiki — (1) kad guna `d.jawi` bukan `syls.join("")`, (2) `LAST_DEBUG` dipulihkan selepas `runTests()`, (3) `tabindex="-1"` pada span kata. Minor turut dibaiki: `speakRumi` semak `SpeechSynthesisUtterance` dan bina dalam `try`, fokus senarai→kad, padanan `dataset.for` mati dibuang. Selebihnya dicatat sebagai diterima: had 200 mengikut turutan gantian, lencana disorok untuk teks >200, dedupe lencana, saiz sheet.

Susulan: `tools/ui-smoke.html` ditambah (8/8 lulus) menguji ketiga-tiga fix itu dalam pelayar. `tools/apply-ui.js` dipadam. `browser.preview` membuka deliverable dalam Review pane; tangkapan skrin kekal disekat kerana tetingkap pelayar tidak kelihatan, jadi pengesahan rupa mesti dibaca daripada tab tersebut.
