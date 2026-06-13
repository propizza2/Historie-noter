const notes = [
  {
    id: "bajere-bodegaer",
    title: "Bajere og bodegaer",
    category: "Dansk alkoholkultur",
    period: "Fra tidlige samfund til moderne Danmark",
    summary:
      "Udviklingen i dansk alkoholkultur med fokus på øl, normer, fællesskab, industrialisering og regulering.",
    tags: ["alkoholkultur", "Carlsberg", "industrialisering", "normer"],
    points: [
      "Øl har historisk været både næringsmiddel, handelsvare og social markør.",
      "Industrialiseringen gjorde produktionen større, mere ensartet og mere kommerciel.",
      "Carlsberg kan bruges som eksempel på sammenhængen mellem virksomhedshistorie og samfundsudvikling.",
      "Alkoholvaner viser både kontinuitet i sociale ritualer og brud gennem lovgivning og ændrede normer."
    ],
    exam:
      "Kobl konkrete kilder til udviklingen i dansk alkoholkultur. Forklar altid, hvordan kilden belyser emnet, og vurder afsender, formål og tendens."
  },
  {
    id: "foerste-verdenskrig",
    title: "Første Verdenskrig",
    category: "Krig og mellemkrig",
    period: "1914–1918",
    summary:
      "Krigen udsprang af stormagtsrivalisering, alliancer, nationalisme og oprustning. Mordet i Sarajevo blev den udløsende begivenhed.",
    tags: ["1914", "alliancer", "Sarajevo", "skyttegrave"],
    points: [
      "De langsigtede årsager var imperialisme, nationalisme, militarisme og et fastlåst alliancesystem.",
      "Mordet på Franz Ferdinand den 28. juni 1914 udløste en diplomatisk krise.",
      "Vestfronten udviklede sig til stillingskrig med store tab og begrænsede territoriale ændringer.",
      "Versaillestraktaten ændrede Europas grænser og lagde et hårdt ansvar på Tyskland."
    ],
    exam:
      "Skeln mellem bagvedliggende årsager og den konkrete udløsende begivenhed. Perspektivér til mellemkrigstidens politiske og økonomiske problemer."
  },
  {
    id: "mellemkrigstiden",
    title: "Mellemkrigstiden og de brølende tyvere",
    category: "Krig og mellemkrig",
    period: "1918–1939",
    summary:
      "Perioden var præget af økonomisk vækst, kulturelle forandringer, børskrak, massearbejdsløshed og politisk radikalisering.",
    tags: ["1929", "børskrak", "demokrati", "diktatur"],
    points: [
      "USA oplevede høj vækst, masseproduktion og stigende forbrug i 1920'erne.",
      "Børskrakket i 1929 udviklede sig til en international økonomisk depression.",
      "Arbejdsløshed og politisk mistillid svækkede demokratier flere steder i Europa.",
      "Nazismen og fascismen udnyttede krisen gennem propaganda, fjendebilleder og løfter om stabilitet."
    ],
    exam:
      "Forklar sammenhængen mellem økonomisk krise og politisk radikalisering. Undgå at fremstille Hitlers magtovertagelse som en automatisk følge af børskrakket."
  },
  {
    id: "holocaust",
    title: "Holocaust",
    category: "Krig og mellemkrig",
    period: "1933–1945",
    summary:
      "Nazisternes systematiske forfølgelse og mord på Europas jøder samt andre grupper, som regimet definerede som uønskede.",
    tags: ["nazisme", "antisemitisme", "Theresienstadt", "folkedrab"],
    points: [
      "Nazistisk raceideologi byggede på biologisme, antisemitisme og forestillingen om et racemæssigt hierarki.",
      "Forfølgelsen udviklede sig trinvis fra diskrimination og love til deportation og massemord.",
      "Theresienstadt fungerede både som ghetto, transitlejr og propagandaredskab.",
      "Holocaust kræver forklaring gennem ideologi, bureaukrati, krig og medvirken fra mange institutioner."
    ],
    exam:
      "Brug præcise begreber og forklar udviklingen i faser. Vurder også, hvordan mindesteder og eftertidens formidling påvirker vores forståelse."
  },
  {
    id: "oplysningstiden",
    title: "Oplysningstiden",
    category: "Oplysningstid og revolutioner",
    period: "Ca. 1650–1800",
    summary:
      "Oplysningstænkere udfordrede tradition, enevælde og religiøs autoritet gennem fornuft, naturret og idéer om frihed.",
    tags: ["fornuft", "naturret", "frihed", "enevælde"],
    points: [
      "John Locke argumenterede for naturlige rettigheder og folkets ret til at gøre modstand mod magtmisbrug.",
      "Montesquieu udviklede idéen om magtens tredeling.",
      "Rousseau lagde vægt på folkesuverænitet og almenviljen.",
      "Voltaire kritiserede intolerance og forsvarede ytrings- og religionsfrihed."
    ],
    exam:
      "Sammenlign tænkernes syn på mennesket og staten. Kobl deres idéer til den amerikanske og franske revolution."
  },
  {
    id: "amerikanske-revolution",
    title: "Den Amerikanske Revolution",
    category: "Oplysningstid og revolutioner",
    period: "Ca. 1763–1787",
    summary:
      "De nordamerikanske kolonier gjorde oprør mod britisk beskatning og skabte en ny stat inspireret af oplysningstidens idéer.",
    tags: ["1776", "Jefferson", "uafhængighed", "forfatning"],
    points: [
      "Konflikten voksede efter britiske skatter som Stamp Act og protester som Boston Tea Party.",
      "Uafhængighedserklæringen fra 1776 brugte idéer om naturret og lighed.",
      "Forfatningen fra 1787 etablerede en føderal stat og magtdeling.",
      "Slaver, kvinder og oprindelige folk var i praksis udelukket fra mange af de erklærede rettigheder."
    ],
    exam:
      "Diskutér modsætningen mellem universelle frihedsidealer og den faktiske politiske og sociale ulighed."
  },
  {
    id: "franske-revolution",
    title: "Den Franske Revolution",
    category: "Oplysningstid og revolutioner",
    period: "1789–1799",
    summary:
      "Revolutionen afskaffede enevælden og privilegiesamfundet, men udviklede sig også til vold, terror og politisk ustabilitet.",
    tags: ["1789", "stænder", "menneskerettigheder", "terror"],
    points: [
      "Statsgæld, social ulighed og politisk fastlåsning svækkede det franske monarki.",
      "Tredjestanden erklærede sig som nationalforsamling i 1789.",
      "Erklæringen om menneskets og borgerens rettigheder gjorde frihed og lighed til politiske idealer.",
      "Revolutionens radikalisering førte til terrorperioden og senere Napoleons magtovertagelse."
    ],
    exam:
      "Skeln mellem revolutionens forskellige faser. Vurder både bruddet med enevælden og kontinuiteten i social ulighed."
  },
  {
    id: "kildekritik",
    title: "Kildekritik og historisk metode",
    category: "Metode",
    period: "Bruges i alle forløb",
    summary:
      "Kildekritik handler om at undersøge, hvad en kilde kan bruges til, og hvilke begrænsninger den har.",
    tags: ["afsender", "tendens", "førstehåndskilde", "levn"],
    points: [
      "Undersøg afsender, modtager, tidspunkt, formål og historisk kontekst.",
      "Skeln mellem førstehånds- og andenhåndskilder, men vurder altid relevansen konkret.",
      "En tendentiøs kilde kan stadig være værdifuld som levn til afsenderens holdninger og interesser.",
      "Kildekritik er ikke bare at finde fejl, men at afgøre, hvilke spørgsmål kilden kan besvare."
    ],
    exam:
      "Brug formuleringen: 'Kilden er brugbar til at undersøge..., men mindre egnet til at fastslå...' Det gør vurderingen konkret."
  }
];

