    // Общая функция для галереи
function renderGallery(items, containerId) {
  const container = document.getElementById(containerId);
  const lastItems = items.slice(-10).reverse(); // последние 10

  lastItems.forEach(item => {
    const div = document.createElement("div");
    div.classList.add("gallery-item");

    if(item.image) {
      div.innerHTML = `<img src="${item.image}" alt="${item.title}" data-title="${item.title}" data-link="${item.link}">`;
    } else if(item.video) {
      div.innerHTML = `<video src="${item.video}" data-title="${item.title}" data-link="${item.link}" controls></video>`;
    }

    container.appendChild(div);
  });
}

// Модальное окно
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalVideo = document.getElementById("modal-video");
const modalTitle = document.getElementById("modal-title");
const span = document.getElementsByClassName("close")[0];

function openModal(e) {
  modal.style.display = "block";
  if(e.target.tagName === "IMG") {
    modalImg.src = e.target.src;
    modalImg.style.display = "block";
    modalVideo.style.display = "none";
    modalTitle.innerText = e.target.dataset.title;
  } else if(e.target.tagName === "VIDEO") {
    modalVideo.src = e.target.src;
    modalVideo.style.display = "block";
    modalImg.style.display = "none";
    modalTitle.innerText = e.target.dataset.title;
  }
}

span.onclick = function() {
  modal.style.display = "none";
  modalImg.src = "";
  modalVideo.src = "";
}

// Закрытие по клику вне контента
window.onclick = function(event) {
  if (event.target === modal) {
    modal.style.display = "none";
    modalImg.src = "";
    modalVideo.src = "";
  }
}

// Подключение галерей
renderGallery(afisha, "afisha-gallery");
renderGallery(events, "events-gallery");

// Открытие модального по клику
document.addEventListener("click", function(e) {
  if(e.target.tagName === "IMG" || e.target.tagName === "VIDEO") openModal(e);
});

const burger = document.getElementById('burger');
const navList = document.getElementById('nav-list');

burger.addEventListener('click', () => {
  navList.classList.toggle('active');
  burger.classList.toggle('open');
});

const submenuParent = document.querySelector('.has-submenu');

submenuParent.addEventListener('click', (e) => {
  if (window.innerWidth <= 768) {
    e.preventDefault(); // не переходим по ссылке
    submenuParent.classList.toggle('open');
  }
});
