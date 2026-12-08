/*W3Schools*/
document.addEventListener("DOMContentLoaded", () => {
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const closeButton = document.getElementById("lightbox-close");
    const artContainer = document.getElementById("art");

    artContainer.addEventListener("click", (event) => {
        const clickedImg = event.target.closest("img");
        if (!clickedImg) return;

        lightboxImg.src = clickedImg.src;
        lightboxImg.alt = clickedImg.alt;
        lightbox.showModal();
    });

    closeButton.addEventListener("click", () => {
        lightbox.close();
    });
    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            lightbox.close();
        }
    });
});
/*TABS*/
function openTab(evt, tabId) {
  var i, tabcontent, tablinks;
  tabcontent = document.getElementsByClassName("tabcontent");
  for (i = 0; i < tabcontent.length; i++) {
    tabcontent[i].style.display = "none";
  }
  tablinks = document.getElementsByClassName("tablinks");
  for (i = 0; i < tablinks.length; i++) {
    tablinks[i].classList.remove("active");
  }
  document.getElementById(tabId).style.display = "block";
  evt.currentTarget.classList.add("active");
}

/*TILES*/
document.querySelectorAll('.tile').forEach(tile => {
    tile.addEventListener('click', () => {
        document.getElementById(tile.dataset.target).showModal();
    });
});
document.querySelectorAll('dialog .close').forEach(btn => {
    btn.addEventListener('click', () => btn.closest('dialog').close());
});
document.querySelectorAll('dialog').forEach(dialog => {
    dialog.addEventListener('click', e => {
        if (e.target === dialog) dialog.close();
    });
});

/*Guestbook*/
const form = document.getElementById("guestForm");
const list = document.getElementById("entry-list");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // stops the page from reloading or going to a PHP file

  const name = form.elements["name"].value.trim();
  const comment = form.elements["comment"].value.trim();

  if (name === "" || comment === "") {
    alert("Name and comment must be filled out");
    return;
  }

  const entry = { name, comment };

  const saved = JSON.parse(localStorage.getItem("guestbook") || "[]");
  saved.push(entry);
  localStorage.setItem("guestbook", JSON.stringify(saved));

  addEntry(entry);
  form.reset();
});

function addEntry({ name, comment }) {
  const div = document.createElement("div");
  div.className = "entry";

  const title = document.createElement("strong");
  title.textContent = name;

  const text = document.createElement("p");
  text.textContent = comment;

  div.append(title, text);
  list.appendChild(div);
}

// Load saved entries when the page opens
window.addEventListener("DOMContentLoaded", () => {
  JSON.parse(localStorage.getItem("guestbook") || "[]").forEach(addEntry);
});