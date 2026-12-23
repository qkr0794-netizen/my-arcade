/* 방명록 — 기존 사이트와 같은 저장 이름을 써서 이미 남긴 글이 그대로 보임 */
const KEY = "portfolio-guestbook";
const form = document.getElementById("guestForm");
const list = document.getElementById("entries");
const nickEl = document.getElementById("nick");
const msgEl = document.getElementById("msg");
const countEl = document.getElementById("count");   // 글 개수 (있을 때만)
const charEl = document.getElementById("char");     // 글자 수 (있을 때만)

const load = () => {
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; }
};
const save = (items) => localStorage.setItem(KEY, JSON.stringify(items));

function render() {
  const items = load();
  if (countEl) countEl.textContent = items.length;
  list.innerHTML = "";
  if (!items.length) {
    list.innerHTML = '<li class="empty">아직 남겨진 글이 없어요.<br>첫 번째 소감을 남겨 주세요!</li>';
    return;
  }
  items.forEach((it, i) => {
    const li = document.createElement("li");
    li.className = "entry";
    const meta = document.createElement("div");
    meta.className = "meta";
    const name = document.createElement("b");
    name.textContent = it.nick;
    const date = document.createElement("span");
    date.textContent = it.date;
    meta.append(name, date);
    const msg = document.createElement("div");
    msg.className = "msg";
    msg.textContent = it.msg;
    const del = document.createElement("button");
    del.className = "del";
    del.type = "button";
    del.textContent = "삭제";
    del.setAttribute("aria-label", `${it.nick}님의 글 삭제`);
    del.onclick = () => {
      if (!confirm("이 글을 삭제할까요?")) return;
      const all = load(); all.splice(i, 1); save(all); render();
    };
    li.append(meta, msg, del);
    list.appendChild(li);
  });
}

const updateChar = () => { if (charEl) charEl.textContent = `${msgEl.value.length}/300`; };
msgEl.addEventListener("input", updateChar);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nick = nickEl.value.trim();
  const msg = msgEl.value.trim();
  if (!nick || !msg) return;
  const d = new Date();
  const date = `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  const items = load();
  items.unshift({ nick, msg, date });
  save(items);
  form.reset();
  updateChar();
  render();
});

render();
