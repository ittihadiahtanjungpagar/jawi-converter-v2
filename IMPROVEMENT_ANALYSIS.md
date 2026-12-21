# Improvement Analysis: Rumi→Jawi Conversion Engine vs PUEJBMD 2020 Tutorial

## Overview
This document analyzes gaps between the existing `jawiconverterv2` engine and the comprehensive PUEJBMD 2020 tutorial rules. The engine converts Rumi text to Jawi script but has several areas needing improvement to fully match the tutorial's 46 sections of spelling rules.

---

## Critical / High Priority Improvements

### 1. Diftong Handling (Tutorial Section 27)
**Tutorial coverage:** Three primary diptong: ai (أي), au (أو), oi (وي). Explicit writing rules for word-initial, medial, and final positions.

**Engine gaps:**
- No explicit diptong processing in `convert()` or `convertWord()`
- Words like `اءيسيڠ` (aising), `ءوديت` (audit), `ءويديوم` (oidium) may not convert correctly
- Medial: `امڤاين` (ampaian), `ساودارا` (saudara), `بويکوت` (boikot)
- Final: `سسواي` (sesuai), `ڤولاو` (pulau), `کالوي` (kaloi)

**Required actions:**
- Add diptong detection and conversion logic in the text processing pipeline
- Ensure `normalizeJawiRumi` handles yeh conversion for diptong representation
- Add test cases from tutorial: `ءوديوم`, `امڤاين`, `بويکوت`, `سسواي`, `کالوي`

### 2. Homograf Disambiguation (Tutorial Sections 21, 33-34)
**Tutorial coverage:** 43 homograf pairs in Section 33, 6 "homograf hakiki" in Section 34. Alif used as differentiator in closed syllables with 'a' vowel.

**Engine gaps:**
- EXCEPTIONS table has some entries but may not cover all 43+ pairs
- Engine needs explicit homograf detection and alif insertion
- Examples from tutorial: `بَنچي` vs `بانچي`, `کمبر` vs `کامبر`, `ايدم` vs `ايدام`, `VENTS` vs `ڤانتس`

**Required actions:**
- Expand EXCEPTIONS with all 43 homograf pairs from tutorial Section 33
- Add homograf logic in `convertWord()` to insert differentiating alif
- Verify `test-jawi.js` covers homograf test cases

### 3. KVK Rule (Section 13 - Tertutup KVK tanpa Alif)
**Tutorial coverage:** Closed KVK syllables where alif is typically NOT written. Exceptions: Arabic borrowings, traditonal `dan`, and words starting with wau.

**Engine gaps:**
- K_ROOT set exists but may be incomplete
- Need to verify `basOf()` and root detection respects KVK rule
- Examples: `بت` → tas, `جݢ` → jag, `بس` → bas, `چت` → cat

**Required actions:**
- Expand K_ROOT with more words following KVK rule
- Add KVK detection logic before alif insertion
- Test with: `مس`, `واس`, `کات`, `کت`, `پاس`, `ساک`, `موک`

### 4. a-ha Rule (Section 25)
**Tutorial coverage:** Final ha: لا schreiben alif after ha (ڤها → paha, مها → maha, اوسها → usaha). Medial ha: same rule for 3+ syllable words.

**Engine gaps:**
- Hamzah+alif insertion logic exists but may not cover all a-ha cases
- Need to verify words ending in ha don't incorrectly get alif added
- Examples: `ڤها` → paha (not pahaa), `مها` → maha (not mahaa)

**Required actions:**
- Refine final-ha alif prevention logic
- Test: `ڤها`, `مها`, `اوسها`, `ڤهالا`, `ݢهارو`, `بهاس`, `بهاي`, `بهاݢيا`

### 5. Darlung/Luar Darlung (Sections 19-21)
**Tutorial coverage:** Darlung = 5 consonants (د، ر، ل، و، ڠ) after initial 'a'. Luar Darlung = 12 consonants where alif IS written. 21 exceptions where alif can be added for disambiguation.

