"use strict";

const places = [
  { id: "belihuloya", name: "Belihuloya River Village", district: "ratnapura", image: "../destination/images/beli6.jpg", query: "Belihuloya, Sri Lanka" },
  { id: "bopath", name: "Bopath Ella", district: "ratnapura", image: "../destination/images/bopath-hq.jpg", query: "Bopath Ella Falls, Sri Lanka" },
  { id: "sinharaja", name: "Sinharaja Forest Reserve", district: "ratnapura", image: "../destination/images/sinharaja.jpg", query: "Sinharaja Forest Reserve, Sri Lanka" },
  { id: "sri-pada", name: "Sri Pada (Adam's Peak)", district: "ratnapura", image: "../destination/images/sri-padaya.jpg", query: "Sri Pada Adam's Peak, Sri Lanka" },
  { id: "saman-devalaya", name: "Maha Saman Devalaya", district: "ratnapura", image: "../destination/images/maha-saman-devalaya.webp", query: "Maha Saman Devalaya, Ratnapura, Sri Lanka" },
  { id: "ratnapura", name: "Ratnapura Gem Heritage", district: "ratnapura", image: "../destination/images/ratnapura-gems.jpg", query: "Ratnapura, Sri Lanka" },
  { id: "theli-ella", name: "Theli Ella Falls", district: "kegalle", image: "../destination/images/TheliEllaFalls.webp", query: "Theli Ella Waterfall, Kegalle, Sri Lanka" },
  { id: "udawalawe", name: "Udawalawe National Park", district: "ratnapura", image: "../destination/images/udawalawe.jpg", query: "Udawalawe National Park, Sri Lanka" },
  { id: "kitulgala", name: "Kitulgala", district: "kegalle", image: "../destination/images/kitulgala.jpg", query: "Kitulgala, Sri Lanka" },
  { id: "pinnawala", name: "Pinnawala Elephant Orphanage", district: "kegalle", image: "../destination/images/pinnawala.jpg", query: "Pinnawala Elephant Orphanage, Sri Lanka" },
  { id: "bible-rock", name: "Bible Rock (Bathalegala)", district: "kegalle", image: "../destination/images/bible-rock.jpg", query: "Bible Rock Bathalegala, Kegalle, Sri Lanka" },
  { id: "asupini-ella", name: "Asupini Ella", district: "kegalle", image: "../destination/images/asupini-ella.webp", query: "Asupini Ella, Kegalle, Sri Lanka" }
];

const districtNames = { ratnapura: "Ratnapura", kegalle: "Kegalle" };
const defaultMapUrl = "https://maps.google.com/maps?q=6.85,80.5&z=9&output=embed";

const mapFrame = document.getElementById("map");
const placeList = document.getElementById("placeList");
const placeCount = document.getElementById("placeCount");
const filterButtons = document.querySelectorAll(".map-filter-btn");
const resetMapButton = document.getElementById("resetMap");
let currentDistrict = "all";

function showPlace(place) {
  mapFrame.src = "https://maps.google.com/maps?q=" + encodeURIComponent(place.query) + "&z=13&output=embed";

  document.querySelectorAll(".place-item").forEach(function (item) {
    item.classList.toggle("active", item.dataset.id === place.id);
  });

  placeSelect.value = place.id;
  showReviewLink(place);
}

function renderPlaces() {
  placeList.innerHTML = "";

  const visiblePlaces = places.filter(function (place) {
    return currentDistrict === "all" || place.district === currentDistrict;
  });

  visiblePlaces.forEach(function (place) {
    const item = document.createElement("li");
    item.className = "place-item";
    item.dataset.id = place.id;
    item.tabIndex = 0;
    item.setAttribute("role", "button");

    const iconBox = document.createElement("div");
    iconBox.className = "place-icon";
    const thumb = document.createElement("img");
    thumb.src = place.image;
    thumb.alt = place.name;
    thumb.loading = "lazy";
    iconBox.appendChild(thumb);

    const info = document.createElement("div");
    info.className = "place-info";

    const name = document.createElement("h4");
    name.textContent = place.name;

    const district = document.createElement("span");
    district.textContent = districtNames[place.district];

    info.appendChild(name);
    info.appendChild(district);
    item.appendChild(iconBox);
    item.appendChild(info);

    item.addEventListener("click", function () {
      showPlace(place);
    });

    item.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showPlace(place);
      }
    });

    placeList.appendChild(item);
  });

  placeCount.textContent = visiblePlaces.length + (visiblePlaces.length === 1 ? " place" : " places");
}

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (item) {
      item.classList.remove("active");
    });

    button.classList.add("active");
    currentDistrict = button.dataset.district;
    renderPlaces();
  });
});

resetMapButton.addEventListener("click", function () {
  currentDistrict = "all";

  filterButtons.forEach(function (button) {
    button.classList.toggle("active", button.dataset.district === "all");
  });

  mapFrame.src = defaultMapUrl;
  renderPlaces();
  placeSelect.value = "";
  openReviews.hidden = true;
});

// Google Maps reviews: a link to the destination, no API key needed
const placeSelect = document.getElementById("fbPlace");
const openReviews = document.getElementById("openReviews");

function showReviewLink(place) {
  openReviews.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(place.query);
  openReviews.hidden = false;
}

places.forEach(function (place) {
  const option = document.createElement("option");
  option.value = place.id;
  option.textContent = place.name;
  placeSelect.appendChild(option);
});

placeSelect.addEventListener("change", function () {
  const place = places.find(function (item) {
    return item.id === placeSelect.value;
  });

  if (place) {
    showPlace(place);
  } else {
    openReviews.hidden = true;
  }
});

renderPlaces();
