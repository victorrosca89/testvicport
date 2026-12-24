// Preferințe de interfață (în acest browser), meniul „Setări” și scurtături.
(() => {
  const def = { density: "normal", size: "100", anim: true, season: true, emoji: "vicport", reduce: false, preview: true, newtab: true, accent: "#24558c", font: "default" };
  let p = def; try { p = { ...def, ...JSON.parse(localStorage.getItem("vp-prefs") || "{}") }; } catch {}
  window.vpPrefs = p;
  const zoom = { compact: .92, normal: 1, relaxed: 1.08 }[p.density] * (p.size / 100);
  const fonts = { serif: "Newsreader, Georgia, serif", system: "system-ui, sans-serif", mono: "'JetBrains Mono', monospace" };
  const css = `:root { --accent: ${p.accent}; } main { zoom: ${zoom}; }` + (fonts[p.font] ? `body { --font-ui: ${fonts[p.font]}; font-family: ${fonts[p.font]}; }` : "") + (p.anim ? "" : "*, *::before, *::after { animation: none !important; transition: none !important; }") +
    (p.reduce ? "* { backdrop-filter: none !important; -webkit-backdrop-filter: none !important; } .color-bg { display: none; }" : "") + (p.season ? "" : ".snow-sky, .snow-yard { display: none !important; }");
  document.head.appendChild(document.createElement("style")).textContent = css;
  if (p.newtab) addEventListener("click", (e) => { const a = e.target.closest?.('a[href^="http"]'); if (a && a.host !== location.host) { a.target = "_blank"; a.rel = "noopener"; } }, true);
  const go = { f: "feed/", c: "chat/", s: "setari/", d: "about/", v: "saved/", i: "inbox/" };
  let g = 0;
  addEventListener("keydown", (e) => { if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest("input, textarea, select, [contenteditable]")) return;
    const k = e.key.toLowerCase(); if (g && Date.now() - g < 1200 && go[k]) location.href = go[k]; else if (k === "?") location.href = "setari/#scurtaturi"; g = k === "g" ? Date.now() : 0; });
  document.addEventListener("DOMContentLoaded", () => { const foot = document.body.appendChild(document.createElement("div")); foot.style.cssText = "text-align:center;padding:18px 12px 90px;font:13px system-ui";
    const terms = foot.appendChild(document.createElement("a")); terms.href = "termeni/"; terms.textContent = "Termeni și condiții";
    const rep = foot.appendChild(document.createElement("button")); rep.type = "button"; rep.textContent = "Raportează o problemă"; rep.style.cssText = "margin-left:16px;border:0;background:none;text-decoration:underline;cursor:pointer;font:inherit";
    rep.onclick = async () => { const reason = prompt("Ce vrei să raportezi?"); if (!reason?.trim()) return;
      try { const { getIdToken } = await import("./firebase.js?v=20261224a"); const fd = new FormData(); fd.append("reason", reason); fd.append("url", location.href);
        const r = await fetch((window.VICPORT_API_BASE || "https://victorrosca89-room89.hf.space") + "/api/reports", { method: "POST", body: fd, headers: { Authorization: "Bearer " + (await getIdToken()) } });
        if (!r.ok) throw 0; alert("Raportarea a fost trimisă."); } catch { alert("Nu s-a trimis. Autentifică-te și încearcă din nou."); } };
    const studio = document.getElementById("studioPage"); if (studio) { const n = document.createElement("p"); n.style.cssText = "text-align:center;font:13px system-ui;margin:0 16px"; n.innerHTML = 'Documentele se salvează în dosarul tău VicPort; administratorul are acces la ele. Folosind Studio accepți <a href="termeni/">Termenii și condițiile</a>.'; studio.after(n); }
    const act = document.querySelector(".nav-actions"); if (act) { const d = document.createElement("a"); d.href = "instalare/"; d.title = "Instalează aplicația"; d.setAttribute("aria-label", d.title); d.style.cssText = "display:grid;place-items:center;flex:none;width:40px;height:40px;border-radius:12px;background:#fff;border:1px solid #dfe3ea"; d.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true"><path d="M12 4V14.5M12 14.5L7.5 10M12 14.5L16.5 10M5 19.5H19" stroke="#111111" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'; act.prepend(d); } const nav = document.querySelector(".nav-links"); if (!nav) return;
    const st = document.createElement("a"); st.href = "studio/"; st.textContent = "Studio";  if (document.getElementById("studioPage")) { nav.querySelectorAll(".active").forEach((x) => x.classList.remove("active")); st.classList.add("active"); } nav.appendChild(st);
    const a = document.createElement("a"); a.href = "setari/"; a.textContent = "Setări"; if (document.getElementById("settingsPage")) { nav.querySelectorAll(".active").forEach((x) => x.classList.remove("active")); a.className = "active"; } nav.appendChild(a); });
})();
