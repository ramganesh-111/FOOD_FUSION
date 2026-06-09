// ==========================
// FOOD FUSION SCRIPT
// ==========================

let currentFood = null;

// Search Function

function searchFood() {

    const searchText =
    document.getElementById("searchInput")
    .value
    .trim()
    .toLowerCase();

    const categoryFilter =
    document.getElementById("categoryFilter")
    .value;

    let foundFood = null;

    for (let foodName in foods) {

        const food = foods[foodName];

        const matchesName =
        foodName.toLowerCase().includes(searchText);

        const matchesCategory =
        categoryFilter === "all" ||
        food.category === categoryFilter;

        if (matchesName && matchesCategory) {

            foundFood = {
                name: foodName,
                data: food
            };

            break;
        }

    }

    if (foundFood) {

        currentFood = foundFood;

        displayFood(
            foundFood.name,
            foundFood.data
        );

        document
        .getElementById("notFound")
        .style.display = "none";

    } else {

        document
        .getElementById("foodDetails")
        .style.display = "none";

        document
        .getElementById("notFound")
        .style.display = "block";

    }

}

// Display Food

function displayFood(name, food) {

    document
    .getElementById("foodDetails")
    .style.display = "block";

    document.getElementById("foodName").textContent = name;

    document.getElementById("foodImage").src =
    food.image || "";

    document.getElementById("category").textContent =
    food.category || "N/A";

    document.getElementById("cuisine").textContent =
    food.cuisine || "N/A";

    document.getElementById("preparationTime").textContent =
    food.preparationTime || "N/A";

    document.getElementById("cookingTime").textContent =
    food.cookingTime || "N/A";

    document.getElementById("totalTime").textContent =
    food.totalTime || "N/A";

    document.getElementById("difficulty").textContent =
    food.difficulty || "N/A";

    document.getElementById("calories").textContent =
    food.calories || "N/A";

    document.getElementById("protein").textContent =
    food.protein + " g";

    document.getElementById("carbs").textContent =
    food.carbs + " g";

    document.getElementById("fat").textContent =
    food.fat + " g";

    displayIngredients(food);

    displaySteps(food);

}

// Ingredients

function displayIngredients(food) {

    const ingredientList =
    document.getElementById("ingredientsList");

    ingredientList.innerHTML = "";

    const members =
    parseInt(
        document.getElementById("members").value
    );

    const factor =
    members / (food.servingSize || 1);

    food.ingredients.forEach(item => {

        const li =
        document.createElement("li");

        li.textContent =
        item.name + " - " +
        item.quantity +
        " (For " + members + " members)";

        ingredientList.appendChild(li);

    });

}

// Steps

function displaySteps(food) {

    const stepsList =
    document.getElementById("stepsList");

    stepsList.innerHTML = "";

    food.steps.forEach(step => {

        const li =
        document.createElement("li");

        li.textContent = step;

        stepsList.appendChild(li);

    });

}

// Update Ingredients on Member Change

document
.getElementById("members")
.addEventListener("change", () => {

    if (currentFood) {

        displayIngredients(
            currentFood.data
        );

    }

});

// Category Filter

document
.getElementById("categoryFilter")
.addEventListener("change", () => {

    if (
        document
        .getElementById("searchInput")
        .value
        .trim() !== ""
    ) {

        searchFood();

    }

});

// Search on Enter Key

document
.getElementById("searchInput")
.addEventListener("keypress", function(e){

    if(e.key === "Enter"){

        searchFood();

    }

});

// Dark Mode

document
.getElementById("darkModeBtn")
.addEventListener("click", () => {

    document.body.classList.toggle("dark");

});

// Default Screen

document
.getElementById("foodDetails")
.style.display = "none";

document
.getElementById("notFound")
.style.display = "none";