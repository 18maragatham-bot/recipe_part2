// ==========================
// RECIPE DATA
// ==========================

const recipes = [
  { title: "Pasta Alfredo", difficulty: "easy", time: 20 },
  { title: "Chicken Curry", difficulty: "medium", time: 45 },
  { title: "Beef Wellington", difficulty: "hard", time: 90 },
  { title: "Grilled Cheese", difficulty: "easy", time: 10 },
  { title: "Vegetable Stir Fry", difficulty: "easy", time: 25 },
  { title: "Biryani", difficulty: "hard", time: 60 },
  { title: "Omelette", difficulty: "easy", time: 8 },
  { title: "Tacos", difficulty: "medium", time: 30 }
];

// ==========================
// STATE MANAGEMENT
// ==========================

let currentFilter = "all";
let currentSort = "none";

// ==========================
// DOM REFERENCES
// ==========================

const recipeContainer = document.getElementById("recipe-container");
const filterButtons = document.querySelectorAll("[data-filter]");
const sortButtons = document.querySelectorAll("[data-sort]");

// ==========================
// PURE FILTER FUNCTION
// ==========================

const filterRecipes = (recipes, filterType) => {
  switch (filterType) {
    case "easy":
      return recipes.filter(r => r.difficulty === "easy");

    case "medium":
      return recipes.filter(r => r.difficulty === "medium");

    case "hard":
      return recipes.filter(r => r.difficulty === "hard");

    case "quick":
      return recipes.filter(r => r.time < 30);

    default:
      return recipes;
  }
};

// ==========================
// PURE SORT FUNCTION
// ==========================

const sortRecipes = (recipes, sortType) => {
  switch (sortType) {
    case "name":
      return [...recipes].sort((a, b) =>
        a.title.localeCompare(b.title)
      );

    case "time":
      return [...recipes].sort((a, b) =>
        a.time - b.time
      );

    default:
      return recipes;
  }
};

// ==========================
// RENDER FUNCTION
// ==========================

const renderRecipes = (recipesArray) => {
  recipeContainer.innerHTML = "";

  recipesArray.forEach(recipe => {
    const card = document.createElement("div");
    card.classList.add("recipe-card");

    card.innerHTML = `
      <h3>${recipe.title}</h3>
      <p><strong>Difficulty:</strong> ${recipe.difficulty}</p>
      <p><strong>Time:</strong> ${recipe.time} mins</p>
    `;

    recipeContainer.appendChild(card);
  });
};

// ==========================
// UPDATE DISPLAY FUNCTION
// ==========================

const updateDisplay = () => {
  let result = recipes;

  result = filterRecipes(result, currentFilter);
  result = sortRecipes(result, currentSort);

  renderRecipes(result);

  updateActiveButtons();

  console.log(
    `Displaying ${result.length} recipes (Filter: ${currentFilter}, Sort: ${currentSort})`
  );
};

// ==========================
// ACTIVE BUTTON HANDLER
// ==========================

const updateActiveButtons = () => {

  filterButtons.forEach(btn => {
    btn.classList.remove("active");
    if (btn.dataset.filter === currentFilter) {
      btn.classList.add("active");
    }
  });

  sortButtons.forEach(btn => {
    btn.classList.remove("active");
    if (btn.dataset.sort === currentSort) {
      btn.classList.add("active");
    }
  });

};

// ==========================
// EVENT LISTENERS
// ==========================

filterButtons.forEach(button => {
  button.addEventListener("click", (event) => {
    currentFilter = event.target.dataset.filter;
    updateDisplay();
  });
});

sortButtons.forEach(button => {
  button.addEventListener("click", (event) => {
    currentSort = event.target.dataset.sort;
    updateDisplay();
  });
});

// ==========================
// INITIAL LOAD
// ==========================

updateDisplay();
