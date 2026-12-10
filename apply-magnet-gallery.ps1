<#
  apply-magnet-gallery.ps1

  Galeri popup proyek: HAPUS scroll-trigger (pin + geser saat scroll), ganti jadi:
    - gambar bergeser kiri/kanan mengikuti posisi cursor saat cursor ada di area galeri
      (ujung kiri/kanan galeri = gambar pertama/terakhir), dengan gerakan halus (easing);
    - efek magnet: gambar yang dekat cursor tertarik ke arah cursor dan sedikit membesar,
      lalu kembali pelan-pelan saat cursor menjauh;
    - scroll popup normal, tidak ada lagi "dipaksa scroll gambar";
    - layar sentuh: galeri bisa di-swipe horizontal biasa (snap); keyboard: fokus + tombol panah.

  Prasyarat: apply-horizontal-gallery.ps1 sudah pernah dijalankan (komponen HGallery ada).
  File yang diubah: ProjectPopup.tsx, globals.css   (backup: *.bak3)

  Pakai (dari root project Next.js):
      powershell -ExecutionPolicy Bypass -File .\apply-magnet-gallery.ps1
  Opsi: -Root <folder>, -DryRun.  Aman dijalankan ulang.
#>
param(
  [string]$Root = (Get-Location).Path,
  [switch]$DryRun
)

$ErrorActionPreference = 'Stop'
$utf8 = New-Object System.Text.UTF8Encoding($false)

function Find-Src([string]$name) {
  $f = @(Get-ChildItem -Path $Root -Recurse -File -Filter $name -ErrorAction SilentlyContinue |
    Where-Object { $_.FullName -notmatch '[\\/](node_modules|\.next|\.git|out|dist|backup[^\\/]*|old[^\\/]*)[\\/]' })
  $f = @($f | Sort-Object { $_.FullName.Length })
  if ($f.Count -eq 0) { throw "File '$name' tidak ditemukan di '$Root'. Jalankan dari root project atau pakai -Root." }
  if ($f.Count -gt 1) { Write-Warning "Ada $($f.Count) file '$name', memakai: $($f[0].FullName)" }
  return $f[0].FullName
}

$popupPath = Find-Src 'ProjectPopup.tsx'
$cssPath   = Find-Src 'globals.css'

# ====================================================================
# 1) ProjectPopup.tsx : ganti komponen HGallery (ada di akhir file)
# ====================================================================
$component = @'

/* ---------- galeri: gambar bergeser mengikuti cursor + efek magnet (tanpa scroll-trigger) ---------- */
function HGallery({ items }: { items: { src: string; alt: string }[] }) {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const pin = pinRef.current;
    const track = trackRef.current;
    const bar = barRef.current;
    if (!pin || !track) return;
    // layar sentuh / tanpa hover: geser native (lihat CSS .pj-hg-pin:not(.is-mag))
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    pin.classList.add("is-mag");

    const reduce = prefersReduced();
    const figs = Array.from(track.children) as HTMLElement[];
    const cur = figs.map(() => ({ x: 0, y: 0, s: 1 }));
    const RADIUS = 340; // jarak (px) di mana gambar mulai "tertarik" ke cursor
    let dist = 0; // jarak geser horizontal total
    let x = 0; // posisi track sekarang
    let tx = 0; // posisi track yang dituju
    let px = 0;
    let py = 0;
    let inside = false;
    let raf = 0;
    let last = 0;

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      x += (tx - x) * (reduce ? 1 : 1 - Math.exp(-dt * 7));
      track.style.transform = `translate3d(${x}px,0,0)`;
      if (bar) bar.style.transform = `scaleX(${dist > 0 ? Math.min(1, Math.max(0, -x / dist)) : 0})`;

      let busy = Math.abs(tx - x) > 0.2;
      const km = 1 - Math.exp(-dt * 10);
      figs.forEach((f, i) => {
        let gx = 0;
        let gy = 0;
        let gs = 1;
        if (inside && !reduce) {
          // efek magnet: gambar yang dekat cursor tertarik ke arahnya + sedikit membesar
          const cx = f.offsetLeft + f.offsetWidth / 2 + x;
          const cy = track.offsetTop + f.offsetTop + f.offsetHeight / 2;
          const dx = px - cx;
          const dy = py - cy;
          const k = Math.max(0, 1 - Math.hypot(dx, dy) / RADIUS);
          const e = k * k * (3 - 2 * k);
          gx = Math.max(-18, Math.min(18, dx * 0.12 * e));
          gy = Math.max(-12, Math.min(12, dy * 0.12 * e));
          gs = 1 + 0.045 * e;
        }
        const c = cur[i];
        c.x += (gx - c.x) * km;
        c.y += (gy - c.y) * km;
        c.s += (gs - c.s) * km;
        f.style.transform = `translate3d(${c.x}px,${c.y}px,0) scale(${c.s})`;
        if (Math.abs(gx - c.x) > 0.05 || Math.abs(gy - c.y) > 0.05 || Math.abs(gs - c.s) > 0.001) busy = true;
      });
      raf = busy || inside ? requestAnimationFrame(frame) : 0;
    };
    const kick = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    const layout = () => {
      dist = Math.max(0, track.offsetWidth - pin.clientWidth);
      tx = Math.max(-dist, Math.min(0, tx));
      x = Math.max(-dist, Math.min(0, x));
      kick();
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = pin.getBoundingClientRect();
      px = e.clientX - r.left;
      py = e.clientY - r.top;
      inside = true;
      // 10% tepi kiri/kanan = ujung galeri, jadi gambar pertama/terakhir mudah dijangkau
      const u = Math.min(1, Math.max(0, (px / r.width - 0.1) / 0.8));
      tx = -u * dist;
      kick();
    };
    const onLeave = () => {
      inside = false;
      kick();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      tx = Math.max(-dist, Math.min(0, tx + (e.key === "ArrowRight" ? -180 : 180)));
      kick();
    };

    layout();
    pin.addEventListener("pointermove", onMove);
    pin.addEventListener("pointerleave", onLeave);
    pin.addEventListener("keydown", onKey);
    const ro = new ResizeObserver(layout);
    ro.observe(pin);
    ro.observe(track);
    return () => {
      cancelAnimationFrame(raf);
      pin.removeEventListener("pointermove", onMove);
      pin.removeEventListener("pointerleave", onLeave);
      pin.removeEventListener("keydown", onKey);
      ro.disconnect();
      pin.classList.remove("is-mag");
      figs.forEach((f) => (f.style.transform = ""));
    };
  }, [items]);

  return (
    <div className="pj-hg">
      <div
        ref={pinRef}
        className="pj-hg-pin"
        tabIndex={0}
        role="group"
        aria-label="Galeri proyek. Gerakkan kursor ke kiri atau kanan, atau gunakan tombol panah."
      >
        <div ref={trackRef} className="pj-hg-track">
          {items.map((g) => (
            <figure className="pj-hg-shot" key={g.src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={g.src} alt={g.alt} draggable={false} decoding="async" />
            </figure>
          ))}
        </div>
        <span className="pj-hg-bar" aria-hidden="true">
          <i ref={barRef} />
        </span>
      </div>
    </div>
  );
}
'@

