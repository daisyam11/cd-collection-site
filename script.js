let allAlbums = [];

async function loadAlbums() {

  const response = await fetch("albums.json");
  allAlbums = await response.json();

  displayAlbums(allAlbums);

  const searchBar = document.getElementById("search-bar");

  searchBar.addEventListener("input", () => {

    const searchText = searchBar.value.toLowerCase();

    const filteredAlbums = allAlbums.filter(album =>
      album.title.toLowerCase().includes(searchText) ||
      album.artist.toLowerCase().includes(searchText) ||
      album.genre.toLowerCase().includes(searchText)
    );

    displayAlbums(filteredAlbums);

  });

}

function displayAlbums(albums) {

  const container = document.getElementById("album-container");

  container.innerHTML = "";

  albums.forEach(album => {

    const card = document.createElement("div");

    card.classList.add("album-card");

    card.innerHTML = `
      <img src="${album.cover}" alt="${album.title}">
      <h2>${album.title}</h2>
      <p>${album.artist}</p>
      <p>${album.genre}</p>
    `;

    container.appendChild(card);

  });

}

loadAlbums();