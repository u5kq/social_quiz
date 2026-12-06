let prefectureSvgPromise = null;
function renderImageVisual(q) {
  if (q.mapCode) {
    setTimeout(() => loadPrefectureMap(q.mapCode), 0);
    return '<p class="quiz-intro">日本地図を観察して、色がついた都道府県を見つけよう。</p><div class="visual-stage" style="flex-direction:column"><div id="prefMapLoading" class="muted">日本地図を準備中…</div></div>';
  }
  const art = {
    "🌙": '<svg viewBox="0 0 520 230" role="img" aria-label="太陽、地球、月の位置関係"><circle cx="85" cy="110" r="42" fill="#f4c65e"/><path d="M165 110Q270 8 385 110" fill="none" stroke="#aab9b0" stroke-dasharray="5 7" stroke-width="2"/><circle cx="280" cy="110" r="43" fill="#6d9dc1"/><path d="M255 85l18-9 13 11-7 13-18 3zM292 119l17 8-8 17-17-4z" fill="#75a77b"/><circle cx="415" cy="110" r="19" fill="#e7e8e4" stroke="#9da49f" stroke-width="2"/><text x="85" y="190" text-anchor="middle" fill="#755d26" font-size="15">太陽</text><text x="280" y="190" text-anchor="middle" fill="#46677f" font-size="15">地球</text><text x="415" y="155" text-anchor="middle" fill="#66716a" font-size="15">月</text></svg>',
    "△": '<svg viewBox="0 0 520 230" role="img" aria-label="三角形の内角"><path d="M100 185 250 30 420 185Z" fill="#dcebe1" stroke="#47795b" stroke-width="5"/><path d="M125 185h38v-39" fill="none" stroke="#47795b" stroke-width="2"/><path d="M100 185Q120 160 140 185M420 185Q393 160 380 185M250 30Q235 55 270 52" fill="none" stroke="#d18c48" stroke-width="4"/><text x="260" y="215" text-anchor="middle" fill="#45614e" font-size="16">三角形の3つの角に注目</text></svg>',
    "📖": '<svg viewBox="0 0 520 230" role="img" aria-label="比喩表現のイメージ"><path d="M45 45Q130 22 250 62V190Q130 150 45 175Z" fill="#fff" stroke="#7997ba" stroke-width="3"/><path d="M475 45Q390 22 270 62V190Q390 150 475 175Z" fill="#fff" stroke="#7997ba" stroke-width="3"/><path d="M260 62V190" stroke="#7997ba" stroke-width="3"/><circle cx="130" cy="105" r="34" fill="#e7c76c"/><path d="M345 130q-25-42 0-66 25 24 0 66M345 130q-34-17-42-43 36-6 42 43M345 130q34-17 42-43-36-6-42 43" fill="#76a783"/><text x="130" y="165" text-anchor="middle" font-size="15" fill="#586c7c">たとえるもの</text><text x="345" y="165" text-anchor="middle" font-size="15" fill="#586c7c">表したいもの</text></svg>',
    "🚉": '<svg viewBox="0 0 520 230" role="img" aria-label="駅に到着する列車"><path d="M55 175H465" stroke="#687d70" stroke-width="5"/><path d="M100 175V65H420V175" fill="#f7faf7" stroke="#8ca596" stroke-width="4"/><path d="M155 175V105Q155 75 185 75H335Q365 75 365 105V175Z" fill="#d9e8df" stroke="#537c64" stroke-width="4"/><rect x="185" y="97" width="55" height="38" rx="5" fill="#91b4c4"/><rect x="280" y="97" width="55" height="38" rx="5" fill="#91b4c4"/><circle cx="205" cy="178" r="12" fill="#35443b"/><circle cx="315" cy="178" r="12" fill="#35443b"/><text x="260" y="45" text-anchor="middle" font-size="19" font-weight="700" fill="#486454">STATION</text></svg>'
  };
  return '<div class="visual-stage">' + (art[q.visual] || '<div style="font-size:72px">' + (q.visual || "🔎") + '</div>') + '</div>';
}
async function loadPrefectureMap(code) {
  if (!document.getElementById("prefMapLoading")) return;
  try {
    if (!prefectureSvgPromise) prefectureSvgPromise = fetch("./assets/prefectures.svg").then(r => { if (!r.ok) throw new Error("map"); return r.text(); });
    const raw = await prefectureSvgPromise;
    const host = document.getElementById("prefMapLoading");
    if (!host) return;
    const doc = new DOMParser().parseFromString(raw, "image/svg+xml");
    const svg = doc.documentElement;
    svg.querySelectorAll(".prefectures g").forEach(g => { if (g.getAttribute("data-code") === code) g.classList.add("is-target"); });
    svg.setAttribute("class", "pref-map");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "色がついた都道府県を探す日本地図");
    host.parentElement.innerHTML = svg.outerHTML + '<div class="map-caption">緑色の都道府県を見つけよう</div>';
  } catch (e) {
    const host = document.getElementById("prefMapLoading");
    if (host) host.textContent = "地図を読み込めませんでした。ページを再読み込みしてください。";
  }
}