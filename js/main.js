document.addEventListener('DOMContentLoaded', () => {
  // ------------------- Бургер меню -------------------
  const burger = document.getElementById('burger');
  const navList = document.getElementById('nav-list');

  if (burger && navList) {
    burger.addEventListener('click', () => {
      navList.classList.toggle('active');
      burger.classList.toggle('open');
    });
  }

  // ------------------- Подменю для мобильных -------------------
  document.querySelectorAll('.has-submenu').forEach(submenuParent => {
    const toggleLink = submenuParent.querySelector('.submenu-toggle');
    if (!toggleLink) return;

    toggleLink.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        submenuParent.classList.toggle('open');
      }
    });
  });

  // ------------------- Галерея -------------------
  function renderGallery(dataArray, containerId, limit = null) {
    const container = document.getElementById(containerId);
    if (!container || !dataArray) return;

    container.innerHTML = "";

    const itemsToShow = limit ? dataArray.slice(0, limit) : dataArray;

    itemsToShow.forEach(item => {
      let el;
      if (item.type === "video") {
        el = document.createElement("video");
        el.src = item.src;
        el.controls = true;
      } else {
        el = document.createElement("img");
        el.src = item.src;
      }
      el.dataset.title = item.title || "";
      container.appendChild(el);
    });
  }

  function renderGalleryPreview(dataArray, containerId, allLink) {
    renderGallery(dataArray, containerId, 5);

    const container = document.getElementById(containerId);
    const allBtn = document.createElement("button");
    allBtn.textContent = "Посмотреть все";
    allBtn.className = "gallery-all-btn";
    allBtn.onclick = () => { window.location.href = allLink; };
    container.appendChild(allBtn);
  }

  // ------------------- Главная страница -------------------
  if (document.getElementById("afisha-gallery") && typeof afisha !== 'undefined') {
    renderGalleryPreview(afisha, "afisha-gallery", "afisha.html");
  }

  if (document.getElementById("events-gallery") && typeof events !== 'undefined') {
    renderGalleryPreview(events, "events-gallery", "events.html");
  }

  // ------------------- Страницы afisha.html / events.html -------------------
  // Если на странице только галерея
  if (document.getElementById("full-afisha-gallery") && typeof afisha !== 'undefined') {
    renderGallery(afisha, "full-afisha-gallery");
  }

  if (document.getElementById("full-events-gallery") && typeof events !== 'undefined') {
    renderGallery(events, "full-events-gallery");
  }

  // ------------------- Модальное окно -------------------
  const modal = document.getElementById("modal");
  const modalImg = document.getElementById("modal-img");
  const modalVideo = document.getElementById("modal-video");
  const modalTitle = document.getElementById("modal-title");
  const span = document.getElementsByClassName("close")[0];

  function openModal(e) {
    modal.style.display = "block";
    if (e.target.tagName === "IMG") {
      modalImg.src = e.target.src;
      modalImg.style.display = "block";
      modalVideo.style.display = "none";
      modalTitle.innerText = e.target.dataset.title;
    } else if (e.target.tagName === "VIDEO") {
      modalVideo.src = e.target.src;
      modalVideo.style.display = "block";
      modalImg.style.display = "none";
      modalTitle.innerText = e.target.dataset.title;
    }
  }

  if (span) {
    span.onclick = function () {
      modal.style.display = "none";
      modalImg.src = "";
      modalVideo.src = "";
    }
  }

  window.onclick = function (event) {
    if (event.target === modal) {
      modal.style.display = "none";
      modalImg.src = "";
      modalVideo.src = "";
    }
  }

  document.addEventListener("click", function (e) {
    if (e.target.tagName === "IMG" || e.target.tagName === "VIDEO") openModal(e);
  });
});

// ------------------- ЛЕНТА НОВОСТЕЙ -------------------
function renderNewsFeed() {
  const feed = document.getElementById("news-feed");
  if (!feed || typeof news === "undefined") return;

  feed.innerHTML = "";

  news.forEach(item => {
    const card = document.createElement("div");
    card.className = "news-card";

    let mediaEl = "";
    if (item.type === "video") {
      mediaEl = `
        <video src="${item.media}" controls></video>
      `;
    } else {
      mediaEl = `
        <img src="${item.media}" alt="${item.title}">
      `;
    }

    card.innerHTML = `
      ${mediaEl}
      <div class="news-content">
        <span class="news-date">${item.date}</span>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </div>
    `;

    feed.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", renderNewsFeed);
