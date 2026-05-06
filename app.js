const API_URL = "https://api.freeapi.app/api/v1/public/cats/cat/random";
const CAT_FACTS_API = "https://cat-fact.herokuapp.com/facts";

const img = document.getElementById("catImage");
const loader = document.getElementById("loader");
const errorText = document.getElementById("error");
const placeholder = document.getElementById("placeholder");
const factContainer = document.getElementById("factContainer");
const catFact = document.getElementById("catFact");
const favBtn = document.getElementById("favBtn");
const favCount = document.getElementById("favCount");
const loadCount = document.getElementById("loadCount");

// State management
let currentCatUrl = null;
let favorites = JSON.parse(localStorage.getItem("catFavorites")) || [];
let loadedCount = 0;

// Initialize
updateStats();
getCat();

/**
 * Fetch and display a random cat image with a fact
 */
async function getCat() {
  try {
    // Reset UI
    loader.classList.remove("hidden");
    img.style.opacity = "0";
    img.classList.remove("hidden");
    placeholder.classList.add("hidden");
    errorText.innerText = "";
    factContainer.classList.add("hidden");

    // Fetch cat image
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Failed to fetch cat");
    const data = await res.json();
    const catUrl = data.data.image;

    // Fetch cat fact
    fetchCatFact();

    // Load image
    img.onload = () => {
      loader.classList.add("hidden");
      img.style.opacity = "1";
      currentCatUrl = catUrl;
      loadedCount++;
      updateStats();
    };

    img.onerror = () => {
      throw new Error("Failed to load image");
    };

    img.src = catUrl;

  } catch (err) {
    loader.classList.add("hidden");
    errorText.innerText = `Failed to load cat 😿 - ${err.message}`;
    placeholder.classList.remove("hidden");
    img.classList.add("hidden");
  }
}

/**
 * Fetch a fun cat fact
 */
async function fetchCatFact() {
  try {
    const res = await fetch(CAT_FACTS_API);
    const data = await res.json();
    if (data && data.length > 0) {
      catFact.innerText = data[0].text;
      factContainer.classList.remove("hidden");
    }
  } catch (err) {
    console.log("Could not fetch cat fact, skipping...");
  }
}

/**
 * Toggle favorite status for current cat
 */
function toggleFavorite() {
  if (!currentCatUrl) {
    errorText.innerText = "Load a cat first!";
    return;
  }

  if (favorites.includes(currentCatUrl)) {
    favorites = favorites.filter(url => url !== currentCatUrl);
  } else {
    favorites.push(currentCatUrl);
  }

  localStorage.setItem("catFavorites", JSON.stringify(favorites));
  favBtn.classList.add("pulse-heart");
  setTimeout(() => favBtn.classList.remove("pulse-heart"), 300);
  updateStats();
}

/**
 * Update UI stats
 */
function updateStats() {
  favCount.innerText = favorites.length;
  loadCount.innerText = loadedCount;

  // Update heart button color
  if (currentCatUrl && favorites.includes(currentCatUrl)) {
    favBtn.innerText = "❤️";
  } else {
    favBtn.innerText = "🤍";
  }
}

/**
 * Show favorites modal
 */
function viewFavorites() {
  const modal = document.getElementById("favModal");
  const favGrid = document.getElementById("favGrid");

  if (favorites.length === 0) {
    favGrid.innerHTML = "<p class='col-span-2 md:col-span-3 text-gray-500'>No favorite cats yet! Start adding them 😺</p>";
    modal.classList.remove("hidden");
    return;
  }

  favGrid.innerHTML = favorites
    .map((url, idx) => `
      <div class="relative group">
        <img src="${url}" alt="Favorite ${idx}" class="w-full h-32 object-cover rounded hover:opacity-75 cursor-pointer" onclick="displayFavorite('${url}')">
        <button onclick="removeFavorite('${url}')" class="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition text-xs">
          ✕
        </button>
      </div>
    `)
    .join("");

  modal.classList.remove("hidden");
}

/**
 * Close favorites modal
 */
function closeFavorites() {
  document.getElementById("favModal").classList.add("hidden");
}

/**
 * Remove a favorite
 */
function removeFavorite(url) {
  favorites = favorites.filter(fav => fav !== url);
  localStorage.setItem("catFavorites", JSON.stringify(favorites));
  updateStats();
  viewFavorites(); // Refresh modal
}

/**
 * Display a favorite cat image
 */
function displayFavorite(url) {
  currentCatUrl = url;
  img.src = url;
  img.style.opacity = "1";
  img.classList.remove("hidden");
  placeholder.classList.add("hidden");
  factContainer.classList.add("hidden");
  closeFavorites();
  fetchCatFact();
  updateStats();
}
