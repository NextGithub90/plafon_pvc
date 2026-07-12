import re

with open('portfolio.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace all <section id="hero">...<section id="contact"> with the new portfolio layout
# We can find the start of hero and the start of footer
start_idx = content.find('  <!-- ============================================================\n       1. HERO')
end_idx = content.find('  <!-- ============================================================\n       FOOTER')

if start_idx != -1 and end_idx != -1:
    portfolio_content = '''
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
'''
    new_content = content[:start_idx] + portfolio_content + content[end_idx:]
    with open('portfolio.html', 'w', encoding='utf-8') as f:
        f.write(new_content)
    print("Successfully replaced.")
else:
    print("Could not find start or end index.")