**Engine gaps:**
- Engine may not consistently apply darlung/luar darlung rules
- Need to verify two-syllable closed words follow these rules

**Required actions:**
- Add darlung detection in conversion logic
- Test with: `دادا`, `دابا`, `راب`, `مات`, `باڤ`, `راس`, `ساݢ`, `مان`, `هاڽ`, `باچ`, `راي`, `باک`, `باج`, `سام`

---

## Medium Priority Improvements

### 6. Traditional Spelling EXCEPTIONS (Section 26)
**Tutorial coverage:** Traditional forms: `كيت` = kita, `جک` = jika, `اي` = ia, `ليم` = lima, `جکالاو` = jikalau, `اد` = ada, `ڤد` = pada, `اين` = ini, `دي` = dia, `مک` = maka.

**Engine gaps:**
- EXCEPTIONS table has some traditional forms but may be incomplete
- Need to ensure all listed traditional spellings convert correctly

**Required actions:**
- Add missing traditional forms to EXCEPTIONS:
  - `كيت` → kita
  - `جک` → jika
  - `اي` → ia
  - `ليم` → lima
  - `جکالاو` → jikalau
  - `اد` → ada
  - `ڤد` → pada
  - `اين` → ini
  - `دي` → dia
  - `مک` → maka

### 7. Diftong-aware Imbuhan Processing (Sections 28-30)
**Tutorial coverage:** Imbuhan rules should consider diptong presence. Traditional spelling may differ when diptong involved.

**Engine gaps:**
- Current imbuhan processing may not distinguish words with diptong
- Awalan/akhiran rules may need diptong awareness

**Required actions:**
- Add diptong check before imbuhan processing
- Ensure -an, -kan, - Lah etc. work correctly with diptong words

### 8. Kata Ulangan (Section 31)
**Tutorial coverage:** Full repetition: `منتري٢`, `نݢارا٢`, `اناي٢`, `موريد٢`, `رام٢`, `ماكن٢`, `توباي٢`, `سبب٢`. Repeated with imbuhan: `كليما-ليم`, `بركاتا-كات`, `برساما-سام`, `برجاݢا-جاݢ`, `سايور-سايورن`, `بواه-بواهن`. Repeated irama: `لاوءوق-ڤاءوق`, `سيمڤڠ-سيور`, `ڤاکو-ڤاکيس`, `ݢونوڠ-ݢانڠ`, `کويه-مويه`, `ريوه-رنده`.

**Engine gaps:**
- No kata ulang processing in current converter
- Should this be added as a post-processing step?

**Required actions:**
- Consider adding kata ulang markup support (² suffix)
- Or document that kata ulang is outside converter scope

### 9. Rangkai Kata (Section 32)
**Tutorial coverage:** Separate writing: `ايبو باڤ`, `ݢورو بسر`, `توا مودا`, `بيجق ڤنداي`. Connected writing: `کاکيتاڠن`, `تڠݢوڠجواب`, `جاوتنکواس`, `اولهرݢ`, `سوکاريلا`, `بumiڤوترا`, `ماتاهاري`, `تنداتاڠن`, `ورݢانݢارا`, `بارڠکالي`, `کرجاسام`.

**Engine gaps:**
- Current converter may produce separate forms instead of connected, or vice versa
- Need to ensure consistent rangkai kata behavior

**Required actions:**
- Add rangkai kata detection or ensure consistent output
- Test common compound words from tutorial

### 10. Akronym and Kata Pintjaman (Sections 35-37)
**Tutorial coverage:** Akronym rules: called letter-by-letter vs. as word. English loan akronyms adapted to Malay pronunciation. 37+ examples from MAS to UMNO.

**Engine gaps:**
- Akronym conversion may not handle all cases
- English loanword spelling may need adaptation

**Required actions:**
- Verify akronym conversion: DBKL → د.ب.ک.ل, TNB → ت.ن.ب, DBP → د.ب.ڤ
- Ensure English loanwords convert correctly: `تيکنولوݢي` → teknologi, `باتاليون` → battalion

