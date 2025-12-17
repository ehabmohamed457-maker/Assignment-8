const meals = [
    {
        name: "Grilled Chicken Salad",
        image: "./images/grilled-chicken-salad-4.jpg",
        ingredients: [
            "2 grilled chicken breasts",
            "2 cups mixed greens",
            "1/2 cucumber sliced",
            "1/2 cup cherry tomatoes",
            "2 tbsp olive oil",
            "1 tbsp lemon juice",
            "Salt and pepper"
        ],
        instructions: [
            "Season and grill the chicken breasts.",
            "Prep the vegetables and place in a bowl.",
            "Slice the chicken and add it on top.",
            "Mix olive oil and lemon juice for dressing.",
            "Drizzle dressing and serve."
        ],
        chefTips: [
            "Marinate chicken for 30 mins for extra flavor.",
            "Use mixed leafy greens for better texture.",
            "Add avocado for creaminess."
        ],
        nutrition: {
            calories: 420,
            carbohydrates: 12,
            fiber: 4,
            protein: 48,
            fat: 20,
            sodium: 520
        }
    },

    {
        name: "Beef Burger",
        image: "./images/eiliv-aceron-uBigm8w_MpA-unsplash.jpg",
        ingredients: [
            "200g ground beef patty",
            "1 burger bun",
            "Lettuce",
            "Tomato slices",
            "Cheddar cheese",
            "Ketchup and mustard"
        ],
        instructions: [
            "Season beef and shape into a patty.",
            "Cook the patty on a grill or pan.",
            "Toast the burger bun.",
            "Assemble bun, patty, cheese, and toppings.",
            "Serve immediately."
        ],
        chefTips: [
            "Do not press the patty while cooking.",
            "Use 80/20 beef for best juiciness.",
            "Toast bun with butter for better taste."
        ],
        nutrition: {
            calories: 690,
            carbohydrates: 42,
            fiber: 3,
            protein: 36,
            fat: 40,
            sodium: 890
        }
    },

    {
        name: "Spaghetti Bolognese",
        image: "./images/ati-nabaut-Uiro__CkZMs-unsplash.jpg",
        ingredients: [
            "200g spaghetti",
            "150g ground beef",
            "1 cup tomato sauce",
            "1 onion diced",
            "2 garlic cloves",
            "Salt, pepper, oregano"
        ],
        instructions: [
            "Boil spaghetti until al dente.",
            "Sauté onion and garlic.",
            "Add beef and cook until browned.",
            "Pour tomato sauce and simmer.",
            "Mix with spaghetti and serve."
        ],
        chefTips: [
            "Add Parmesan for richer flavor.",
            "Simmer sauce 20 mins for depth.",
            "Use fresh basil to elevate taste."
        ],
        nutrition: {
            calories: 580,
            carbohydrates: 68,
            fiber: 5,
            protein: 28,
            fat: 18,
            sodium: 630
        }
    },

    {
        name: "Chicken Alfredo Pasta",
        image: "./images/amin-ramezani-obTGpFzPfm0-unsplash.jpg",
        ingredients: [
            "200g fettuccine",
            "1 grilled chicken breast",
            "1 cup heavy cream",
            "1/2 cup Parmesan",
            "2 garlic cloves"
        ],
        instructions: [
            "Boil pasta.",
            "Sauté garlic in butter.",
            "Add cream and simmer.",
            "Mix in Parmesan.",
            "Add chicken and pasta."
        ],
        chefTips: [
            "Use fresh Parmesan only.",
            "Don’t over-thicken sauce.",
            "Add black pepper for aroma."
        ],
        nutrition: {
            calories: 760,
            carbohydrates: 65,
            fiber: 3,
            protein: 40,
            fat: 38,
            sodium: 520
        }
    },

    {
        name: "Shrimp Fried Rice",
        image: "./images/mr-brand-studio-tFwzxawNsDc-unsplash.jpg",
        ingredients: [
            "2 cups cooked rice",
            "200g shrimp",
            "2 eggs",
            "1/2 cup peas",
            "Soy sauce"
        ],
        instructions: [
            "Scramble eggs and set aside.",
            "Sauté shrimp.",
            "Add rice and vegetables.",
            "Mix in soy sauce.",
            "Combine eggs and serve."
        ],
        chefTips: [
            "Use cold rice for best texture.",
            "Don’t overcook shrimp.",
            "Add sesame oil for flavor."
        ],
        nutrition: {
            calories: 520,
            carbohydrates: 58,
            fiber: 3,
            protein: 32,
            fat: 14,
            sodium: 780
        }
    },

    {
        name: "Margherita Pizza",
        image: "./images/saahil-khatkhate-kfDsMDyX1K0-unsplash.jpg",
        ingredients: [
            "Pizza dough",
            "Tomato sauce",
            "Mozzarella",
            "Basil",
            "Olive oil"
        ],
        instructions: [
            "Spread sauce on dough.",
            "Add cheese.",
            "Bake at high heat.",
            "Top with basil."
        ],
        chefTips: [
            "Use fresh mozzarella.",
            "Bake on a stone.",
            "High heat improves crust."
        ],
        nutrition: {
            calories: 540,
            carbohydrates: 68,
            fiber: 3,
            protein: 22,
            fat: 16,
            sodium: 640
        }
    },

    {
        name: "Chicken Curry",
        image: "./images/charlesdeluvio-PqsImnjuElM-unsplash.jpg",
        ingredients: [
            "Chicken pieces",
            "Curry powder",
            "Coconut milk",
            "Onion",
            "Garlic"
        ],
        instructions: [
            "Sauté onion and garlic.",
            "Add chicken and spices.",
            "Pour coconut milk.",
            "Simmer until tender."
        ],
        chefTips: [
            "Use fresh ginger.",
            "Simmer longer for rich taste.",
            "Serve with basmati rice."
        ],
        nutrition: {
            calories: 610,
            carbohydrates: 18,
            fiber: 3,
            protein: 42,
            fat: 38,
            sodium: 540
        }
    },

    {
        name: "Salmon with Veggies",
        image: "./images/davey-gravy-4WPcz_5RVMk-unsplash.jpg",
        ingredients: [
            "Salmon fillet",
            "Broccoli",
            "Carrots",
            "Olive oil",
            "Lemon"
        ],
        instructions: [
            "Season salmon.",
            "Bake salmon and veggies.",
            "Serve with lemon."
        ],
        chefTips: [
            "Do not overcook salmon.",
            "Add herbs like dill.",
            "Use olive oil generously."
        ],
        nutrition: {
            calories: 480,
            carbohydrates: 14,
            fiber: 4,
            protein: 38,
            fat: 28,
            sodium: 420
        }
    },

    {
        name: "Chicken Shawarma Wrap",
        image: "./images/bayuaji-abiyu-_JIRNUeDGy8-unsplash.jpg",
        ingredients: [
            "Shawarma chicken",
            "Tortilla",
            "Garlic sauce",
            "Tomatoes",
            "Pickles"
        ],
        instructions: [
            "Cook chicken with spices.",
            "Fill tortilla with ingredients.",
            "Wrap tightly and grill."
        ],
        chefTips: [
            "Use yogurt in marinade.",
            "Add fries inside wrap.",
            "Toast wrap for crispiness."
        ],
        nutrition: {
            calories: 620,
            carbohydrates: 48,
            fiber: 3,
            protein: 34,
            fat: 28,
            sodium: 980
        }
    },

    {
        name: "Fish and Chips",
        image: "./images/julia-karnavusha-zWdBRmh8Gv8-unsplash.jpg",
        ingredients: [
            "White fish fillets",
            "Potatoes",
            "Flour",
            "Egg",
            "Breadcrumbs"
        ],
        instructions: [
            "Cut potatoes into fries and fry.",
            "Coat fish in flour, egg, then crumbs.",
            "Fry fish until golden.",
            "Place fries and fish together.",
            "Serve with lemon."
        ],
        chefTips: [
            "Use panko crumbs for crispiness.",
            "Double-fry potatoes for best texture.",
            "Serve with tartar sauce."
        ],
        nutrition: {
            calories: 720,
            carbohydrates: 68,
            fiber: 5,
            protein: 34,
            fat: 36,
            sodium: 620
        }
    },
];

