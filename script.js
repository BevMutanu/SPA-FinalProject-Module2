// DOM Elements

const form = document.getElementById("searchForm");
const input = document.getElementById("wordInput");
const resultsDiv = document.getElementById("results");
const errorMsg = document.getElementById("errorMessage");
const favoritesList = document.getElementById("favoritesList");


// State Management

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];


// Fetching word data from API

async function fetchWord(word) {
  try {
    errorMsg.textContent = "";
    resultsDiv.innerHTML = "<p>Loading...</p>";

    const response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
    );

    if (!response.ok) {
      throw new Error("Word not found.");
    }

    const data = await response.json();
    displayWord(data[0]);

  } catch (error) {
    resultsDiv.innerHTML = "";
    errorMsg.textContent = error.message;
  }
}


// Displaying word data

function displayWord(data) {
  resultsDiv.innerHTML = "";

  const word = data.word || "Unknown";
  const phonetic = data.phonetics?.find(p => p.text)?.text || "N/A";
  const audio = data.phonetics?.find(p => p.audio)?.audio || null;

  const meaningsHTML = data.meanings.map(meaning => {
    const def = meaning.definitions[0];

    return `
      <div class="meaning">
        <p><strong>${meaning.partOfSpeech}</strong></p>
        <p>${def.definition || "No definition available"}</p>
        <p><em>${def.example || "No example"}</em></p>
        <p><strong>Synonyms:</strong> ${
          def.synonyms?.length ? def.synonyms.join(", ") : "None"
        }</p>
      </div>
    `;
  }).join("");

  resultsDiv.innerHTML = `
    <div class="resultCard">
      <h2>${word}</h2>
      <p><strong>Pronunciation:</strong> ${phonetic}</p>
      ${
        audio 
          ? `<audio controls src="${audio}"></audio>` 
          : "<p>No audio available</p>"
      }
      ${meaningsHTML}
      <button id="saveBtn">Save</button>
    </div>
  `;

  document
    .getElementById("saveBtn")
    .addEventListener("click", () => saveFavorite(word));
}


// Save favorite word

function saveFavorite(word) {
  if (!favorites.includes(word)) {
    favorites.push(word);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    renderFavorites();
  } else {
    alert("Already saved!");
  }

  return favorites; // for testing
}


// Render favorites list

function renderFavorites(list = favorites) {
  favoritesList.innerHTML = "";

  if (list.length === 0) {
    favoritesList.innerHTML = "<li>No favorites yet</li>";
    return "No favorites yet";
  }

  list.forEach(word => {
    const li = document.createElement("li");
    li.textContent = word;
    li.classList.add("favorite");

    li.addEventListener("click", () => fetchWord(word));

    favoritesList.appendChild(li);
  });

  return list.join(", "); // for testing
}


// Event Listeners

if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const word = input.value.trim();

        if (!word) {
            errorMsg.textContent = "Please enter a word.";
            return;
        }

        fetchWord(word);
        input.value = "";
    });

}

// Initial render of favorites on page load

renderFavorites();


// Exports for testing

if (typeof module !== "undefined") {
  module.exports = { saveFavorite, renderFavorites };
}
