async function loadAlbums() {

  const response = await fetch("albums.json");
  const albums = await response.json();

  const container = document.getElementById("album-container");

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