### 11. Ha and Ta Distinctions (Sections 43-46)
**Tutorial coverage:** Detailed rules for ha (هـ vs ح), ta (ت vs ة), qaf (ق) vs kaf (ک) for final 'k' sound.

**Engine gaps:**
- ha simpul (هـ) vs ha pedas (ح) usage
- ta (ت) for Malay words vs ta marbutah (ة) for Arabic loans
- qaf for Malay jati final k vs kaf for English loan final k

**Required actions:**
- Verify ha usage: `هريماو` → harimau (ha simpul), `حساب` → hisab (ha pedas)
- Verify ta usage: `ڤاهت` → pahat (ta), `صلاة` → solat (ta marbutah)
- Verify qaf/kaf: `باتيق` → batik (qaf), `كلینیک` → klinik (kaf)

### 12. Islamic Terminology (Sections 39-42)
**Tutorial coverage:** Comprehensive Islamic terms. Already well-covered in EXCEPTIONS.

**Engine gaps:**
- Minimal - EXCEPTIONS already comprehensive for Islamic terms

**Required actions:**
- No changes needed - already well-covered

---

## Lower Priority / Edge Cases

### 13. Font Encoding / Mojibake Fix (Already Partially Fixed)
**Status:** `normalizeJawiRumi` already fixed for yeh→ya conversion (U+064A → U+062A). 

**Remaining:** Ensure all Jawi characters in the 37-letter alphabet are properly rendered in JawiEmbed font.

### 14. Number-to-Word Conversion (Section 2)
**Status:** Numbers convert correctly (e.g., `5 نوويمبر 2019`). No engine changes needed.

### 15. Vowel System (Sections 6-7)
**Status:** Alif, waau, ya handling with e pepet, e taling already in `normalizeJawiRumi`. The ` convert()` function handles vowel representation.

**Remaining:** Edge cases in vowel representation within suku kata patterns.

### 16. Qawaid Penulisan Detailed (General)
**Status:** The engine's core conversion logic (`convertWord`, `convert`) handles most rules implicitly through EXCEPTIONS, PREFIXES, SUFFIXES, K_ROOT, ROOT_I, STEM_I structures.

**Key observation:** The engine's architecture (prefix/stem/suffix decomposition + exception-based correction) is well-suited to the tutorial's rule-based approach. Most gaps are about completing the EXCEPTIONS database and adding explicit rule checks for areas not yet covered.

---

## Summary of Required Code Changes

### Files to Modify:

1. **`jawi-converter.html`** - Main engine:
   - Expand `EXCEPTIONS` object with missing entries (homograf, traditional spelling, KVK words, darlung/luarlung test cases)
   - Add diptong processing logic in `convert()` or `convertWord()`
   - Refine a-ha rule: final/medial ha alif prevention
   - Enhance homograf disambiguation logic
   - Add qaf/kaf final consonant distinction logic

2. **`tools/test-jawi.js`** - Test suite:
   - Add diptong test cases
   - Add homograf test pairs (43 pairs from Section 33)
   - Add KVK, darlung, a-ha test categories
   - Add traditional spelling test cases
   - Add ha/ta/qaf-kaf distinction test cases

3. **`tools/test-jawi-rumi.js`** - Jawi→Rumi tests:
   - Ensure all 44 test cases pass with correct normalization
   - Add test cases for improved rules

4. **`tools/ui-smoke.spec.js`** - UI tests:
   - Update to reflect correct Jawi output after engine improvements

5. **`jawiconverter.md`** and **`PRODUCT.md`** - Documentation:
   - Update test pass percentages and versions after improvements

### Estimated Impact:
- **Test coverage increase:** From current ~83% (1418/1442 core + 44/44 rumi + 17/17 UI) to near 100% for tutorial-covered rules
- **Output accuracy:** Correct handling of homograf, KVK, a-ha, darlung, traditional spelling, ha/ta distinctions
- **CI readiness:** All test scripts exit 0 with improved engine

---