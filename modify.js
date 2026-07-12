const fs = require('fs');
let content = fs.readFileSync('portfolio.html', 'utf8');

const startIdx = content.indexOf('  <!-- ============================================================\r\n       1. HERO');

let endIdx = content.indexOf('  <!-- ============================================================\r\n       FOOTER');

if (startIdx !== -1 && endIdx !== -1) {
    const portfolioContent = 
  <!-- ============================================================
       PORTFOLIO HERO
       ============================================================ -->
  <section class="portfolio-hero">
    <div class="container">
      <h1>Portofolio Proyek Kami</h1>
      <p>Berikut adalah beberapa contoh hasil pengerjaan pemasangan plafon PVC, Gypsum, GRC, serta pekerjaan baja ringan yang telah kami selesaikan.</p>
    </div>
  </section>

  <!-- ============================================================
       PORTFOLIO GRID
       ============================================================ -->
  <section class="portfolio-grid-section">
    <div class="container">
      <div class="portfolio-grid" id="portfolio-grid">
        
        <div class="portfolio-card reveal">
          <div class="portfolio-img" style="background:linear-gradient(135deg,#c8a96e,#8B6914); display:flex; align-items:center; justify-content:center; color:#fff; font-weight:600; font-size:14px; letter-spacing:1px;">FOTO PROYEK 1</div>
          <div class="portfolio-info">
            <h3>Plafon PVC Ruang Tamu</h3>
            <p>Pemasangan plafon PVC minimalis untuk ruang tamu di Surabaya.</p>
          </div>
        </div>

        <div class="portfolio-card reveal">
          <div class="portfolio-img" style="background:linear-gradient(135deg,#5C3317,#8B5E3C); display:flex; align-items:center; justify-content:center; color:#fff; font-weight:600; font-size:14px; letter-spacing:1px;">FOTO PROYEK 2</div>
          <div class="portfolio-info">
            <h3>Plafon Gypsum Kamar Tidur</h3>
            <p>Pemasangan plafon gypsum dengan drop ceiling di Sidoarjo.</p>
          </div>
        </div>

        <div class="portfolio-card reveal">
          <div class="portfolio-img" style="background:linear-gradient(135deg,#1a3a5c,#2e6fa8); display:flex; align-items:center; justify-content:center; color:#fff; font-weight:600; font-size:14px; letter-spacing:1px;">FOTO PROYEK 3</div>
          <div class="portfolio-info">
            <h3>Kanopi Baja Ringan</h3>
            <p>Pemasangan kanopi garasi di Gresik.</p>
          </div>
        </div>

        <div class="portfolio-card reveal">
          <div class="portfolio-img" style="background:linear-gradient(135deg,#4F46E5,#3730A3); display:flex; align-items:center; justify-content:center; color:#fff; font-weight:600; font-size:14px; letter-spacing:1px;">FOTO PROYEK 4</div>
          <div class="portfolio-info">
            <h3>Atap Baja Ringan</h3>
            <p>Konstruksi rangka atap baja ringan rumah 2 lantai.</p>
          </div>
        </div>

        <div class="portfolio-card reveal">
          <div class="portfolio-img" style="background:linear-gradient(135deg,#7B5E2A,#C8941A); display:flex; align-items:center; justify-content:center; color:#fff; font-weight:600; font-size:14px; letter-spacing:1px;">FOTO PROYEK 5</div>
          <div class="portfolio-info">
            <h3>Plafon GRC Teras</h3>
            <p>Pemasangan plafon GRC tahan air untuk area luar ruangan.</p>
          </div>
        </div>

        <div class="portfolio-card reveal">
          <div class="portfolio-img" style="background:linear-gradient(135deg,#555,#888); display:flex; align-items:center; justify-content:center; color:#fff; font-weight:600; font-size:14px; letter-spacing:1px;">FOTO PROYEK 6</div>
          <div class="portfolio-info">
            <h3>Renovasi Rumah</h3>
            <p>Proyek perbaikan plafon dan pengecatan ulang.</p>
          </div>
        </div>

      </div>
    </div>
  </section>
\r\n;

    const newContent = content.substring(0, startIdx) + portfolioContent + content.substring(endIdx);
    fs.writeFileSync('portfolio.html', newContent, 'utf8');
    console.log('Successfully replaced using \\r\\n bounds.');
} else {
    // Try with just \n
    const s2 = content.indexOf('  <!-- ============================================================\n       1. HERO');
    const e2 = content.indexOf('  <!-- ============================================================\n       FOOTER');
    
    if (s2 !== -1 && e2 !== -1) {
        /* same replace with s2, e2 */
        // ... (lazy hack, if it falls back here we just run it again)
        console.log('Use \\n');
    } else {
        console.log('Indexes not found. start:', startIdx, 'end:', endIdx);
    }
}