const elements = {
  notesGrid: document.querySelector("#notesGrid"),
  noteTemplate: document.querySelector("#noteTemplate"),
  searchInput: document.querySelector("#searchInput"),
  clearSearch: document.querySelector("#clearSearch"),
  categoryFilters: document.querySelector("#categoryFilters"),
  favoritesOnly: document.querySelector("#favoritesOnly"),
  emptyState: document.querySelector("#emptyState"),
  resetFilters: document.querySelector("#resetFilters"),
  resultsText: document.querySelector("#resultsText"),
  noteCount: document.querySelector("#noteCount"),
  categoryCount: document.querySelector("#categoryCount"),
  favoriteCount: document.querySelector("#favoriteCount"),
  themeToggle: document.querySelector("#themeToggle")
};

const state = {
  query: "",
  category: "Alle",
  favoritesOnly: false,
  favorites: new Set(JSON.parse(localStorage.getItem("historyFavorites") || "[]"))
};

const categories = ["Alle", ...new Set(notes.map((note) => note.category))];

function normalize(value) {
  return value
    .toLocaleLowerCase("da")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

function matchesSearch(note) {
  const searchable = [
    note.title,
    note.category,
    note.period,
    note.summary,
    note.tags.join(" "),
    note.points.join(" "),
    note.exam
  ].join(" ");

  return normalize(searchable).includes(normalize(state.query));
}

function getFilteredNotes() {
  return notes.filter((note) => {
    const categoryMatch = state.category === "Alle" || note.category === state.category;
    const favoriteMatch = !state.favoritesOnly || state.favorites.has(note.id);
    return categoryMatch && favoriteMatch && matchesSearch(note);
  });
}

function saveFavorites() {
  localStorage.setItem("historyFavorites", JSON.stringify([...state.favorites]));
  updateStats();
}

function updateStats() {
  elements.noteCount.textContent = notes.length;
  elements.categoryCount.textContent = categories.length - 1;
  elements.favoriteCount.textContent = state.favorites.size;
}

function renderFilters() {
  elements.categoryFilters.replaceChildren();

  categories.forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-button";
    button.textContent = category;
    button.classList.toggle("active", state.category === category);

    button.addEventListener("click", () => {
      state.category = category;
      renderFilters();
      renderNotes();
    });

    elements.categoryFilters.append(button);
  });
}