let img = document.getElementById("mealImg");
let mealName = document.getElementById("mealName");
let ing = document.querySelector(".ingredient-list");
let ins = document.querySelector(".instructions-list");
let tips = document.getElementById('tips');
let caloriesValue = document.getElementById('calories-value');
let proteinValue = document.getElementById('protein-value');
let CarbohydratesValue = document.getElementById('Carbohydrates-value');
let FatValue = document.getElementById('Fat-value');
let FiberValue = document.getElementById('Fiber-value');
let SodiumValue = document.getElementById('Sodium-value');


showRandomMealDetails()





localStorage.setItem("mealsData", JSON.stringify(meals));

function showRandomMealDetails() {
    const meals = JSON.parse(localStorage.getItem("mealsData")) || [];
    if (meals.length === 0) {
        document.getElementById("mealCard").innerHTML = "<p>No meals found in Local Storage.</p>";
        return;
    }

    const meal = meals[Math.floor(Math.random() * meals.length)];

    img.setAttribute("src", meal.image);
    mealName.innerHTML = meal.name;
    ing.innerHTML = `${meal.ingredients.map(step => `<li>${step}</li>`).join("")}`;
    ins.innerHTML = `${meal.instructions.map(step => `<li>${step}</li>`).join("")}`;
    caloriesValue.innerHTML = meal.nutrition.calories + " kcal";
    proteinValue.innerHTML = meal.nutrition.protein + " g";
    CarbohydratesValue.innerHTML = meal.nutrition.carbohydrates + " g";
    FatValue.innerHTML = meal.nutrition.fat + " g";
    FiberValue.innerHTML = meal.nutrition.fiber + " g";
    SodiumValue.innerHTML = meal.nutrition.sodium + " mg";
    tips.innerHTML = `                    ${meal.chefTips.map(tip => `<li
    class="card mb-3"
    style="
    background-color: #fff8e6;
    border-left: 6px solid orange;
    "
    >
    <div class="card-body d-flex">
    <span class="fs-6"
    >${tip}</span
    >
    </div>
    </li>`).join("")}
    </ul>`
}



