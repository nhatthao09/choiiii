let selectedPhim = '';
let selectedMon = '';
let selectedQuan = '';

function nextPage(pageNumber) {
  const pages = document.querySelectorAll(".page");
  pages.forEach((p) => p.classList.remove("active"));
  document.getElementById("page" + pageNumber).classList.add("active");

  if (pageNumber === 5) {
    document.getElementById("ketqua").innerText =
      `Chị chọn phim: ${selectedPhim}, món ăn: ${selectedMon}, quán uống: ${selectedQuan}.`;
    sendDataToSheet(selectedPhim, selectedMon, selectedQuan);
  }
}

function highlightOption(el, containerId) {
  const container = document.getElementById(containerId);
  container.querySelectorAll(".option").forEach(opt => opt.classList.remove("selected"));
  el.classList.add("selected");
}

function chonPhim(phim) {
  selectedPhim = phim;
  highlightOption(event.currentTarget, 'page2');
}

function chonMon(mon) {
  selectedMon = mon;
  highlightOption(event.currentTarget, 'page3');
}

function chonQuan(quan) {
  selectedQuan = quan;
  highlightOption(event.currentTarget, 'page4');
}

function sendDataToSheet(phim, mon, quan) {
  fetch("https://script.google.com/macros/s/AKfycby4bHySlyDm78X8GWUDPg5NNMncj8qRoQhhaHnvaW7gDLeDRHbh_v5DQFqwCgq8wKxg0A/exec", {
    method: "POST",
    mode: "no-cors", // tránh lỗi CORS
    headers: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: new URLSearchParams({
      movie: phim,
      food: mon,
      cafe: quan
    })
  });
}
function createHeartPage5() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 2 + Math.random() * 3 + "s";
  heart.style.opacity = Math.random();
  document.getElementById("heart-container-page5").appendChild(heart);
  setTimeout(() => heart.remove(), 5000);
}
setInterval(() => {
  if (document.getElementById("page5").classList.contains("active")) {
    createHeartPage5();
  }
}, 300);