$raw  = [System.IO.File]::ReadAllText($popupPath)
$crlf = $raw.Contains("`r`n")
$t    = $raw.Replace("`r`n", "`n")

if ($t.Contains('efek magnet: gambar yang dekat cursor')) {
  Write-Host "SKIP  $(Split-Path $popupPath -Leaf) (sudah terpasang)" -ForegroundColor Yellow
} else {
  if (-not $t.Contains('<HGallery items={gallery} />')) {
    throw "Komponen <HGallery> belum dipakai di $(Split-Path $popupPath -Leaf). Jalankan apply-horizontal-gallery.ps1 dulu."
  }
  $idx = $t.IndexOf('/* ---------- galeri:')
  if ($idx -lt 0) { throw "Komentar penanda HGallery lama tidak ditemukan di $(Split-Path $popupPath -Leaf)." }
  $tail = $t.Substring($idx)
  if (-not $tail.Contains('function HGallery') -or [regex]::IsMatch($tail, '(?m)^export ')) {
    throw "Setelah penanda HGallery ada kode lain (bukan hanya HGallery). Hentikan agar tidak menimpa kode lain."
  }
  $t = $t.Substring(0, $idx).TrimEnd("`n") + "`n" + $component
  if ($crlf) { $t = $t.Replace("`n", "`r`n") }

  if ($DryRun) {
    Write-Host "DRY   $(Split-Path $popupPath -Leaf): HGallery lama siap diganti" -ForegroundColor Cyan
  } else {
    Copy-Item $popupPath "$popupPath.bak3" -Force
    [System.IO.File]::WriteAllText($popupPath, $t, $utf8)
    Write-Host "OK    $(Split-Path $popupPath -Leaf) (HGallery diganti versi cursor + magnet, backup .bak3)" -ForegroundColor Green
  }
}

# ====================================================================
# 2) globals.css (ditambahkan di akhir file, menimpa aturan pin/sticky lama)
# ====================================================================
$css = @'


/* hg-magnet: galeri digerakkan cursor (tanpa pin / scroll-trigger) */
.pj-hg{height:auto !important}
.pj-hg-pin{position:relative;top:auto;overflow-x:auto;overflow-y:hidden;padding-top:16px;scrollbar-width:none;scroll-snap-type:x proximity}
.pj-hg-pin::-webkit-scrollbar{display:none}
.pj-hg-pin.is-mag{overflow:hidden;cursor:ew-resize;scroll-snap-type:none}
.pj-hg-pin:focus-visible{outline:2px solid var(--acc);outline-offset:-2px;border-radius:16px}
.pj-hg-track{position:relative;transition:none;will-change:transform}
.pj-hg-shot{scroll-snap-align:center;will-change:transform}
.pj-hg-bar{margin-top:22px}
.pj-hg-pin:not(.is-mag) .pj-hg-bar{display:none}
'@
$cssRaw = [System.IO.File]::ReadAllText($cssPath)
if (-not $cssRaw.Contains('.pj-hg')) {
  throw "CSS galeri (.pj-hg) belum ada. Jalankan apply-horizontal-gallery.ps1 dulu."
}
if ($cssRaw.Contains('hg-magnet')) {
  Write-Host "SKIP  $(Split-Path $cssPath -Leaf) (sudah terpasang)" -ForegroundColor Yellow
} elseif ($DryRun) {
  Write-Host "DRY   $(Split-Path $cssPath -Leaf): CSS akan ditambahkan" -ForegroundColor Cyan
} else {
  Copy-Item $cssPath "$cssPath.bak3" -Force
  if ($cssRaw.Contains("`r`n")) { $css = $css.Replace("`n", "`r`n") }
  [System.IO.File]::AppendAllText($cssPath, $css, $utf8)
  Write-Host "OK    $(Split-Path $cssPath -Leaf) (CSS ditambahkan, backup .bak3)" -ForegroundColor Green
}

Write-Host "`nSelesai. Buka popup proyek (mis. Indotrading AI), arahkan cursor ke galeri." -ForegroundColor Cyan
