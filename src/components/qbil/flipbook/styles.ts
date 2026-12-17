/* Semua style flipbook ada di sini supaya komponen tidak bergantung pada versi globals.css. */
export const FLIPBOOK_CSS = `
/* ---------- Sampul (dipakai buku 3D & halaman sampul flipbook) ---------- */
.bkc{position:absolute;inset:0;display:flex;flex-direction:column;padding:9cqw 8.5cqw 8cqw 12cqw;color:#f5f5f7;text-align:left;overflow:hidden;font-family:var(--font,system-ui,sans-serif);
  background:radial-gradient(130% 90% at 0% 0%,#22345c 0%,rgba(34,52,92,0) 58%),radial-gradient(90% 70% at 100% 100%,rgba(41,151,255,.2),rgba(41,151,255,0) 60%),linear-gradient(165deg,#0d1424,#070a12)}
.bkc::after{content:"";position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(90deg,rgba(0,0,0,.42) 0,rgba(255,255,255,.1) 2.2%,rgba(0,0,0,.2) 4.6%,rgba(0,0,0,0) 10%),linear-gradient(115deg,rgba(255,255,255,.09),rgba(255,255,255,0) 38%)}
.bkc-back::after{background:linear-gradient(270deg,rgba(0,0,0,.42) 0,rgba(255,255,255,.1) 2.2%,rgba(0,0,0,.2) 4.6%,rgba(0,0,0,0) 10%)}
.bkc-venue{display:block;font-size:max(5.5px,2.9cqw);line-height:1.4;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:rgba(245,245,247,.66)}
.bkc-rule{display:block;width:11cqw;height:max(1px,.45cqw);margin:5cqw 0 6cqw;border-radius:2px;background:linear-gradient(90deg,#2997ff,#bf5af2)}
.bkc-title{display:block;font-size:max(9px,7.2cqw);line-height:1.12;font-weight:700;letter-spacing:-.03em;text-wrap:balance}
.bkc-au{display:block;margin-top:auto;font-size:max(6px,3.3cqw);line-height:1.5;color:rgba(245,245,247,.7)}
.bkc-foot{display:flex;justify-content:space-between;margin-top:5cqw;padding-top:4cqw;border-top:1px solid rgba(255,255,255,.14);font-size:max(6px,3cqw);font-weight:600;letter-spacing:.06em;color:rgba(245,245,247,.82)}
.bkc-back{align-items:center;justify-content:center;padding:10cqw}
.bkc-back .bkc-rule{margin:6cqw auto}
.bkc-mono{display:grid;place-items:center;width:20cqw;height:20cqw;border-radius:50%;border:1px solid rgba(255,255,255,.22);font-size:max(8px,6.4cqw);font-weight:700;letter-spacing:.04em}
.bkc-center{margin-top:0;text-align:center}

/* ---------- Buku 3D tertutup (di section) ---------- */
.pub-book{margin-top:1.8rem}
.bk{--bw:clamp(150px,17vw,200px);--ratio:.7727;position:relative;display:block;width:var(--bw);height:calc(var(--bw) / var(--ratio));margin:0;padding:0;border:0;background:none;color:inherit;cursor:pointer;perspective:1100px;-webkit-tap-highlight-color:transparent}
.bk[data-open="true"]{visibility:hidden}
.bk:focus-visible{outline:2px solid var(--acc,#2997ff);outline-offset:10px;border-radius:8px}
.bk-ground{position:absolute;left:4%;right:-10%;bottom:-24px;height:30px;pointer-events:none;background:radial-gradient(closest-side,rgba(0,0,0,.5),rgba(0,0,0,0));filter:blur(6px);transition:opacity .4s ease;opacity:.8}
.bk:hover .bk-ground{opacity:1}
.bk3d{--bd:calc(var(--bw) * .14);position:relative;width:var(--bw);height:calc(var(--bw) / var(--ratio,.7727));transform-style:preserve-3d}
.bk3d-tilt{transform:rotateY(24deg) rotateX(-6deg)}
.bk3d>span{position:absolute;display:block;backface-visibility:hidden}
.bk3d-front{inset:0;transform:translateZ(calc(var(--bd) / 2));border-radius:2px 6px 6px 2px;overflow:hidden;container-type:inline-size;box-shadow:0 40px 60px -30px rgba(0,0,0,.65)}
.bk3d-back{inset:0;transform:translateZ(calc(var(--bd) / -2)) rotateY(180deg);border-radius:6px 2px 2px 6px;background:#080b14}
.bk3d-spine{top:0;left:calc(var(--bd) / -2);width:var(--bd);height:100%;transform:rotateY(-90deg);background:linear-gradient(180deg,#18243f,#090e1a)}
.bk3d-spine::after{content:"";position:absolute;left:46%;top:6%;bottom:6%;width:max(1px,6%);background:linear-gradient(180deg,#2997ff,#bf5af2);opacity:.85}
.bk3d-edge{top:1.1%;left:calc(100% - (var(--bd) - 3px) / 2);width:calc(var(--bd) - 3px);height:97.8%;transform:rotateY(90deg);background:repeating-linear-gradient(90deg,#f7f7f9 0 1px,#d9d9de 1px 2px)}
.bk3d-top,.bk3d-bottom{left:1%;width:98%;height:calc(var(--bd) - 3px);background:repeating-linear-gradient(180deg,#f7f7f9 0 1px,#d9d9de 1px 2px)}
.bk3d-top{top:calc((var(--bd) - 3px) / -2);transform:rotateX(90deg)}
.bk3d-bottom{top:calc(100% - (var(--bd) - 3px) / 2);transform:rotateX(-90deg)}
.bk-cap{display:inline-flex;align-items:center;gap:.55rem;margin-top:2.3rem;padding:0;border:0;background:none;cursor:pointer;font:600 .88rem var(--font,system-ui,sans-serif);letter-spacing:-.01em;color:var(--acc,#2997ff)}
.bk-cap svg{width:15px;height:15px;transition:transform .4s cubic-bezier(.2,.8,.2,1)}
.bk-cap:hover svg{transform:translateX(3px)}
.bk-cap:focus-visible{outline:2px solid var(--acc,#2997ff);outline-offset:4px;border-radius:4px}

/* ---------- Viewer ---------- */
.fb{--fb-mute:rgba(245,245,247,.62);--fb-line:rgba(255,255,255,.13);position:fixed;inset:0;z-index:95;color:#f5f5f7;font-family:var(--font,system-ui,sans-serif);outline:none;overscroll-behavior:contain;-webkit-user-select:none;user-select:none}
.fb-backdrop{position:absolute;inset:0;background:radial-gradient(120% 90% at 50% 38%,#141b2e,#03050a 72%)}
.fb-stage{position:absolute;inset:0;display:flex;box-sizing:border-box;overflow:auto;overscroll-behavior:contain;scrollbar-width:none}
.fb-stage::-webkit-scrollbar{display:none}
.fb-stage[data-pan="true"]{cursor:grab}
.fb-stage[data-pan="true"].is-dragging{cursor:grabbing}
.fb-shift{position:relative;flex:none;margin:auto}
.fb-shift::after{content:"";position:absolute;left:3%;right:3%;bottom:-3.2%;height:7%;z-index:-1;pointer-events:none;background:radial-gradient(closest-side,rgba(0,0,0,.6),rgba(0,0,0,0));filter:blur(8px)}
.fb-book{position:relative}
.fb-book[data-lock="true"]{pointer-events:none}
.fb-host.stf__parent{min-width:0!important;min-height:0!important}

/* Cadangan CSS inti StPageFlip (aman jika paketnya sudah menyertakan yang sama) */
.stf__parent{position:relative;display:block;box-sizing:border-box;transform:translateZ(0);touch-action:pan-y}
.stf__wrapper{position:relative;width:100%;box-sizing:border-box}
.stf__block{position:absolute;width:100%;height:100%;box-sizing:border-box;perspective:2000px}
.stf__item{display:none;position:absolute;transform-style:preserve-3d}
.stf__outerShadow,.stf__innerShadow,.stf__hardShadow,.stf__hardInnerShadow{position:absolute;left:0;top:0}

.fb-page{background:#fff}
.fb-in{position:absolute;inset:0;overflow:hidden;container-type:inline-size;background:#fff}
.fb-page[data-density="hard"] .fb-in{background:#0a0f1c}
.fb-in img{display:block;width:100%;height:100%;object-fit:contain;opacity:0;transition:opacity .45s ease;pointer-events:none;-webkit-user-drag:none}
.fb-in.is-ready img{opacity:1}
.fb-in.is-loading::before{content:"";position:absolute;inset:0;background:linear-gradient(100deg,#f0f0f3 30%,#fafafc 50%,#f0f0f3 70%);background-size:220% 100%;animation:fb-shimmer 1.5s linear infinite}
.fb-page:not([data-density="hard"]) .fb-in::after{content:"";position:absolute;inset:0;pointer-events:none}
.fb-page.is-left .fb-in::after{background:linear-gradient(270deg,rgba(0,0,0,.2),rgba(0,0,0,.05) 5%,rgba(0,0,0,0) 12%)}
.fb-page.is-right .fb-in::after{background:linear-gradient(90deg,rgba(0,0,0,.22),rgba(0,0,0,.05) 5%,rgba(0,0,0,0) 12%)}
.fb.is-portrait .fb-in::after{display:none}
@keyframes fb-shimmer{to{background-position:-220% 0}}

.bkp{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:14cqw;color:#1d1d1f;font-family:var(--font,system-ui,sans-serif)}
.bkp-k{margin:0 0 4cqw;font-size:max(7px,2.8cqw);font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#86868b}
.bkp-t{margin:0;font-size:max(9px,3.7cqw);line-height:1.6;letter-spacing:-.005em}
.bkp-l{margin:6cqw 0 0;font-size:max(7px,2.8cqw);color:#86868b}

.fb-flight{position:absolute;left:0;top:0;z-index:5;opacity:0;pointer-events:none;transform-style:preserve-3d;transform-origin:50% 50%;width:var(--bw);height:calc(var(--bw) / var(--ratio,.7727))}

.fb-top{position:absolute;left:0;right:0;top:0;z-index:6;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:calc(env(safe-area-inset-top,0px) + 14px) clamp(14px,3vw,28px) 0;pointer-events:none}
.fb-top::before,.fb-bottom::before{content:"";position:absolute;left:0;right:0;z-index:-1;height:120px;pointer-events:none}
.fb-top::before{top:0;background:linear-gradient(180deg,rgba(3,5,10,.82),rgba(3,5,10,0))}
.fb-bottom::before{bottom:0;background:linear-gradient(0deg,rgba(3,5,10,.82),rgba(3,5,10,0))}
.fb-top>*{pointer-events:auto}
.fb-title{min-width:0;display:flex;flex-direction:column;gap:2px}
.fb-title b{font:600 .92rem/1.3 var(--font,system-ui,sans-serif);letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fb-title span{font-size:.74rem;color:var(--fb-mute);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fb-group{flex:none;display:flex;align-items:center;gap:4px;padding:5px;border-radius:999px;background:rgba(12,16,28,.74);border:1px solid var(--fb-line);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
.fb-sep{width:1px;height:20px;margin:0 4px;background:var(--fb-line)}
.fb-btn{display:grid;place-items:center;min-width:38px;height:38px;padding:0 4px;border:0;border-radius:999px;background:transparent;color:inherit;cursor:pointer;font:600 .78rem var(--font,system-ui,sans-serif);letter-spacing:.01em;transition:background .25s ease,opacity .25s ease,transform .25s ease}
.fb-btn:hover:not(:disabled){background:rgba(255,255,255,.14)}
.fb-btn:active:not(:disabled){transform:scale(.94)}
.fb-btn:disabled{opacity:.32;cursor:default}
.fb-btn:focus-visible{outline:2px solid var(--acc,#2997ff);outline-offset:2px}
.fb-btn svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.fb-zoom{min-width:50px;font-variant-numeric:tabular-nums;color:var(--fb-mute)}

.fb-bottom{position:absolute;left:0;right:0;bottom:0;z-index:6;display:flex;justify-content:center;padding:0 14px calc(env(safe-area-inset-bottom,0px) + 22px);pointer-events:none}
.fb-nav{pointer-events:auto;display:flex;align-items:center;gap:6px;padding:5px;border-radius:999px;background:rgba(12,16,28,.74);border:1px solid var(--fb-line);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
.fb-label{min-width:112px;padding:0 10px;text-align:center;font-size:.82rem;font-weight:500;font-variant-numeric:tabular-nums;letter-spacing:-.005em;white-space:nowrap}
.fb-progress{position:absolute;left:0;right:0;bottom:0;z-index:6;height:2px;background:rgba(255,255,255,.06);pointer-events:none}
.fb-progress i{display:block;height:100%;transform-origin:0 50%;background:linear-gradient(90deg,#2997ff,#bf5af2);transition:transform .6s cubic-bezier(.2,.8,.2,1)}

.fb-status{position:absolute;left:0;right:0;bottom:calc(env(safe-area-inset-bottom,0px) + 30px);z-index:6;display:flex;flex-direction:column;align-items:center;gap:10px;font-size:.86rem;color:var(--fb-mute);pointer-events:none}
.fb-status a,.fb-status button{pointer-events:auto}
.fb-dots{display:flex;gap:6px}
.fb-dots i{width:5px;height:5px;border-radius:50%;background:currentColor;animation:fb-dot 1.1s ease-in-out infinite}
.fb-dots i:nth-child(2){animation-delay:.15s}.fb-dots i:nth-child(3){animation-delay:.3s}
@keyframes fb-dot{0%,80%,100%{opacity:.25;transform:scale(.8)}40%{opacity:1;transform:scale(1)}}
.fb-link{color:#f5f5f7;font-weight:600;text-decoration:underline;text-underline-offset:3px}

@media (max-width:560px){
  .fb-title span{display:none}
  .fb-label{min-width:92px}
  .fb-zoom{display:none}
  .fb-top{gap:8px;padding-left:12px;padding-right:12px}
  .fb-btn{min-width:36px}
  .fb-sep{margin:0 2px}
}
@media (prefers-reduced-motion:reduce){
  .fb-in.is-loading::before,.fb-dots i{animation:none}
  .fb-in img,.fb-progress i{transition:none}
}
`;