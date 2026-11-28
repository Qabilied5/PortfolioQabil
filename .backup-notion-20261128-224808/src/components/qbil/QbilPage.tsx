import type { CSSProperties } from "react";
import Nav from "./Nav";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function QbilPage() {
  return (
    <>
      <Nav />

      <main id="atas">
        <section className="hero" id="hero">
          <div className="stick">
            <div className="selbox" id="box">
              <span className="lab" id="lab">
                Heading 1
              </span>
              <b className="h a" />
              <b className="h b" />
              <b className="h c" />
              <b className="h d" />
              <p className="eyebrow">Qbil Â· UI/UX Designer</p>
              <h1 id="h1">Saya merancang antarmuka yang terasa natural dan enak dipakai.</h1>
              <div className="hero-cta">
                <a className="btn" href="#proyek">
                  Lihat proyek
                </a>
                <a className="btn ghost" href="#kontak">
                  Hubungi saya
                </a>
              </div>
            </div>
            <p className="hint" id="hint">
              Gulir untuk menyeleksi teks
            </p>
          </div>
        </section>

        <section className="sec c" id="angka">
          <p className="kick rv">Sekilas</p>
          <h2 className="rv">
            Desain yang <span className="grad">terukur</span>.
          </h2>
          <div className="stats">
            <div className="stat rv" style={d(0)}>
              <b data-n="25" data-plus="true">
                0
              </b>
              <span>Proyek selesai</span>
            </div>
            <div className="stat rv" style={d(100)}>
              <b data-n="12" data-plus="true">
                0
              </b>
              <span>Klien puas</span>
            </div>
            <div className="stat rv" style={d(200)}>
              <b data-n="3" data-plus="true">
                0
              </b>
              <span>Tahun pengalaman</span>
            </div>
            <div className="stat rv" style={d(300)}>
              <b data-n="40" data-plus="true">
                0
              </b>
              <span>Sesi riset pengguna</span>
            </div>
          </div>
        </section>

        <div className="mq" aria-hidden="true">
          <div className="mq-t">
            <span>Riset</span>
            <i>âœ¦</i>
            <span>Wireframe</span>
            <i>âœ¦</i>
            <span>Prototipe</span>
            <i>âœ¦</i>
            <span>Design system</span>
            <i>âœ¦</i>
            <span>Motion</span>
            <i>âœ¦</i>
            <span>Aksesibilitas</span>
            <i>âœ¦</i>
          </div>
        </div>

        <div className="full" id="tentang">
          <div className="in">
            <div className="split">
              <div className="rv">
                <p className="kick">Tentang saya</p>
                <h2>Mengubah alur rumit menjadi layar yang jelas.</h2>
                <p className="lead">
                  Saya UI/UX designer yang percaya desain terbaik nyaris tak terasa. Ini teks contoh;
                  cerita asli akan menyusul setelah data dikirim.
                </p>
              </div>
              <div className="card profile rv" style={d(150)}>
                <div>
                  <span>Nama</span>
                  <b>Qbil</b>
                </div>
                <div>
                  <span>Peran</span>
                  <b>UI/UX Designer</b>
                </div>
                <div>
                  <span>Fokus</span>
                  <b>Riset Â· Prototipe Â· Design system</b>
                </div>
                <div>
                  <span>Bahasa</span>
                  <b>Indonesia, English</b>
                </div>
                <div>
                  <span>Status</span>
                  <b style={{ color: "#30D158" }}>Terbuka untuk proyek baru</b>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="sec" id="proyek">
          <p className="kick rv">Karya</p>
          <h2 className="rv">Proyek pilihan.</h2>
          <p className="lead rv">
            Empat proyek contoh yang menunjukkan cara saya berpikir dan bekerja.
          </p>
          <div className="bento">
            <article className="tile t1 rv">
              <div className="art s1">
                <i />
                <i />
                <i />
                <u />
              </div>
              <div className="txt">
                <h3>Kasir Kilat</h3>
                <p>Aplikasi kasir untuk UMKM dengan alur transaksi tiga ketukan.</p>
                <p className="m">UI/UX Â· Mobile</p>
              </div>
            </article>
            <article className="tile t2 rv" style={d(100)}>
              <div className="art s2">
                <i />
                <i />
                <i />
                <u />
              </div>
              <div className="txt">
                <h3>Dasbor Pantau</h3>
                <p>Dasbor analitik penjualan dalam satu layar.</p>
                <p className="m">Design system Â· Web</p>
              </div>
            </article>
            <article className="tile t3 rv">
              <div className="art s3">
                <i />
                <i />
                <i />
                <u />
              </div>
              <div className="txt">
                <h3>Rumah Kita</h3>
                <p>Marketplace properti dengan perbandingan unit.</p>
                <p className="m">Riset Â· Prototyping</p>
              </div>
            </article>
            <article className="tile t4 rv" style={d(100)}>
              <div className="art s4">
                <i />
                <i />
                <i />
                <u />
              </div>
              <div className="txt">
                <h3>Nuansa</h3>
                <p>Website portofolio fotografer dengan galeri layar penuh.</p>
                <p className="m">Web Â· Motion</p>
              </div>
            </article>
          </div>
        </section>

        <div className="full" id="proses">
          <div className="in c">
            <p className="kick rv">Cara kerja</p>
            <h2 className="rv">Dari masalah ke produk.</h2>
            <p className="lead rv">Empat tahap yang saya ulang di setiap proyek.</p>
            <div className="steps" style={{ textAlign: "left" }}>
              <div className="step rv">
                <em className="grad">01</em>
                <h3>Riset</h3>
                <p>Wawancara dan observasi untuk memahami kebutuhan nyata pengguna.</p>
              </div>
              <div className="step rv" style={d(100)}>
                <em className="grad">02</em>
                <h3>Rancang</h3>
                <p>Wireframe dan alur yang disederhanakan sebelum visual dibuat.</p>
              </div>
              <div className="step rv" style={d(200)}>
                <em className="grad">03</em>
                <h3>Prototipe</h3>
                <p>Prototipe interaktif di Figma untuk diuji lebih awal.</p>
              </div>
              <div className="step rv" style={d(300)}>
                <em className="grad">04</em>
                <h3>Serah terima</h3>
                <p>Design system dan spesifikasi rapi agar mudah dibangun developer.</p>
              </div>
            </div>
          </div>
        </div>

        <section className="sec" id="keahlian">
          <p className="kick rv">Keahlian</p>
          <h2 className="rv">Alat dan kemampuan.</h2>
          <div className="skills">
            <div className="card sk rv">
              <h3>Desain</h3>
              <div className="row">
                <span>Figma</span>
                <span>95%</span>
              </div>
              <div className="meter">
                <i style={{ "--v": "95%" } as CSSProperties} />
              </div>
              <div className="row">
                <span>Prototyping</span>
                <span>90%</span>
              </div>
              <div className="meter">
                <i style={{ "--v": "90%" } as CSSProperties} />
              </div>
              <div className="row">
                <span>Riset pengguna</span>
                <span>85%</span>
              </div>
              <div className="meter">
                <i style={{ "--v": "85%" } as CSSProperties} />
              </div>
            </div>
            <div className="card sk rv" style={d(120)}>
              <h3>Teknis</h3>
              <div className="row">
                <span>HTML &amp; CSS</span>
                <span>88%</span>
              </div>
              <div className="meter">
                <i style={{ "--v": "88%" } as CSSProperties} />
              </div>
              <div className="row">
                <span>JavaScript</span>
                <span>70%</span>
              </div>
              <div className="meter">
                <i style={{ "--v": "70%" } as CSSProperties} />
              </div>
              <div className="row">
                <span>Motion design</span>
                <span>75%</span>
              </div>
              <div className="meter">
                <i style={{ "--v": "75%" } as CSSProperties} />
              </div>
            </div>
          </div>
          <div className="chips rv">
            <span className="chip">Design system</span>
            <span className="chip">Next.js</span>
            <span className="chip">Aksesibilitas</span>
            <span className="chip">Usability testing</span>
            <span className="chip">Wireframing</span>
            <span className="chip">Copywriting UX</span>
          </div>
        </section>

        <div className="full" id="layanan">
          <div className="in c">
            <p className="kick rv">Layanan</p>
            <h2 className="rv">Yang bisa saya bantu.</h2>
            <div className="svc" style={{ textAlign: "left" }}>
              <div className="card rv">
                <div className="ico">â—§</div>
                <h3>Desain UI/UX</h3>
                <p>Aplikasi mobile dan web, dari alur pengguna sampai layar akhir.</p>
              </div>
              <div className="card rv" style={d(100)}>
                <div className="ico">â–</div>
                <h3>Design system</h3>
                <p>Komponen dan panduan konsisten yang mempercepat tim Anda.</p>
              </div>
              <div className="card rv" style={d(200)}>
                <div className="ico">â—Ž</div>
                <h3>Riset &amp; uji coba</h3>
                <p>Usability testing untuk menemukan masalah sebelum rilis.</p>
              </div>
            </div>
          </div>
        </div>

        <section className="sec" id="jalan">
          <div className="c">
            <p className="kick rv">Perjalanan</p>
            <h2 className="rv">Pengalaman saya.</h2>
          </div>
          <ol className="tl">
            <li className="rv">
              <span className="yr">2026</span>
              <h3>UI/UX Designer Intern â€” Nama Perusahaan</h3>
              <p>Deskripsi contoh: merancang dan menguji alur produk bersama tim.</p>
            </li>
            <li className="rv">
              <span className="yr">2025</span>
              <h3>Freelance Web Designer</h3>
              <p>Deskripsi contoh: membuat website untuk klien kecil dari wireframe sampai rilis.</p>
            </li>
            <li className="rv">
              <span className="yr">2024</span>
              <h3>Ketua Divisi Desain â€” Nama Organisasi</h3>
              <p>Deskripsi contoh: memimpin tim desain untuk acara kampus.</p>
            </li>
          </ol>
        </section>

        <div className="full" id="testimoni">
          <div className="in c">
            <p className="kick rv">Testimoni</p>
            <h2 className="rv">Kata mereka.</h2>
            <div className="quotes" style={{ textAlign: "left" }}>
              <div className="card rv">
                <blockquote>
                  â€œAlur kasirnya jadi jauh lebih sederhana. Karyawan baru langsung bisa pakai.â€
                </blockquote>
                <cite>
                  <b>Nama Klien</b>Pemilik UMKM (contoh)
                </cite>
              </div>
              <div className="card rv" style={d(100)}>
                <blockquote>
                  â€œRapi, komunikatif, dan selalu tepat waktu. Handoff-nya sangat memudahkan developer.â€
                </blockquote>
                <cite>
                  <b>Nama Rekan</b>Frontend Developer (contoh)
                </cite>
              </div>
              <div className="card rv" style={d(200)}>
                <blockquote>
                  â€œRiset yang dibawa Qbil mengubah arah produk kami ke hal yang benar-benar
                  dibutuhkan.â€
                </blockquote>
                <cite>
                  <b>Nama Atasan</b>Product Manager (contoh)
                </cite>
              </div>
            </div>
          </div>
        </div>

        <section className="sec" id="faq">
          <div className="c">
            <p className="kick rv">FAQ</p>
            <h2 className="rv">Pertanyaan umum.</h2>
          </div>
          <div className="faq rv">
            <details>
              <summary>Apakah Anda menerima proyek freelance?</summary>
              <p>
                Ya, saya terbuka untuk proyek baru. Kirim ringkasan singkat dan kita diskusikan
                kebutuhannya.
              </p>
            </details>
            <details>
              <summary>Berapa lama satu proyek biasanya berjalan?</summary>
              <p>
                Tergantung cakupan. Landing page bisa 1â€“2 minggu, aplikasi penuh sekitar 4â€“8 minggu
                (contoh).
              </p>
            </details>
            <details>
              <summary>Apakah ikut menyerahkan file desain?</summary>
              <p>Ya, file Figma, design system, dan spesifikasi siap serah terima ke developer.</p>
            </details>
            <details>
              <summary>Bisa bekerja jarak jauh?</summary>
              <p>Bisa. Saya terbiasa kolaborasi remote dengan tim lintas zona waktu.</p>
            </details>
          </div>
        </section>

        <section className="sec c" id="kontak">
          <p className="cta rv">
            Ayo bikin <span className="grad">sesuatu</span> bareng.
          </p>
          <a
            className="btn rv"
            style={{ marginTop: "2.2rem", fontSize: "1.1rem", padding: "15px 32px" }}
            href="mailto:hello@contoh.id"
          >
            Kirim email
          </a>
          <div className="links rv">
            <a href="#kontak">LinkedIn</a>
            <a href="#kontak">Behance</a>
            <a href="#kontak">GitHub</a>
            <a href="#kontak">Instagram</a>
          </div>
        </section>
      </main>
      <footer>Â© 2026 Qbil Â· Data contoh, diperbarui setelah konten asli dikirim</footer>
    </>
  );
}