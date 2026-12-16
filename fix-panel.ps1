$path = 'C:\Users\SufiGamerZ\Desktop\Webapps\jawiconverterv2\jawi-converter.html'
$content = Get-Content $path -Raw

# Replace the stack content with 8 panels
$oldString = "<div class=\"stack\"><details class=\"panel\" id=\"notaTut1\">"
$newString = "<div class=\"stack\">
  <details class=\"panel\" id=\"panel1\">
    <summary>
      <svg class=\"chev\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 6l6 6-6 6\"></path></svg>
      1. Arah Tulisan dan Bilangan Huruf
      <span class=\"hint\">Panduan Ringkas: arah, vokal dan sambungan</span>
    </summary>
    <div class=\"body\">
      <p>Tulisan Jawi ditulis dari <strong>kanan ke kiri</strong>, berbeza daripada tulisan Rumi yang ditulis dari kiri ke kanan. Walau bagaimanapun, angka dalam teks Jawi ditulis dari <strong>kiri ke kanan</strong>.</p>
      <p>Bahan rujumen menyenaraikan 37 huruf Jawi berikut:</p>
      <div class=\"tbl-wrap\">
        <table>
          <!-- 37-letter chart here -->
        </table>
      </div>
    </div>
  </details>"

if ($content.Contains($oldString)) {
    $newContent = $content.Replace($oldString, $newString)
    Set-Content $path -Value $newContent -Encoding UTF8
    Write-Host 'Replacement done'
} else {
    Write-Host 'oldString not found'
}