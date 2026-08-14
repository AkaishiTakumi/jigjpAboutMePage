const cursor = document.getElementById("customCursor");
let pc = 0;
document.addEventListener("mousemove", function (e) {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
  pc++;
  if (pc % 2 !== 0) return;
  const p = document.createElement("div");
  p.className = "cursor-particle";
  p.style.left = e.clientX + "px";
  p.style.top = e.clientY + "px";
  document.body.appendChild(p);
  setTimeout(function () {
    p.remove();
  }, 500);
});

// ===== 応用D: 現在時刻 =====
function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, "0");
  const m = String(now.getMinutes()).padStart(2, "0");
  const s = String(now.getSeconds()).padStart(2, "0");
  document.getElementById("clock").textContent = h + ":" + m + ":" + s;
}
updateClock();
setInterval(updateClock, 1000);
