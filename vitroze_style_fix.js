var sURL = window.location.host;
if (sURL !== "cesar.emineo-education.fr") {
  console.log("Not on cesar.emineo-education.fr, skipping style fix.");
  throw new Error("Not on cesar.emineo-education.fr, skipping style fix.");
}

lLocation = {
  "SDV ISI PARIS": "SDV Défense",
};

function replaceText(sText, isMonth = false) {
  if (sText.toLowerCase().trim().search("bâtiment principal") !== -1) {
    sText = sText.replaceAll("Bâtiment principal", "BP");
  }

  if (sText.search("- planning") !== -1) {
    const count = (sText.match(/- planning/g) || []).length;
    sText = sText.replaceAll("- planning", count > 1 ? ";" : "");
  }

  if (sText.search(/\[B\d\]/) !== -1) {
    sText = sText.replaceAll(/\[B\d\]/g, "");
  }

  // Regex to CPI 1-28 A => B1 A, CPI 2-28 B => B2 B
  sText = sText.replaceAll(/CPI\s+(\d)-28\s+([AB])/g, (match, p1, p2) => {
    return `B${p1} ${p2}`;
  });

  for (const [key, value] of Object.entries(lLocation)) {
    if (sText.toLowerCase().search(key.toLowerCase()) !== -1) {
      sText = sText.replaceAll(key, value);
    }
  }

  if (isMonth) {
    if (sText.search(/E\d+/) !== -1) {
      sText = sText.replaceAll(/E\d+/g, "");
    }

    if (sText.search("BT") !== -1) {
      sText = sText.replaceAll("BT", "");
    }
  }

  return sText;
}

// Fix the styles Calendar
let isUpdated = false;
function fixCalendar() {
  if (isUpdated) {
    return;
  }

  isUpdated = true;

  const isWeek =
    (
      document.getElementsByClassName("btn btn-primary ms-2")[0]?.textContent ||
      ""
    )
      .toLowerCase()
      .trim() === "mois";

  var getNameClass = document.getElementsByClassName("card-title mb-2");
  for (let i = 0; i < getNameClass.length; i++) {
    getNameClass[i].textContent = replaceText(
      getNameClass[i].textContent,
      !isWeek,
    );
    getNameClass[i].style = "font-size: 0.8rem; font-weight: bold";
  }

  var getDescriptionClass = document.getElementsByClassName(
    "d-flex flex-column gap-1",
  );

  lTotalHours = [];
  for (let i = 0; i < getDescriptionClass.length; i++) {
    getDescriptionClass[i].className = "d-flex flex-column gap-1 w-100";
    getDescriptionClass[i].style = "min-width: 0; font-size: 0.7rem;";

    var spans = getDescriptionClass[i].getElementsByTagName("span");
    for (let j = spans.length - 1; j >= 0; j--) {
      if (spans[j].textContent.trim() === "") {
        spans[j].parentNode.removeChild(spans[j]);
        continue;
      }

      spans[j].style =
        "white-space: normal !important; word-break: break-word;";
      spans[j].textContent = replaceText(spans[j].textContent, !isWeek);

      if (!isWeek) {
        spans[j].style.display = "none";
      }
    }

    const elementHours = spans[spans.length - 1];
    if (elementHours && elementHours.textContent.indexOf("-") !== -1) {
      // Format : "09:00 - 12:00"
      const hours = elementHours.textContent.split("-");
      const startHour = hours[0].trim();
      const endHour = hours[1].trim();

      const startHourParts = startHour.split(":");
      const endHourParts = endHour.split(":");
      const totalHours =
        parseInt(endHourParts[0]) -
        parseInt(startHourParts[0]) +
        (parseInt(endHourParts[1]) - parseInt(startHourParts[1])) / 60;
      lTotalHours[getNameClass[i].textContent.trim()] =
        (lTotalHours[getNameClass[i].textContent.trim()] || 0) + totalHours;
    }
  }

  const elementTitle =
    document.getElementsByClassName("card mb-3")[1]?.querySelector(".h5") ||
    null;

  if (elementTitle) {
    elementTitle.textContent =
      (isWeek && "Total heures de cours de la semaine") ||
      "Total heures de cours du mois";

    if (!isWeek) {
      var eventBlocks = document.getElementsByClassName(
        "toastui-calendar-weekday-event",
      );

      for (let i = 0; i < eventBlocks.length; i++) {
        eventBlocks[i].style.height = "auto";
        eventBlocks[i].style.lineHeight = "normal";
      }
    }
  }

  getTotalHours = document.getElementsByClassName("list-group")[1];
  if (!getTotalHours) {
    isUpdated = false;
    return;
  }

  getTotalHours.innerHTML = "";

  if (Object.keys(lTotalHours).length === 0) {
    const div = document.createElement("div");
    div.className = "bd-callout my-0";
    const p = document.createElement("p");
    p.className = "mb-0";
    p.textContent = "Aucun cours";
    div.appendChild(p);
    getTotalHours.appendChild(div);
  }

  const sortedTotalHours = Object.entries(lTotalHours).sort(
    (a, b) => b[1] - a[1],
  );

  for (const [className, totalHours] of sortedTotalHours) {
    const li = document.createElement("li");
    li.className =
      "list-group-item d-inline-flex align-items-center justify-content-between";
    const div1 = document.createElement("div");
    div1.className = "d-inline-flex";
    const span1 = document.createElement("span");
    span1.className = "d-inline-flex";
    span1.style = "height:23px; width:23px; background-color: #bfbfbf;";
    div1.appendChild(span1);
    const span2 = document.createElement("span");
    span2.className = "d-inline-flex ms-2";
    span2.style = "max-width: 10rem;";
    span2.textContent = className;
    div1.appendChild(span2);
    li.appendChild(div1);

    const div2 = document.createElement("div");
    const span3 = document.createElement("span");
    span3.className = "d-inline-flex";
    span3.textContent = totalHours + " Heures";
    div2.appendChild(span3);
    li.appendChild(div2);

    getTotalHours.appendChild(li);
  }

  setTimeout(() => {
    isUpdated = false;
  }, 300);
}

