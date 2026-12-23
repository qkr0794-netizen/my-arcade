/* 전구 가랜드: 4개의 늘어진 줄을 따라 전구 배치 */
(function () {
  const g = document.getElementById("garland");
  const colors = ["#FF5A4E", "#FFD25E", "#5FE08F", "#6EB8FF", "#FF8BD0"];
  const swags = 4, perSwag = 7;
  let n = 0;
  for (let s = 0; s < swags; s++) {
    for (let k = 0; k < perSwag; k++) {
      const u = (k + 0.5) / perSwag;               // 줄 하나 안에서의 위치 (0~1)
      const b = document.createElement("span");
      b.className = "bulb";
      b.style.left = ((s + u) / swags * 100) + "%";
      b.style.top = (14 * 4 * u * (1 - u) + 1) + "px";  // 늘어진 곡선 높이
      b.style.setProperty("--c", colors[n % colors.length]);
      b.style.animationDelay = (n * 0.37 % 2.4).toFixed(2) + "s";
      g.appendChild(b); n++;
    }
  }
})();

/* 산 아래 전나무 실루엣 */
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const g = document.getElementById("trees");
  const trees = [[30,60],[80,82],[128,54],[290,70],[335,92],[380,58],[600,66],[648,88],[700,60],
                 [930,74],[978,96],[1030,62],[1190,70],[1240,90],[1292,64],[1360,80],[1410,58]];
  trees.forEach(([x, h]) => {
    const base = 182, w = h * 0.36;
    // 위에서부터 작은 층 → 큰 층 (층 시작, 층 끝, 폭 비율)
    [[0, 0.45, 0.55], [0.22, 0.75, 0.8], [0.45, 1, 1]].forEach(([t, b, s]) => {
      const p = document.createElementNS(NS, "polygon");
      const yTop = base - h + t * h, yBot = base - h + b * h, hw = w * s;
      p.setAttribute("points", `${x},${yTop} ${x - hw},${yBot} ${x + hw},${yBot}`);
      g.appendChild(p);
    });
  });
})();

/* 방명록 */
const KEY = "portfolio-guestbook";
const form = document.getElementById("guestForm");
const list = document.getElementById("entries");

const load = () => JSON.parse(localStorage.getItem(KEY) || "[]");
const save = (items) => localStorage.setItem(KEY, JSON.stringify(items));

function render() {
  const items = load();
  list.innerHTML = "";
  if (!items.length) {
    list.innerHTML = '<li class="empty">아직 남겨진 글이 없어요.<br>첫 번째 소감을 남겨 주세요! ✨</li>';
    return;
  }
  items.forEach((it, i) => {
    const li = document.createElement("li");
    li.className = "entry";
    const meta = document.createElement("div");
    meta.className = "meta";
    const name = document.createElement("b");
    name.textContent = it.nick;
    meta.append(name, it.date);
    const msg = document.createElement("div");
    msg.className = "msg";
    msg.textContent = it.msg;
    const del = document.createElement("button");
    del.className = "del";
    del.textContent = "삭제";
    del.onclick = () => {
      if (!confirm("이 글을 삭제할까요?")) return;
      const all = load(); all.splice(i, 1); save(all); render();
    };
    li.append(meta, msg, del);
    list.appendChild(li);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nick = document.getElementById("nick").value.trim();
  const msg = document.getElementById("msg").value.trim();
  if (!nick || !msg) return;
  const d = new Date();
  const date = `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  const items = load();
  items.unshift({ nick, msg, date });
  save(items);
  form.reset();
  render();
});

render();