function renderNotes() {
  const filteredNotes = getFilteredNotes();
  elements.notesGrid.replaceChildren();

  filteredNotes.forEach((note) => {
    const fragment = elements.noteTemplate.content.cloneNode(true);
    const card = fragment.querySelector(".note-card");
    const favoriteButton = fragment.querySelector(".favorite-button");
    const expandButton = fragment.querySelector(".expand-button");
    const details = fragment.querySelector(".note-details");

    fragment.querySelector(".note-category").textContent = note.category;
    fragment.querySelector(".note-title").textContent = note.title;
    fragment.querySelector(".note-period").textContent = note.period;
    fragment.querySelector(".note-summary").textContent = note.summary;
    fragment.querySelector(".note-exam").textContent = note.exam;

    const tags = fragment.querySelector(".note-tags");
    note.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.className = "note-tag";
      span.textContent = tag;
      tags.append(span);
    });

    const points = fragment.querySelector(".note-points");
    note.points.forEach((point) => {
      const item = document.createElement("li");
      item.textContent = point;
      points.append(item);
    });

    const isFavorite = state.favorites.has(note.id);
    favoriteButton.classList.toggle("active", isFavorite);
    favoriteButton.textContent = isFavorite ? "★" : "☆";
    favoriteButton.setAttribute(
      "aria-label",
      isFavorite ? "Fjern fra favoritter" : "Tilføj til favoritter"
    );

    favoriteButton.addEventListener("click", () => {
      if (state.favorites.has(note.id)) {
        state.favorites.delete(note.id);
      } else {
        state.favorites.add(note.id);
      }
      saveFavorites();
      renderNotes();
    });

    expandButton.addEventListener("click", () => {
      const isOpen = expandButton.getAttribute("aria-expanded") === "true";
      expandButton.setAttribute("aria-expanded", String(!isOpen));
      expandButton.querySelector("span:first-child").textContent = isOpen
        ? "Åbn note"
        : "Luk note";
      details.hidden = isOpen;
    });

    card.dataset.noteId = note.id;
    elements.notesGrid.append(fragment);
  });

  elements.resultsText.textContent =
    filteredNotes.length === notes.length
      ? `${filteredNotes.length} noter i alt`
      : `${filteredNotes.length} af ${notes.length} noter`;

  elements.emptyState.hidden = filteredNotes.length !== 0;
}

function resetAllFilters() {
  state.query = "";
  state.category = "Alle";
  state.favoritesOnly = false;

  elements.searchInput.value = "";
  elements.favoritesOnly.checked = false;

  renderFilters();
  renderNotes();
}

function initializeTheme() {
  const savedTheme = localStorage.getItem("historyTheme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const useDark = savedTheme ? savedTheme === "dark" : prefersDark;

  document.body.classList.toggle("dark", useDark);
  elements.themeToggle.querySelector("span").textContent = useDark ? "☀" : "☾";
}

elements.searchInput.addEventListener("input", (event) => {
  state.query = event.target.value.trim();
  renderNotes();
});

elements.clearSearch.addEventListener("click", () => {
  state.query = "";
  elements.searchInput.value = "";
  elements.searchInput.focus();
  renderNotes();
});

elements.favoritesOnly.addEventListener("change", (event) => {
  state.favoritesOnly = event.target.checked;
  renderNotes();
});

elements.resetFilters.addEventListener("click", resetAllFilters);

elements.themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem("historyTheme", isDark ? "dark" : "light");
  elements.themeToggle.querySelector("span").textContent = isDark ? "☀" : "☾";
});

initializeTheme();
renderFilters();
renderNotes();
updateStats();
