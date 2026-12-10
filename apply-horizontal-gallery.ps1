<#
  apply-horizontal-gallery.ps1

  Galeri di popup proyek: dari grid 2 kolom -> Scroll-Triggered Horizontal Scrolling.
  Saat popup di-scroll ke bawah, galeri "dipaku" (sticky) di tengah layar dan gambar
  bergeser ke kanan (kiri -> kanan sesuai urutan di projectDetails.gallery).
  Semua gambar tingginya sama, lebarnya mengikuti rasio asli, ada progress bar tipis.

  File yang diubah: ProjectPopup.tsx, globals.css   (backup: *.bak)

  Pakai (dari root project Next.js):
      powershell -ExecutionPolicy Bypass -File .\apply-horizontal-gallery.ps1
  Opsi:
      -Root <folder>   folder pencarian file (default: folder saat ini)
      -DryRun          hanya cek, tidak menulis apa pun
  Aman dijalankan ulang.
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
# 1) ProjectPopup.tsx
# ====================================================================
$component = @'

/* ---------- galeri: scroll vertikal menggeser gambar ke kanan (sticky + horizontal) ---------- */
function HGallery({ items }: { items: { src: string; alt: string }[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const pin = pinRef.current;
    const track = trackRef.current;
    const bar = barRef.current;
    if (!wrap || !pin || !track) return;
    const scroller = (wrap.closest(".pj-scroll") ?? wrap.closest(".pj-body")) as HTMLElement | null;
    if (!scroller) return;

    let dist = 0; // jarak geser horizontal total
    let stick = 0; // posisi sticky dari atas area scroll (galeri di tengah)

    const update = () => {
      if (dist <= 0) {
        track.style.transform = "translate3d(0,0,0)";
        if (bar) bar.style.transform = "scaleX(0)";
        return;
      }
      const r = wrap.getBoundingClientRect().top - scroller.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, (stick - r) / dist));
      track.style.transform = `translate3d(${-p * dist}px,0,0)`;
      if (bar) bar.style.transform = `scaleX(${p})`;
    };

    const layout = () => {
      const pinH = pin.offsetHeight;
      dist = Math.max(0, track.offsetWidth - pin.clientWidth);
      stick = Math.max(0, (scroller.clientHeight - pinH) / 2);
      pin.style.top = `${stick}px`;
      wrap.style.height = dist > 0 ? `${pinH + dist}px` : "auto";
      update();
    };

    layout();
    scroller.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(layout);
    ro.observe(scroller);
    ro.observe(track);
    return () => {
      scroller.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, [items]);

  return (
    <div ref={wrapRef} className="pj-hg">
      <div ref={pinRef} className="pj-hg-pin">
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

if ($t.Contains('function HGallery')) {
  Write-Host "SKIP  $(Split-Path $popupPath -Leaf) (sudah terpasang)" -ForegroundColor Yellow
} else {
  $pattern = '<div className=\{`pj-gallery.*?</figure>\s*\)\)\}\s*</div>'
  $ms = [regex]::Matches($t, $pattern, [System.Text.RegularExpressions.RegexOptions]::Singleline)
  if ($ms.Count -ne 1) {
    throw "Blok galeri lama di $(Split-Path $popupPath -Leaf) tidak ditemukan persis 1x (ketemu $($ms.Count)x). File sudah berubah dari versi yang saya lihat?"
  }
  $m = $ms[0]
  $t = $t.Remove($m.Index, $m.Length).Insert($m.Index, '<HGallery items={gallery} />')
  $t = $t.TrimEnd("`n") + "`n" + $component
  if ($crlf) { $t = $t.Replace("`n", "`r`n") }

  if ($DryRun) {
    Write-Host "DRY   $(Split-Path $popupPath -Leaf): blok galeri ditemukan, siap diganti" -ForegroundColor Cyan
  } else {
    Copy-Item $popupPath "$popupPath.bak" -Force
    [System.IO.File]::WriteAllText($popupPath, $t, $utf8)
    Write-Host "OK    $(Split-Path $popupPath -Leaf) (galeri diganti HGallery, backup .bak dibuat)" -ForegroundColor Green
  }
}

# ====================================================================
# 2) globals.css (ditambahkan di akhir file)
# ====================================================================
$css = @'

/* ---------- galeri popup: scroll-triggered horizontal scrolling ---------- */
.pj-hg{margin-top:.9rem;margin-inline:-44px}
.pj-hg-pin{position:sticky;top:0;overflow:hidden;display:grid;gap:14px}
.pj-hg-track{display:flex;align-items:center;gap:14px;width:max-content;padding-inline:44px;transition:transform .45s cubic-bezier(.2,.8,.2,1);will-change:transform}
.pj-hg-shot{flex:none;height:clamp(200px,44vh,380px);margin:0;border-radius:16px;overflow:hidden;border:1px solid var(--line);background:var(--bg2)}
.pj-hg-shot img{display:block;height:100%;width:auto;max-width:none;user-select:none;-webkit-user-drag:none}
.pj-hg-bar{display:block;height:2px;margin-inline:44px;border-radius:2px;background:var(--line);overflow:hidden}
.pj-hg-bar i{display:block;height:100%;background:var(--acc);transform:scaleX(0);transform-origin:left}
@media (max-width:600px){.pj-hg{margin-inline:-22px}.pj-hg-track{padding-inline:22px}.pj-hg-bar{margin-inline:22px}.pj-hg-shot{height:clamp(180px,38vh,300px)}}
@media (prefers-reduced-motion:reduce){.pj-hg-track{transition:none}}

/* hg-fix: kunci kolom grid supaya track galeri tidak melebarkan popup */
.pj-more{grid-template-columns:minmax(0,1fr)}
.pj-sec{min-width:0}
.pj-hg-pin{display:block}
.pj-hg-bar{margin-top:14px}
'@
$cssRaw = [System.IO.File]::ReadAllText($cssPath)
if ($cssRaw.Contains('.pj-hg')) {
  Write-Host "SKIP  $(Split-Path $cssPath -Leaf) (sudah terpasang)" -ForegroundColor Yellow
} elseif ($DryRun) {
  Write-Host "DRY   $(Split-Path $cssPath -Leaf): CSS akan ditambahkan" -ForegroundColor Cyan
} else {
  Copy-Item $cssPath "$cssPath.bak" -Force
  if ($cssRaw.Contains("`r`n")) { $css = $css.Replace("`n", "`r`n") }
  [System.IO.File]::AppendAllText($cssPath, $css, $utf8)
  Write-Host "OK    $(Split-Path $cssPath -Leaf) (CSS ditambahkan, backup .bak dibuat)" -ForegroundColor Green
}

Write-Host "`nSelesai. Buka popup proyek yang punya gallery (mis. Indotrading AI) lalu scroll ke bawah." -ForegroundColor Cyan
