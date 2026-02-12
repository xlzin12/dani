
  function filterCards() {
    const searchValue = document
      .getElementById("searchInput")
      .value
      .toLowerCase();

    // Seleciona todos os cards
    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
      const text = card
        .querySelector("p")
        .innerText
        .toLowerCase();

      if (text.includes(searchValue)) {
        card.parentElement.style.display = "block";
      } else {
        card.parentElement.style.display = "none";
      }
    });
  }