function fixHome() {
  isUpdated = true;
  var cardTitleH6 = document.getElementsByClassName("card-title h6");
  for (let i = 0; i < cardTitleH6.length; i++) {
    cardTitleH6[i].style = "font-size: 0.8rem; font-weight: bold";
  }

  var cardText = document.getElementsByClassName("card-text");
  for (let i = 0; i < cardText.length; i++) {
    cardText[i].style = "font-size: 0.7rem;";
  }

  var avatarImg = document.getElementsByClassName(
    "img-booklet-phase rounded-circle img-fluid",
  );

  for (let i = 0; i < avatarImg.length; i++) {
    if (avatarImg[i].src.includes("no-avatar")) {
      avatarImg[i].parentNode.removeChild(avatarImg[i]);
    }
  }

  setTimeout(() => {
    isUpdated = false;
  }, 200);
}

let oPortfolio = null;
function addPortfolioHeader() {
  if (oPortfolio) {
    oPortfolio.parentNode.removeChild(oPortfolio);
  }

  const header = document.getElementsByClassName("nav d-flex")[0];
  const li = document.createElement("li");
  li.className = "nav-item dropdown d-flex align-items-center";
  li.innerHTML = `
    <a href="https://www.vitroze-dev.fr" class="text-white me-2" target="_blank" rel="noopener noreferrer" aria-label="Portfolio de Vitroze Dev">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" height="24" aria-hidden="true">
            <path d="M6.5 1A1.5 1.5 0 0 0 5 2.5V4H1.5A1.5 1.5 0 0 0 0 5.5v7A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5v-7A1.5 1.5 0 0 0 14.5 4H11V2.5A1.5 1.5 0 0 0 9.5 1zm0 1h3a.5.5 0 0 1 .5.5V4H6V2.5a.5.5 0 0 1 .5-.5"/>
            <rect x="7" y="7.5" width="2" height="2" rx=".4" fill="#000" fill-opacity=".35"/>
        </svg>
    </a>
    <ul class="dropdown-menu dropdown-menu-end dropdown-menu-arrow notifications">
  `;
  header.insertBefore(li, header.firstChild);
  oPortfolio = li;
}

const observer = new MutationObserver((mutationsList, observer) => {
  if (window.timerUpdate) clearTimeout(window.timerUpdate);
  window.timerUpdate = setTimeout(() => {
    const isUpdate = mutationsList.some((mutation) => {
      return mutation.type === "childList" && mutation.addedNodes.length > 0;
    });

    if (isUpdated || !isUpdate) {
      return;
    }

    if (window.location.pathname.search("emploi-du-temps") !== -1) {
      fixCalendar();
    } else if (window.location.pathname === "/") {
      fixHome();
    }

    addPortfolioHeader();
  }, 200);
});

observer.observe(document.body, { childList: true, subtree: true });
