const foods = {

"Chicken Biryani": {
image:"images/chicken-biryani.jpg",
category:"Rice",
cuisine:"Indian",
preparationTime:"30 Minutes",
cookingTime:"45 Minutes",
totalTime:"75 Minutes",
difficulty:"Medium",
servingSize:4,
calories:650,
protein:32,
carbs:58,
fat:28,
ingredients:[
{name:"Basmati Rice",quantity:"2 cups"},
{name:"Chicken",quantity:"500g"},
{name:"Onion",quantity:"2"},
{name:"Tomato",quantity:"2"},
{name:"Yogurt",quantity:"1 cup"},
{name:"Biryani Masala",quantity:"3 tbsp"}
],
steps:[
"Wash and soak rice.",
"Marinate chicken.",
"Cook onions and tomatoes.",
"Add chicken and spices.",
"Add rice and water.",
"Cook until done."
]
},

"Veg Biryani": {
image:"images/veg-biryani.jpg",
category:"Rice",
cuisine:"Indian",
preparationTime:"20 Minutes",
cookingTime:"35 Minutes",
totalTime:"55 Minutes",
difficulty:"Easy",
servingSize:4,
calories:480,
protein:10,
carbs:70,
fat:15,
ingredients:[
{name:"Rice",quantity:"2 cups"},
{name:"Mixed Vegetables",quantity:"2 cups"},
{name:"Onion",quantity:"2"},
{name:"Tomato",quantity:"2"},
{name:"Biryani Masala",quantity:"2 tbsp"}
],
steps:[
"Prepare vegetables.",
"Cook onions and tomatoes.",
"Add vegetables and spices.",
"Add rice and water.",
"Cook until fluffy."
]
},

"Masala Dosa": {
image:"images/masala-dosa.jpg",
category:"Breakfast",
cuisine:"South Indian",
preparationTime:"15 Minutes",
cookingTime:"20 Minutes",
totalTime:"35 Minutes",
difficulty:"Medium",
servingSize:2,
calories:320,
protein:8,
carbs:52,
fat:9,
ingredients:[
{name:"Dosa Batter",quantity:"2 cups"},
{name:"Potato",quantity:"3"},
{name:"Onion",quantity:"1"},
{name:"Mustard Seeds",quantity:"1 tsp"}
],
steps:[
"Prepare potato masala.",
"Heat dosa pan.",
"Spread batter.",
"Add masala.",
"Fold and serve."
]
},

"Idli": {
image:"images/idli.jpg",
category:"Breakfast",
cuisine:"South Indian",
preparationTime:"10 Minutes",
cookingTime:"15 Minutes",
totalTime:"25 Minutes",
difficulty:"Easy",
servingSize:4,
calories:180,
protein:5,
carbs:36,
fat:1,
ingredients:[
{name:"Idli Batter",quantity:"3 cups"}
],
steps:[
"Grease idli plates.",
"Pour batter.",
"Steam for 15 minutes.",
"Serve with chutney."
]
},

"Sambar": {
image:"images/sambar.jpg",
category:"Curry",
cuisine:"South Indian",
preparationTime:"15 Minutes",
cookingTime:"30 Minutes",
totalTime:"45 Minutes",
difficulty:"Easy",
servingSize:4,
calories:150,
protein:6,
carbs:20,
fat:4,
ingredients:[
{name:"Toor Dal",quantity:"1 cup"},
{name:"Vegetables",quantity:"2 cups"},
{name:"Sambar Powder",quantity:"2 tbsp"}
],
steps:[
"Cook dal.",
"Cook vegetables.",
"Mix together.",
"Add spices.",
"Boil and serve."
]
},

"Paneer Butter Masala": {
image:"images/paneer-butter-masala.jpg",
category:"Curry",
cuisine:"North Indian",
preparationTime:"20 Minutes",
cookingTime:"25 Minutes",
totalTime:"45 Minutes",
difficulty:"Medium",
servingSize:4,
calories:420,
protein:16,
carbs:18,
fat:30,
ingredients:[
{name:"Paneer",quantity:"250g"},
{name:"Tomato",quantity:"4"},
{name:"Butter",quantity:"3 tbsp"},
{name:"Cream",quantity:"1/2 cup"}
],
steps:[
"Prepare tomato gravy.",
"Blend smoothly.",
"Add butter and spices.",
"Add paneer cubes.",
"Finish with cream."
]
},

"Butter Chicken": {
image:"images/butter-chicken.jpg",
category:"Curry",
cuisine:"North Indian",
preparationTime:"30 Minutes",
cookingTime:"30 Minutes",
totalTime:"60 Minutes",
difficulty:"Medium",
servingSize:4,
calories:550,
protein:35,
carbs:15,
fat:38,
ingredients:[
{name:"Chicken",quantity:"500g"},
{name:"Butter",quantity:"4 tbsp"},
{name:"Tomatoes",quantity:"5"},
{name:"Cream",quantity:"1 cup"}
],
steps:[
"Marinate chicken.",
"Grill chicken.",
"Prepare gravy.",
"Combine chicken and gravy.",
"Add cream and serve."
]
},

"Chole Bhature": {
image:"images/chole-bhature.jpg",
category:"Main Course",
cuisine:"North Indian",
preparationTime:"30 Minutes",
cookingTime:"40 Minutes",
totalTime:"70 Minutes",
difficulty:"Medium",
servingSize:4,
calories:620,
protein:18,
carbs:78,
fat:24,
ingredients:[
{name:"Chickpeas",quantity:"2 cups"},
{name:"Flour",quantity:"3 cups"},
{name:"Onion",quantity:"2"}
],
steps:[
"Cook chickpeas.",
"Prepare masala.",
"Make bhature dough.",
"Deep fry bhature.",
"Serve together."
]
},

"Upma": {
image:"images/upma.jpg",
category:"Breakfast",
cuisine:"South Indian",
preparationTime:"10 Minutes",
cookingTime:"15 Minutes",
totalTime:"25 Minutes",
difficulty:"Easy",
servingSize:4,
calories:220,
protein:5,
carbs:35,
fat:6,
ingredients:[
{name:"Rava",quantity:"1 cup"},
{name:"Onion",quantity:"1"},
{name:"Green Chili",quantity:"2"}
],
steps:[
"Roast rava.",
"Prepare tempering.",
"Add water.",
"Add rava slowly.",
"Cook until fluffy."
]
},

"Gulab Jamun": {
image:"images/gulab-jamun.jpg",
category:"Dessert",
cuisine:"Indian",
preparationTime:"20 Minutes",
cookingTime:"25 Minutes",
totalTime:"45 Minutes",
difficulty:"Medium",
servingSize:6,
calories:300,
protein:4,
carbs:48,
fat:10,
ingredients:[
{name:"Milk Powder",quantity:"1 cup"},
{name:"Flour",quantity:"3 tbsp"},
{name:"Sugar",quantity:"2 cups"},
{name:"Oil",quantity:"for frying"}
],
steps:[
"Prepare dough.",
"Make balls.",
"Deep fry.",
"Prepare sugar syrup.",
"Soak and serve."
]
},
"Pongal": {
image:"images/pongal.jpg",
category:"Breakfast",
cuisine:"South Indian",
preparationTime:"10 Minutes",
cookingTime:"25 Minutes",
totalTime:"35 Minutes",
difficulty:"Easy",
servingSize:4,
calories:280,
protein:8,
carbs:42,
fat:8,
ingredients:[
{name:"Rice",quantity:"1 cup"},
{name:"Moong Dal",quantity:"1/2 cup"},
{name:"Ghee",quantity:"2 tbsp"},
{name:"Pepper",quantity:"1 tsp"},
{name:"Cashews",quantity:"10"}
],
steps:[
"Wash rice and dal.",
"Pressure cook until soft.",
"Prepare tempering.",
"Mix well.",
"Serve hot."
]
},

"Medu Vada": {
image:"images/medu-vada.jpg",
category:"Breakfast",
cuisine:"South Indian",
preparationTime:"20 Minutes",
cookingTime:"15 Minutes",
totalTime:"35 Minutes",
difficulty:"Medium",
servingSize:4,
calories:250,
protein:7,
carbs:28,
fat:10,
ingredients:[
{name:"Urad Dal",quantity:"1 cup"},
{name:"Onion",quantity:"1"},
{name:"Green Chili",quantity:"2"}
],
steps:[
"Soak dal.",
"Grind batter.",
"Add spices.",
"Shape vadas.",
"Deep fry."
]
},

"Poori": {
image:"images/poori.jpg",
category:"Breakfast",
cuisine:"Indian",
preparationTime:"15 Minutes",
cookingTime:"15 Minutes",
totalTime:"30 Minutes",
difficulty:"Easy",
servingSize:4,
calories:320,
protein:6,
carbs:40,
fat:15,
ingredients:[
{name:"Wheat Flour",quantity:"2 cups"},
{name:"Water",quantity:"1 cup"},
{name:"Oil",quantity:"for frying"}
],
steps:[
"Prepare dough.",
"Rest dough.",
"Roll circles.",
"Deep fry.",
"Serve hot."
]
},
"Andhra Chicken Curry": {
image:"images/andhra-chicken-curry.jpg",
category:"Curry",
cuisine:"Andhra",
preparationTime:"20 Minutes",
cookingTime:"40 Minutes",
totalTime:"60 Minutes",
difficulty:"Medium",
servingSize:4,
calories:420,
protein:35,
carbs:8,
fat:25,
ingredients:[
{name:"Chicken",quantity:"500g"},
{name:"Onions",quantity:"2"},
{name:"Tomatoes",quantity:"2"},
{name:"Red Chili Powder",quantity:"2 tbsp"}
],
steps:[
"Marinate chicken.",
"Cook onions until golden.",
"Add tomatoes and spices.",
"Add chicken.",
"Cook until tender."
]
},

"Gongura Chicken": {
image:"images/gongura-chicken.jpg",
category:"Curry",
cuisine:"Andhra",
preparationTime:"20 Minutes",
cookingTime:"40 Minutes",
totalTime:"60 Minutes",
difficulty:"Medium",
servingSize:4,
calories:430,
protein:36,
carbs:7,
fat:26,
ingredients:[
{name:"Chicken",quantity:"500g"},
{name:"Gongura Leaves",quantity:"2 cups"},
{name:"Onions",quantity:"2"}
],
steps:[
"Cook chicken separately.",
"Prepare gongura paste.",
"Mix chicken and gongura.",
"Cook for 15 minutes.",
"Serve hot."
]
},

"Gongura Mutton": {
image:"images/gongura-mutton.jpg",
category:"Curry",
cuisine:"Andhra",
preparationTime:"30 Minutes",
cookingTime:"60 Minutes",
totalTime:"90 Minutes",
difficulty:"Hard",
servingSize:4,
calories:520,
protein:38,
carbs:6,
fat:34,
ingredients:[
{name:"Mutton",quantity:"500g"},
{name:"Gongura Leaves",quantity:"2 cups"},
{name:"Onions",quantity:"2"}
],
steps:[
"Pressure cook mutton.",
"Prepare gongura paste.",
"Mix together.",
"Cook until thick.",
"Serve."
]
},

"Chicken 65": {
image:"images/chicken-65.jpg",
category:"Starter",
cuisine:"South Indian",
preparationTime:"20 Minutes",
cookingTime:"15 Minutes",
totalTime:"35 Minutes",
difficulty:"Easy",
servingSize:4,
calories:390,
protein:30,
carbs:12,
fat:24,
ingredients:[
{name:"Chicken",quantity:"500g"},
{name:"Corn Flour",quantity:"3 tbsp"},
{name:"Red Chili Powder",quantity:"2 tbsp"}
],
steps:[
"Marinate chicken.",
"Coat with flour.",
"Deep fry.",
"Toss with curry leaves.",
"Serve."
]
},

"Chicken Fry": {
image:"images/chicken-fry.jpg",
category:"Starter",
cuisine:"Indian",
preparationTime:"15 Minutes",
cookingTime:"25 Minutes",
totalTime:"40 Minutes",
difficulty:"Easy",
servingSize:4,
calories:370,
protein:32,
carbs:6,
fat:24,
ingredients:[
{name:"Chicken",quantity:"500g"},
{name:"Spices",quantity:"3 tbsp"}
],
steps:[
"Marinate chicken.",
"Heat oil.",
"Cook chicken.",
"Stir until dry.",
"Serve."
]
},

"Mutton Curry": {
image:"images/mutton-curry.jpg",
category:"Curry",
cuisine:"Indian",
preparationTime:"20 Minutes",
cookingTime:"60 Minutes",
totalTime:"80 Minutes",
difficulty:"Medium",
servingSize:4,
calories:480,
protein:36,
carbs:8,
fat:30,
ingredients:[
{name:"Mutton",quantity:"500g"},
{name:"Onions",quantity:"2"},
{name:"Tomatoes",quantity:"2"}
],
steps:[
"Cook onions.",
"Add mutton and spices.",
"Pressure cook.",
"Prepare gravy.",
"Serve."
]
},

"Fish Curry": {
image:"images/fish-curry.jpg",
category:"Seafood",
cuisine:"Indian",
preparationTime:"15 Minutes",
cookingTime:"25 Minutes",
totalTime:"40 Minutes",
difficulty:"Easy",
servingSize:4,
calories:290,
protein:28,
carbs:6,
fat:16,
ingredients:[
{name:"Fish",quantity:"500g"},
{name:"Tamarind",quantity:"small ball"},
{name:"Tomatoes",quantity:"2"}
],
steps:[
"Prepare curry base.",
"Add spices.",
"Add fish.",
"Cook gently.",
"Serve."
]
},

"Fish Fry": {
image:"images/fish-fry.jpg",
category:"Seafood",
cuisine:"Indian",
preparationTime:"15 Minutes",
cookingTime:"15 Minutes",
totalTime:"30 Minutes",
difficulty:"Easy",
servingSize:4,
calories:310,
protein:30,
carbs:4,
fat:18,
ingredients:[
{name:"Fish Fillets",quantity:"500g"},
{name:"Spices",quantity:"2 tbsp"}
],
steps:[
"Marinate fish.",
"Heat oil.",
"Fry both sides.",
"Cook until crisp.",
"Serve."
]
},

"Egg Curry": {
image:"images/egg-curry.jpg",
category:"Curry",
cuisine:"Indian",
preparationTime:"10 Minutes",
cookingTime:"20 Minutes",
totalTime:"30 Minutes",
difficulty:"Easy",
servingSize:4,
calories:220,
protein:14,
carbs:8,
fat:14,
ingredients:[
{name:"Eggs",quantity:"6"},
{name:"Onions",quantity:"2"},
{name:"Tomatoes",quantity:"2"}
],
steps:[
"Boil eggs.",
"Prepare gravy.",
"Add eggs.",
"Cook briefly.",
"Serve."
]
},

"Egg Biryani": {
image:"images/egg-biryani.jpg",
category:"Rice",
cuisine:"Indian",
preparationTime:"20 Minutes",
cookingTime:"35 Minutes",
totalTime:"55 Minutes",
difficulty:"Medium",
servingSize:4,
calories:520,
protein:18,
carbs:60,
fat:20,
ingredients:[
{name:"Rice",quantity:"2 cups"},
{name:"Eggs",quantity:"6"},
{name:"Biryani Masala",quantity:"2 tbsp"}
],
steps:[
"Boil eggs.",
"Prepare masala.",
"Add rice.",
"Cook biryani.",
"Serve."
]
},

"Veg Pulao": {
image:"images/veg-pulao.jpg",
category:"Rice",
cuisine:"Indian",
preparationTime:"15 Minutes",
cookingTime:"25 Minutes",
totalTime:"40 Minutes",
difficulty:"Easy",
servingSize:4,
calories:340,
protein:8,
carbs:58,
fat:8,
ingredients:[
{name:"Rice",quantity:"2 cups"},
{name:"Mixed Vegetables",quantity:"2 cups"}
],
steps:[
"Prepare vegetables.",
"Cook spices.",
"Add rice.",
"Cook until fluffy.",
"Serve."
]
},

"Jeera Rice": {
image:"images/jeera-rice.jpg",
category:"Rice",
cuisine:"Indian",
preparationTime:"5 Minutes",
cookingTime:"20 Minutes",
totalTime:"25 Minutes",
difficulty:"Easy",
servingSize:4,
calories:250,
protein:4,
carbs:48,
fat:4,
ingredients:[
{name:"Rice",quantity:"2 cups"},
{name:"Cumin Seeds",quantity:"2 tsp"}
],
steps:[
"Cook rice.",
"Prepare cumin tempering.",
"Mix rice.",
"Cook briefly.",
"Serve."
]
},

"Kaju Pulao": {
image:"images/kaju-pulao.jpg",
category:"Rice",
cuisine:"Indian",
preparationTime:"10 Minutes",
cookingTime:"25 Minutes",
totalTime:"35 Minutes",
difficulty:"Easy",
servingSize:4,
calories:380,
protein:8,
carbs:52,
fat:14,
ingredients:[
{name:"Rice",quantity:"2 cups"},
{name:"Cashews",quantity:"1/2 cup"}
],
steps:[
"Fry cashews.",
"Cook rice with spices.",
"Mix together.",
"Cook briefly.",
"Serve."
]
},

"Mushroom Curry": {
image:"images/mushroom-curry.jpg",
category:"Curry",
cuisine:"Indian",
preparationTime:"15 Minutes",
cookingTime:"20 Minutes",
totalTime:"35 Minutes",
difficulty:"Easy",
servingSize:4,
calories:180,
protein:6,
carbs:12,
fat:10,
ingredients:[
{name:"Mushrooms",quantity:"300g"},
{name:"Onions",quantity:"2"},
{name:"Tomatoes",quantity:"2"}
],
steps:[
"Cook onions.",
"Add tomatoes.",
"Add mushrooms.",
"Cook until soft.",
"Serve."
]
},

"Mixed Vegetable Curry": {
image:"images/mixed-vegetable-curry.jpg",
category:"Curry",
cuisine:"Indian",
preparationTime:"15 Minutes",
cookingTime:"25 Minutes",
totalTime:"40 Minutes",
difficulty:"Easy",
servingSize:4,
calories:190,
protein:5,
carbs:20,
fat:8,
ingredients:[
{name:"Mixed Vegetables",quantity:"3 cups"},
{name:"Onions",quantity:"2"},
{name:"Tomatoes",quantity:"2"}
],
steps:[
"Prepare vegetables.",
"Cook masala.",
"Add vegetables.",
"Cook until tender.",
"Serve."
]
},
"Chocolate Shake": {
image:"images/chocolate-shake.jpg",
category:"Beverage",
cuisine:"International",
preparationTime:"5 Minutes",
cookingTime:"0 Minutes",
totalTime:"5 Minutes",
difficulty:"Easy",
servingSize:2,
calories:260,
protein:6,
carbs:42,
fat:7,
ingredients:[
{name:"Milk",quantity:"500ml"},
{name:"Chocolate Syrup",quantity:"4 tbsp"},
{name:"Ice Cream",quantity:"2 scoops"}
],
steps:[
"Add all ingredients into blender.",
"Blend until smooth.",
"Pour into glasses.",
"Serve chilled."
]
},

"Mango Shake": {
image:"images/mango-shake.jpg",
category:"Beverage",
cuisine:"International",
preparationTime:"5 Minutes",
cookingTime:"0 Minutes",
totalTime:"5 Minutes",
difficulty:"Easy",
servingSize:2,
calories:220,
protein:5,
carbs:38,
fat:5,
ingredients:[
{name:"Mango",quantity:"2"},
{name:"Milk",quantity:"500ml"},
{name:"Sugar",quantity:"2 tbsp"}
],
steps:[
"Peel mangoes.",
"Blend with milk.",
"Add sugar.",
"Serve chilled."
]
},

"Oreo Shake": {
image:"images/oreo-shake.jpg",
category:"Beverage",
cuisine:"International",
preparationTime:"5 Minutes",
cookingTime:"0 Minutes",
totalTime:"5 Minutes",
difficulty:"Easy",
servingSize:2,
calories:320,
protein:7,
carbs:48,
fat:10,
ingredients:[
{name:"Oreo Biscuits",quantity:"8"},
{name:"Milk",quantity:"500ml"},
{name:"Ice Cream",quantity:"2 scoops"}
],
steps:[
"Add ingredients to blender.",
"Blend thoroughly.",
"Pour into glasses.",
"Serve."
]
},

"Cold Coffee": {
image:"images/cold-coffee.jpg",
category:"Beverage",
cuisine:"International",
preparationTime:"5 Minutes",
cookingTime:"0 Minutes",
totalTime:"5 Minutes",
difficulty:"Easy",
servingSize:2,
calories:180,
protein:4,
carbs:22,
fat:6,
ingredients:[
{name:"Coffee Powder",quantity:"2 tsp"},
{name:"Milk",quantity:"500ml"},
{name:"Sugar",quantity:"2 tbsp"}
],
steps:[
"Mix coffee and milk.",
"Add sugar.",
"Blend with ice.",
"Serve chilled."
]
},

"Orange Juice": {
image:"images/orange-juice.jpg",
category:"Juice",
cuisine:"International",
preparationTime:"10 Minutes",
cookingTime:"0 Minutes",
totalTime:"10 Minutes",
difficulty:"Easy",
servingSize:2,
calories:110,
protein:2,
carbs:25,
fat:0,
ingredients:[
{name:"Oranges",quantity:"6"}
],
steps:[
"Peel oranges.",
"Extract juice.",
"Strain if required.",
"Serve fresh."
]
},

"Watermelon Juice": {
image:"images/watermelon-juice.jpg",
category:"Juice",
cuisine:"International",
preparationTime:"10 Minutes",
cookingTime:"0 Minutes",
totalTime:"10 Minutes",
difficulty:"Easy",
servingSize:2,
calories:90,
protein:1,
carbs:20,
fat:0,
ingredients:[
{name:"Watermelon",quantity:"4 cups"}
],
steps:[
"Cut watermelon.",
"Blend smoothly.",
"Strain if desired.",
"Serve chilled."
]
},

"Banana Shake": {
image:"images/banana-shake.jpg",
category:"Beverage",
cuisine:"International",
preparationTime:"5 Minutes",
cookingTime:"0 Minutes",
totalTime:"5 Minutes",
difficulty:"Easy",
servingSize:2,
calories:240,
protein:6,
carbs:40,
fat:5,
ingredients:[
{name:"Bananas",quantity:"2"},
{name:"Milk",quantity:"500ml"}
],
steps:[
"Add ingredients to blender.",
"Blend well.",
"Pour into glasses.",
"Serve."
]
},

"Vanilla Ice Cream": {
image:"images/vanilla-ice-cream.jpg",
category:"Dessert",
cuisine:"International",
preparationTime:"15 Minutes",
cookingTime:"0 Minutes",
totalTime:"15 Minutes",
difficulty:"Easy",
servingSize:4,
calories:180,
protein:3,
carbs:22,
fat:8,
ingredients:[
{name:"Milk",quantity:"500ml"},
{name:"Cream",quantity:"200ml"},
{name:"Sugar",quantity:"1/2 cup"}
],
steps:[
"Mix ingredients.",
"Freeze mixture.",
"Stir occasionally.",
"Serve frozen."
]
},

"Chocolate Cake": {
image:"images/chocolate-cake.jpg",
category:"Dessert",
cuisine:"International",
preparationTime:"20 Minutes",
cookingTime:"35 Minutes",
totalTime:"55 Minutes",
difficulty:"Medium",
servingSize:8,
calories:380,
protein:5,
carbs:50,
fat:18,
ingredients:[
{name:"Flour",quantity:"2 cups"},
{name:"Cocoa Powder",quantity:"1/2 cup"},
{name:"Sugar",quantity:"1 cup"}
],
steps:[
"Prepare batter.",
"Bake at 180°C.",
"Cool completely.",
"Serve."
]
},

"Brownie": {
image:"images/brownie.jpg",
category:"Dessert",
cuisine:"International",
preparationTime:"15 Minutes",
cookingTime:"30 Minutes",
totalTime:"45 Minutes",
difficulty:"Easy",
servingSize:6,
calories:320,
protein:4,
carbs:42,
fat:14,
ingredients:[
{name:"Chocolate",quantity:"200g"},
{name:"Flour",quantity:"1 cup"},
{name:"Sugar",quantity:"1 cup"}
],
steps:[
"Prepare batter.",
"Bake until done.",
"Cool slightly.",
"Cut and serve."
]
},

"Donut": {
image:"images/donut.jpg",
category:"Bakery",
cuisine:"International",
preparationTime:"30 Minutes",
cookingTime:"20 Minutes",
totalTime:"50 Minutes",
difficulty:"Medium",
servingSize:6,
calories:280,
protein:4,
carbs:36,
fat:12,
ingredients:[
{name:"Flour",quantity:"2 cups"},
{name:"Yeast",quantity:"1 tsp"},
{name:"Sugar",quantity:"1/2 cup"}
],
steps:[
"Prepare dough.",
"Allow dough to rise.",
"Shape donuts.",
"Fry and glaze."
]
},

"Cookies": {
image:"images/cookies.jpg",
category:"Bakery",
cuisine:"International",
preparationTime:"15 Minutes",
cookingTime:"15 Minutes",
totalTime:"30 Minutes",
difficulty:"Easy",
servingSize:10,
calories:140,
protein:2,
carbs:18,
fat:6,
ingredients:[
{name:"Flour",quantity:"2 cups"},
{name:"Butter",quantity:"100g"},
{name:"Sugar",quantity:"1 cup"}
],
steps:[
"Prepare dough.",
"Shape cookies.",
"Bake until golden.",
"Cool and serve."
]
},

"Cupcake": {
image:"images/cupcake.jpg",
category:"Bakery",
cuisine:"International",
preparationTime:"15 Minutes",
cookingTime:"20 Minutes",
totalTime:"35 Minutes",
difficulty:"Easy",
servingSize:6,
calories:210,
protein:3,
carbs:28,
fat:8,
ingredients:[
{name:"Flour",quantity:"1 cup"},
{name:"Sugar",quantity:"1/2 cup"},
{name:"Butter",quantity:"50g"}
],
steps:[
"Prepare batter.",
"Fill cupcake moulds.",
"Bake.",
"Cool and serve."
]
},

"Muffin": {
image:"images/muffin.jpg",
category:"Bakery",
cuisine:"International",
preparationTime:"15 Minutes",
cookingTime:"20 Minutes",
totalTime:"35 Minutes",
difficulty:"Easy",
servingSize:6,
calories:220,
protein:4,
carbs:30,
fat:8,
ingredients:[
{name:"Flour",quantity:"1 cup"},
{name:"Milk",quantity:"1/2 cup"},
{name:"Sugar",quantity:"1/2 cup"}
],
steps:[
"Mix ingredients.",
"Fill muffin tray.",
"Bake.",
"Serve."
]
},
"Margherita Pizza": {
image:"images/margherita-pizza.jpg",
category:"Fast Food",
cuisine:"Italian",
preparationTime:"20 Minutes",
cookingTime:"15 Minutes",
totalTime:"35 Minutes",
difficulty:"Medium",
servingSize:4,
calories:285,
protein:12,
carbs:36,
fat:10,
ingredients:[
{name:"Pizza Dough",quantity:"1"},
{name:"Mozzarella Cheese",quantity:"200g"},
{name:"Tomato Sauce",quantity:"1/2 cup"}
],
steps:[
"Prepare pizza base.",
"Spread sauce.",
"Add cheese.",
"Bake for 15 minutes.",
"Serve hot."
]
},

"Pepperoni Pizza": {
image:"images/pepperoni-pizza.jpg",
category:"Fast Food",
cuisine:"Italian",
preparationTime:"20 Minutes",
cookingTime:"15 Minutes",
totalTime:"35 Minutes",
difficulty:"Medium",
servingSize:4,
calories:340,
protein:15,
carbs:38,
fat:14,
ingredients:[
{name:"Pizza Dough",quantity:"1"},
{name:"Pepperoni",quantity:"100g"},
{name:"Cheese",quantity:"200g"}
],
steps:[
"Prepare dough.",
"Add toppings.",
"Bake until golden.",
"Slice.",
"Serve."
]
},

"Veg Burger": {
image:"images/veg-burger.jpg",
category:"Fast Food",
cuisine:"American",
preparationTime:"15 Minutes",
cookingTime:"15 Minutes",
totalTime:"30 Minutes",
difficulty:"Easy",
servingSize:2,
calories:320,
protein:8,
carbs:42,
fat:12,
ingredients:[
{name:"Burger Bun",quantity:"2"},
{name:"Veg Patty",quantity:"2"},
{name:"Lettuce",quantity:"2 leaves"}
],
steps:[
"Cook patties.",
"Assemble burger.",
"Add vegetables.",
"Serve."
]
},

"Chicken Burger": {
image:"images/chicken-burger.jpg",
category:"Fast Food",
cuisine:"American",
preparationTime:"15 Minutes",
cookingTime:"15 Minutes",
totalTime:"30 Minutes",
difficulty:"Easy",
servingSize:2,
calories:420,
protein:22,
carbs:40,
fat:18,
ingredients:[
{name:"Burger Bun",quantity:"2"},
{name:"Chicken Patty",quantity:"2"},
{name:"Cheese Slice",quantity:"2"}
],
steps:[
"Cook patties.",
"Toast buns.",
"Assemble burger.",
"Serve hot."
]
},

"French Fries": {
image:"images/french-fries.jpg",
category:"Snack",
cuisine:"American",
preparationTime:"10 Minutes",
cookingTime:"15 Minutes",
totalTime:"25 Minutes",
difficulty:"Easy",
servingSize:2,
calories:365,
protein:4,
carbs:48,
fat:17,
ingredients:[
{name:"Potatoes",quantity:"4"},
{name:"Oil",quantity:"for frying"}
],
steps:[
"Cut potatoes.",
"Deep fry.",
"Season with salt.",
"Serve."
]
},

"Club Sandwich": {
image:"images/club-sandwich.jpg",
category:"Snack",
cuisine:"American",
preparationTime:"15 Minutes",
cookingTime:"10 Minutes",
totalTime:"25 Minutes",
difficulty:"Easy",
servingSize:2,
calories:290,
protein:12,
carbs:34,
fat:10,
ingredients:[
{name:"Bread",quantity:"6 slices"},
{name:"Vegetables",quantity:"1 cup"},
{name:"Mayonnaise",quantity:"2 tbsp"}
],
steps:[
"Toast bread.",
"Prepare filling.",
"Layer ingredients.",
"Cut and serve."
]
},

"White Sauce Pasta": {
image:"images/white-sauce-pasta.jpg",
category:"Pasta",
cuisine:"Italian",
preparationTime:"15 Minutes",
cookingTime:"20 Minutes",
totalTime:"35 Minutes",
difficulty:"Medium",
servingSize:4,
calories:410,
protein:12,
carbs:48,
fat:18,
ingredients:[
{name:"Pasta",quantity:"250g"},
{name:"Milk",quantity:"2 cups"},
{name:"Butter",quantity:"2 tbsp"}
],
steps:[
"Boil pasta.",
"Prepare white sauce.",
"Mix together.",
"Serve hot."
]
},

"Red Sauce Pasta": {
image:"images/red-sauce-pasta.jpg",
category:"Pasta",
cuisine:"Italian",
preparationTime:"15 Minutes",
cookingTime:"20 Minutes",
totalTime:"35 Minutes",
difficulty:"Easy",
servingSize:4,
calories:360,
protein:10,
carbs:54,
fat:10,
ingredients:[
{name:"Pasta",quantity:"250g"},
{name:"Tomato Sauce",quantity:"1 cup"}
],
steps:[
"Cook pasta.",
"Prepare sauce.",
"Mix pasta and sauce.",
"Serve."
]
},

"Hakka Noodles": {
image:"images/hakka-noodles.jpg",
category:"Noodles",
cuisine:"Chinese",
preparationTime:"15 Minutes",
cookingTime:"15 Minutes",
totalTime:"30 Minutes",
difficulty:"Easy",
servingSize:4,
calories:330,
protein:8,
carbs:52,
fat:10,
ingredients:[
{name:"Noodles",quantity:"250g"},
{name:"Vegetables",quantity:"2 cups"}
],
steps:[
"Boil noodles.",
"Stir fry vegetables.",
"Add noodles.",
"Mix sauces.",
"Serve."
]
},

"Chicken Noodles": {
image:"images/chicken-noodles.jpg",
category:"Noodles",
cuisine:"Chinese",
preparationTime:"15 Minutes",
cookingTime:"20 Minutes",
totalTime:"35 Minutes",
difficulty:"Easy",
servingSize:4,
calories:420,
protein:20,
carbs:50,
fat:14,
ingredients:[
{name:"Noodles",quantity:"250g"},
{name:"Chicken",quantity:"250g"}
],
steps:[
"Cook noodles.",
"Cook chicken.",
"Mix vegetables.",
"Combine all.",
"Serve."
]
},

"Veg Fried Rice": {
image:"images/veg-fried-rice.jpg",
category:"Rice",
cuisine:"Chinese",
preparationTime:"10 Minutes",
cookingTime:"15 Minutes",
totalTime:"25 Minutes",
difficulty:"Easy",
servingSize:4,
calories:310,
protein:7,
carbs:50,
fat:8,
ingredients:[
{name:"Rice",quantity:"3 cups"},
{name:"Vegetables",quantity:"2 cups"}
],
steps:[
"Cook rice.",
"Stir fry vegetables.",
"Add rice.",
"Mix sauces.",
"Serve."
]
},

"Veg Manchurian": {
image:"images/veg-manchurian.jpg",
category:"Starter",
cuisine:"Chinese",
preparationTime:"20 Minutes",
cookingTime:"20 Minutes",
totalTime:"40 Minutes",
difficulty:"Medium",
servingSize:4,
calories:280,
protein:6,
carbs:32,
fat:12,
ingredients:[
{name:"Cabbage",quantity:"2 cups"},
{name:"Carrot",quantity:"1 cup"},
{name:"Corn Flour",quantity:"4 tbsp"}
],
steps:[
"Prepare balls.",
"Deep fry.",
"Prepare sauce.",
"Mix together.",
"Serve."
]
},

"Spring Rolls": {
image:"images/spring-rolls.jpg",
category:"Starter",
cuisine:"Chinese",
preparationTime:"25 Minutes",
cookingTime:"15 Minutes",
totalTime:"40 Minutes",
difficulty:"Medium",
servingSize:4,
calories:250,
protein:5,
carbs:28,
fat:12,
ingredients:[
{name:"Roll Sheets",quantity:"10"},
{name:"Vegetables",quantity:"2 cups"}
],
steps:[
"Prepare filling.",
"Fill sheets.",
"Roll tightly.",
"Deep fry.",
"Serve."
]
},

"Momos": {
image:"images/momos.jpg",
category:"Snack",
cuisine:"Tibetan",
preparationTime:"25 Minutes",
cookingTime:"15 Minutes",
totalTime:"40 Minutes",
difficulty:"Medium",
servingSize:4,
calories:220,
protein:8,
carbs:30,
fat:6,
ingredients:[
{name:"Flour",quantity:"2 cups"},
{name:"Vegetable Filling",quantity:"2 cups"}
],
steps:[
"Prepare dough.",
"Prepare filling.",
"Shape momos.",
"Steam.",
"Serve."
]
},

"Hot Dog": {
image:"images/hot-dog.jpg",
category:"Fast Food",
cuisine:"American",
preparationTime:"10 Minutes",
cookingTime:"10 Minutes",
totalTime:"20 Minutes",
difficulty:"Easy",
servingSize:2,
calories:340,
protein:12,
carbs:30,
fat:18,
ingredients:[
{name:"Hot Dog Bun",quantity:"2"},
{name:"Sausage",quantity:"2"}
],
steps:[
"Cook sausage.",
"Toast bun.",
"Assemble hot dog.",
"Serve."
]
},
"Sushi": {
image:"images/sushi.jpg",
category:"Seafood",
cuisine:"Japanese",
preparationTime:"40 Minutes",
cookingTime:"20 Minutes",
totalTime:"60 Minutes",
difficulty:"Hard",
servingSize:4,
calories:250,
protein:8,
carbs:38,
fat:4,
ingredients:[
{name:"Sushi Rice",quantity:"2 cups"},
{name:"Nori Sheets",quantity:"5"},
{name:"Salmon",quantity:"200g"}
],
steps:[
"Cook sushi rice.",
"Prepare fillings.",
"Place rice on nori.",
"Roll tightly.",
"Cut and serve."
]
},

"Tacos": {
image:"images/tacos.jpg",
category:"Fast Food",
cuisine:"Mexican",
preparationTime:"15 Minutes",
cookingTime:"15 Minutes",
totalTime:"30 Minutes",
difficulty:"Easy",
servingSize:4,
calories:280,
protein:10,
carbs:30,
fat:12,
ingredients:[
{name:"Taco Shells",quantity:"8"},
{name:"Vegetables",quantity:"2 cups"},
{name:"Cheese",quantity:"100g"}
],
steps:[
"Prepare filling.",
"Fill taco shells.",
"Add cheese.",
"Serve immediately."
]
},

"Burrito": {
image:"images/burrito.jpg",
category:"Fast Food",
cuisine:"Mexican",
preparationTime:"20 Minutes",
cookingTime:"15 Minutes",
totalTime:"35 Minutes",
difficulty:"Easy",
servingSize:4,
calories:420,
protein:15,
carbs:50,
fat:16,
ingredients:[
{name:"Tortilla",quantity:"4"},
{name:"Rice",quantity:"2 cups"},
{name:"Beans",quantity:"1 cup"}
],
steps:[
"Prepare fillings.",
"Place in tortilla.",
"Roll tightly.",
"Serve warm."
]
},

"Chicken Shawarma": {
image:"images/chicken-shawarma.jpg",
category:"Fast Food",
cuisine:"Middle Eastern",
preparationTime:"30 Minutes",
cookingTime:"20 Minutes",
totalTime:"50 Minutes",
difficulty:"Medium",
servingSize:4,
calories:390,
protein:28,
carbs:32,
fat:18,
ingredients:[
{name:"Chicken",quantity:"500g"},
{name:"Pita Bread",quantity:"4"},
{name:"Garlic Sauce",quantity:"1/2 cup"}
],
steps:[
"Marinate chicken.",
"Cook chicken.",
"Prepare pita.",
"Fill and roll.",
"Serve."
]
},

"Lasagna": {
image:"images/lasagna.jpg",
category:"Pasta",
cuisine:"Italian",
preparationTime:"30 Minutes",
cookingTime:"40 Minutes",
totalTime:"70 Minutes",
difficulty:"Hard",
servingSize:6,
calories:450,
protein:18,
carbs:42,
fat:22,
ingredients:[
{name:"Lasagna Sheets",quantity:"12"},
{name:"Cheese",quantity:"250g"},
{name:"Tomato Sauce",quantity:"2 cups"}
],
steps:[
"Prepare layers.",
"Arrange sheets and sauce.",
"Add cheese.",
"Bake.",
"Serve hot."
]
},

"Nachos": {
image:"images/nachos.jpg",
category:"Snack",
cuisine:"Mexican",
preparationTime:"10 Minutes",
cookingTime:"10 Minutes",
totalTime:"20 Minutes",
difficulty:"Easy",
servingSize:4,
calories:300,
protein:7,
carbs:34,
fat:15,
ingredients:[
{name:"Nacho Chips",quantity:"200g"},
{name:"Cheese",quantity:"150g"},
{name:"Jalapenos",quantity:"50g"}
],
steps:[
"Arrange chips.",
"Add toppings.",
"Bake briefly.",
"Serve."
]
},

"Ramen": {
image:"images/ramen.jpg",
category:"Soup",
cuisine:"Japanese",
preparationTime:"20 Minutes",
cookingTime:"25 Minutes",
totalTime:"45 Minutes",
difficulty:"Medium",
servingSize:4,
calories:420,
protein:14,
carbs:55,
fat:14,
ingredients:[
{name:"Ramen Noodles",quantity:"250g"},
{name:"Broth",quantity:"4 cups"},
{name:"Eggs",quantity:"4"}
],
steps:[
"Prepare broth.",
"Cook noodles.",
"Combine ingredients.",
"Serve hot."
]
},

"Udon": {
image:"images/udon.jpg",
category:"Noodles",
cuisine:"Japanese",
preparationTime:"15 Minutes",
cookingTime:"20 Minutes",
totalTime:"35 Minutes",
difficulty:"Easy",
servingSize:4,
calories:350,
protein:10,
carbs:58,
fat:6,
ingredients:[
{name:"Udon Noodles",quantity:"250g"},
{name:"Broth",quantity:"4 cups"}
],
steps:[
"Cook noodles.",
"Prepare broth.",
"Combine and serve."
]
},

"Kimchi Fried Rice": {
image:"images/kimchi-fried-rice.jpg",
category:"Rice",
cuisine:"Korean",
preparationTime:"10 Minutes",
cookingTime:"15 Minutes",
totalTime:"25 Minutes",
difficulty:"Easy",
servingSize:4,
calories:320,
protein:8,
carbs:48,
fat:10,
ingredients:[
{name:"Rice",quantity:"3 cups"},
{name:"Kimchi",quantity:"1 cup"}
],
steps:[
"Cook rice.",
"Stir fry kimchi.",
"Add rice.",
"Mix thoroughly.",
"Serve."
]
},

"Bibimbap": {
image:"images/bibimbap.jpg",
category:"Rice",
cuisine:"Korean",
preparationTime:"20 Minutes",
cookingTime:"20 Minutes",
totalTime:"40 Minutes",
difficulty:"Medium",
servingSize:4,
calories:380,
protein:14,
carbs:48,
fat:12,
ingredients:[
{name:"Rice",quantity:"2 cups"},
{name:"Vegetables",quantity:"2 cups"},
{name:"Eggs",quantity:"4"}
],
steps:[
"Cook rice.",
"Prepare vegetables.",
"Assemble bowl.",
"Add egg.",
"Serve."
]
},

"Pad Thai": {
image:"images/pad-thai.jpg",
category:"Noodles",
cuisine:"Thai",
preparationTime:"15 Minutes",
cookingTime:"15 Minutes",
totalTime:"30 Minutes",
difficulty:"Medium",
servingSize:4,
calories:390,
protein:12,
carbs:54,
fat:12,
ingredients:[
{name:"Rice Noodles",quantity:"250g"},
{name:"Peanuts",quantity:"1/4 cup"},
{name:"Bean Sprouts",quantity:"1 cup"}
],
steps:[
"Soak noodles.",
"Prepare sauce.",
"Cook noodles.",
"Add toppings.",
"Serve."
]
},

"Thai Green Curry": {
image:"images/thai-green-curry.jpg",
category:"Curry",
cuisine:"Thai",
preparationTime:"15 Minutes",
cookingTime:"25 Minutes",
totalTime:"40 Minutes",
difficulty:"Medium",
servingSize:4,
calories:340,
protein:10,
carbs:18,
fat:22,
ingredients:[
{name:"Coconut Milk",quantity:"2 cups"},
{name:"Vegetables",quantity:"2 cups"},
{name:"Green Curry Paste",quantity:"2 tbsp"}
],
steps:[
"Heat curry paste.",
"Add coconut milk.",
"Add vegetables.",
"Cook until tender.",
"Serve."
]
},

"Croissant": {
image:"images/croissant.jpg",
category:"Bakery",
cuisine:"French",
preparationTime:"40 Minutes",
cookingTime:"25 Minutes",
totalTime:"65 Minutes",
difficulty:"Hard",
servingSize:4,
calories:270,
protein:5,
carbs:28,
fat:15,
ingredients:[
{name:"Flour",quantity:"2 cups"},
{name:"Butter",quantity:"200g"}
],
steps:[
"Prepare dough.",
"Layer butter.",
"Fold repeatedly.",
"Bake until golden."
]
},

"Waffles": {
image:"images/waffles.jpg",
category:"Breakfast",
cuisine:"Belgian",
preparationTime:"10 Minutes",
cookingTime:"10 Minutes",
totalTime:"20 Minutes",
difficulty:"Easy",
servingSize:4,
calories:290,
protein:6,
carbs:38,
fat:12,
ingredients:[
{name:"Flour",quantity:"2 cups"},
{name:"Milk",quantity:"1 cup"},
{name:"Eggs",quantity:"2"}
],
steps:[
"Prepare batter.",
"Pour into waffle maker.",
"Cook until golden.",
"Serve."
]
},

"Pancakes": {
image:"images/pancakes.jpg",
category:"Breakfast",
cuisine:"American",
preparationTime:"10 Minutes",
cookingTime:"15 Minutes",
totalTime:"25 Minutes",
difficulty:"Easy",
servingSize:4,
calories:240,
protein:6,
carbs:34,
fat:8,
ingredients:[
{name:"Flour",quantity:"2 cups"},
{name:"Milk",quantity:"1 cup"},
{name:"Eggs",quantity:"2"}
],
steps:[
"Prepare batter.",
"Pour onto pan.",
"Cook both sides.",
"Serve with syrup."
]
},
"Fruit Salad": {
image:"images/fruit-salad.jpg",
category:"Healthy Food",
cuisine:"International",
preparationTime:"15 Minutes",
cookingTime:"0 Minutes",
totalTime:"15 Minutes",
difficulty:"Easy",
servingSize:4,
calories:120,
protein:2,
carbs:28,
fat:1,
ingredients:[
{name:"Apple",quantity:"2"},
{name:"Banana",quantity:"2"},
{name:"Orange",quantity:"2"},
{name:"Grapes",quantity:"1 cup"}
],
steps:[
"Wash fruits.",
"Cut into pieces.",
"Mix together.",
"Serve fresh."
]
},

"Vegetable Salad": {
image:"images/vegetable-salad.jpg",
category:"Healthy Food",
cuisine:"International",
preparationTime:"10 Minutes",
cookingTime:"0 Minutes",
totalTime:"10 Minutes",
difficulty:"Easy",
servingSize:4,
calories:90,
protein:3,
carbs:14,
fat:2,
ingredients:[
{name:"Cucumber",quantity:"2"},
{name:"Tomato",quantity:"2"},
{name:"Carrot",quantity:"2"}
],
steps:[
"Wash vegetables.",
"Slice finely.",
"Mix together.",
"Serve."
]
},

"Greek Salad": {
image:"images/greek-salad.jpg",
category:"Healthy Food",
cuisine:"Greek",
preparationTime:"15 Minutes",
cookingTime:"0 Minutes",
totalTime:"15 Minutes",
difficulty:"Easy",
servingSize:4,
calories:180,
protein:6,
carbs:12,
fat:10,
ingredients:[
{name:"Cucumber",quantity:"2"},
{name:"Tomato",quantity:"2"},
{name:"Feta Cheese",quantity:"100g"}
],
steps:[
"Prepare vegetables.",
"Add cheese.",
"Mix gently.",
"Serve."
]
},

"Protein Shake": {
image:"images/protein-shake.jpg",
category:"Fitness",
cuisine:"International",
preparationTime:"5 Minutes",
cookingTime:"0 Minutes",
totalTime:"5 Minutes",
difficulty:"Easy",
servingSize:1,
calories:220,
protein:25,
carbs:12,
fat:5,
ingredients:[
{name:"Protein Powder",quantity:"1 scoop"},
{name:"Milk",quantity:"300ml"}
],
steps:[
"Add ingredients to shaker.",
"Shake thoroughly.",
"Serve immediately."
]
},

"Smoothie Bowl": {
image:"images/smoothie-bowl.jpg",
category:"Healthy Food",
cuisine:"International",
preparationTime:"10 Minutes",
cookingTime:"0 Minutes",
totalTime:"10 Minutes",
difficulty:"Easy",
servingSize:2,
calories:210,
protein:8,
carbs:32,
fat:6,
ingredients:[
{name:"Banana",quantity:"2"},
{name:"Berries",quantity:"1 cup"},
{name:"Yogurt",quantity:"1 cup"}
],
steps:[
"Blend fruits.",
"Pour into bowl.",
"Add toppings.",
"Serve."
]
},

"Oats Porridge": {
image:"images/oats-porridge.jpg",
category:"Breakfast",
cuisine:"International",
preparationTime:"5 Minutes",
cookingTime:"10 Minutes",
totalTime:"15 Minutes",
difficulty:"Easy",
servingSize:2,
calories:180,
protein:6,
carbs:28,
fat:4,
ingredients:[
{name:"Oats",quantity:"1 cup"},
{name:"Milk",quantity:"2 cups"}
],
steps:[
"Boil milk.",
"Add oats.",
"Cook until soft.",
"Serve."
]
},

"Sprouts Salad": {
image:"images/sprouts-salad.jpg",
category:"Healthy Food",
cuisine:"Indian",
preparationTime:"15 Minutes",
cookingTime:"0 Minutes",
totalTime:"15 Minutes",
difficulty:"Easy",
servingSize:4,
calories:130,
protein:10,
carbs:18,
fat:2,
ingredients:[
{name:"Sprouts",quantity:"2 cups"},
{name:"Onion",quantity:"1"},
{name:"Tomato",quantity:"1"}
],
steps:[
"Mix ingredients.",
"Add seasoning.",
"Serve fresh."
]
},

"Tomato Soup": {
image:"images/tomato-soup.jpg",
category:"Soup",
cuisine:"International",
preparationTime:"10 Minutes",
cookingTime:"20 Minutes",
totalTime:"30 Minutes",
difficulty:"Easy",
servingSize:4,
calories:110,
protein:3,
carbs:18,
fat:3,
ingredients:[
{name:"Tomatoes",quantity:"6"},
{name:"Butter",quantity:"1 tbsp"}
],
steps:[
"Cook tomatoes.",
"Blend smoothly.",
"Boil with seasoning.",
"Serve hot."
]
},

"Sweet Corn Soup": {
image:"images/sweet-corn-soup.jpg",
category:"Soup",
cuisine:"Chinese",
preparationTime:"10 Minutes",
cookingTime:"20 Minutes",
totalTime:"30 Minutes",
difficulty:"Easy",
servingSize:4,
calories:140,
protein:4,
carbs:24,
fat:3,
ingredients:[
{name:"Sweet Corn",quantity:"2 cups"},
{name:"Corn Flour",quantity:"1 tbsp"}
],
steps:[
"Boil corn.",
"Blend partially.",
"Add thickener.",
"Serve hot."
]
},

"Chicken Soup": {
image:"images/chicken-soup.jpg",
category:"Soup",
cuisine:"International",
preparationTime:"10 Minutes",
cookingTime:"30 Minutes",
totalTime:"40 Minutes",
difficulty:"Easy",
servingSize:4,
calories:180,
protein:18,
carbs:8,
fat:8,
ingredients:[
{name:"Chicken",quantity:"250g"},
{name:"Vegetables",quantity:"1 cup"}
],
steps:[
"Boil chicken.",
"Add vegetables.",
"Cook thoroughly.",
"Serve."
]
},

"Caesar Salad": {
image:"images/caesar-salad.jpg",
category:"Healthy Food",
cuisine:"Italian",
preparationTime:"15 Minutes",
cookingTime:"0 Minutes",
totalTime:"15 Minutes",
difficulty:"Easy",
servingSize:4,
calories:220,
protein:8,
carbs:10,
fat:16,
ingredients:[
{name:"Lettuce",quantity:"2 cups"},
{name:"Croutons",quantity:"1 cup"},
{name:"Cheese",quantity:"50g"}
],
steps:[
"Prepare lettuce.",
"Add toppings.",
"Mix dressing.",
"Serve."
]
},

"Boiled Eggs": {
image:"images/boiled-eggs.jpg",
category:"Fitness",
cuisine:"International",
preparationTime:"2 Minutes",
cookingTime:"10 Minutes",
totalTime:"12 Minutes",
difficulty:"Easy",
servingSize:2,
calories:140,
protein:12,
carbs:1,
fat:10,
ingredients:[
{name:"Eggs",quantity:"4"}
],
steps:[
"Boil eggs.",
"Peel shells.",
"Serve."
]
},

"Grilled Chicken Breast": {
image:"images/grilled-chicken.jpg",
category:"Fitness",
cuisine:"International",
preparationTime:"10 Minutes",
cookingTime:"20 Minutes",
totalTime:"30 Minutes",
difficulty:"Easy",
servingSize:2,
calories:260,
protein:38,
carbs:2,
fat:8,
ingredients:[
{name:"Chicken Breast",quantity:"300g"},
{name:"Seasoning",quantity:"2 tbsp"}
],
steps:[
"Season chicken.",
"Grill until cooked.",
"Serve hot."
]
},

"Avocado Toast": {
image:"images/avocado-toast.jpg",
category:"Breakfast",
cuisine:"International",
preparationTime:"10 Minutes",
cookingTime:"5 Minutes",
totalTime:"15 Minutes",
difficulty:"Easy",
servingSize:2,
calories:230,
protein:5,
carbs:20,
fat:14,
ingredients:[
{name:"Bread",quantity:"4 slices"},
{name:"Avocado",quantity:"2"}
],
steps:[
"Toast bread.",
"Mash avocado.",
"Spread on toast.",
"Serve."
]
},

"Quinoa Bowl": {
image:"images/quinoa-bowl.jpg",
category:"Healthy Food",
cuisine:"International",
preparationTime:"15 Minutes",
cookingTime:"20 Minutes",
totalTime:"35 Minutes",
difficulty:"Medium",
servingSize:4,
calories:260,
protein:10,
carbs:36,
fat:8,
ingredients:[
{name:"Quinoa",quantity:"2 cups"},
{name:"Vegetables",quantity:"2 cups"}
],
steps:[
"Cook quinoa.",
"Prepare vegetables.",
"Mix together.",
"Serve."
]
},
"Prawns Fry": {
image:"images/prawns-fry.jpg",
category:"Seafood",
cuisine:"Andhra",
preparationTime:"15 Minutes",
cookingTime:"20 Minutes",
totalTime:"35 Minutes",
difficulty:"Easy",
servingSize:4,
calories:280,
protein:30,
carbs:5,
fat:15,
ingredients:[
{name:"Prawns",quantity:"500g"},
{name:"Red Chili Powder",quantity:"2 tbsp"},
{name:"Garlic",quantity:"6 cloves"}
],
steps:[
"Clean prawns.",
"Marinate with spices.",
"Heat oil.",
"Fry until cooked.",
"Serve hot."
]
},

"Prawns Curry": {
image:"images/prawns-curry.jpg",
category:"Seafood",
cuisine:"Indian",
preparationTime:"20 Minutes",
cookingTime:"25 Minutes",
totalTime:"45 Minutes",
difficulty:"Medium",
servingSize:4,
calories:320,
protein:28,
carbs:10,
fat:18,
ingredients:[
{name:"Prawns",quantity:"500g"},
{name:"Onions",quantity:"2"},
{name:"Tomatoes",quantity:"2"}
],
steps:[
"Prepare masala.",
"Add prawns.",
"Cook until tender.",
"Serve hot."
]
},

"Fish Biryani": {
image:"images/fish-biryani.jpg",
category:"Rice",
cuisine:"Indian",
preparationTime:"25 Minutes",
cookingTime:"40 Minutes",
totalTime:"65 Minutes",
difficulty:"Medium",
servingSize:4,
calories:540,
protein:26,
carbs:62,
fat:18,
ingredients:[
{name:"Fish",quantity:"500g"},
{name:"Rice",quantity:"2 cups"},
{name:"Biryani Masala",quantity:"2 tbsp"}
],
steps:[
"Marinate fish.",
"Prepare masala.",
"Cook rice.",
"Layer and cook.",
"Serve."
]
},

"Crab Curry": {
image:"images/crab-curry.jpg",
category:"Seafood",
cuisine:"Indian",
preparationTime:"20 Minutes",
cookingTime:"35 Minutes",
totalTime:"55 Minutes",
difficulty:"Medium",
servingSize:4,
calories:340,
protein:30,
carbs:8,
fat:20,
ingredients:[
{name:"Crab",quantity:"600g"},
{name:"Onions",quantity:"2"},
{name:"Spices",quantity:"2 tbsp"}
],
steps:[
"Clean crab.",
"Prepare gravy.",
"Add crab.",
"Cook thoroughly.",
"Serve."
]
},

"Crab Fry": {
image:"images/crab-fry.jpg",
category:"Seafood",
cuisine:"Andhra",
preparationTime:"20 Minutes",
cookingTime:"25 Minutes",
totalTime:"45 Minutes",
difficulty:"Medium",
servingSize:4,
calories:350,
protein:32,
carbs:6,
fat:22,
ingredients:[
{name:"Crab",quantity:"600g"},
{name:"Chili Powder",quantity:"2 tbsp"}
],
steps:[
"Clean crab.",
"Marinate.",
"Cook with spices.",
"Serve."
]
},

"Lobster Grill": {
image:"images/lobster-grill.jpg",
category:"Seafood",
cuisine:"International",
preparationTime:"20 Minutes",
cookingTime:"25 Minutes",
totalTime:"45 Minutes",
difficulty:"Hard",
servingSize:2,
calories:420,
protein:40,
carbs:4,
fat:24,
ingredients:[
{name:"Lobster",quantity:"2"},
{name:"Butter",quantity:"3 tbsp"}
],
steps:[
"Prepare lobster.",
"Apply butter.",
"Grill until done.",
"Serve."
]
},

"Grilled Fish": {
image:"images/grilled-fish.jpg",
category:"Seafood",
cuisine:"International",
preparationTime:"15 Minutes",
cookingTime:"20 Minutes",
totalTime:"35 Minutes",
difficulty:"Easy",
servingSize:4,
calories:260,
protein:34,
carbs:2,
fat:12,
ingredients:[
{name:"Fish Fillets",quantity:"500g"},
{name:"Seasoning",quantity:"2 tbsp"}
],
steps:[
"Season fish.",
"Grill evenly.",
"Serve hot."
]
},

"Seafood Pasta": {
image:"images/seafood-pasta.jpg",
category:"Pasta",
cuisine:"Italian",
preparationTime:"20 Minutes",
cookingTime:"20 Minutes",
totalTime:"40 Minutes",
difficulty:"Medium",
servingSize:4,
calories:460,
protein:24,
carbs:50,
fat:18,
ingredients:[
{name:"Pasta",quantity:"250g"},
{name:"Seafood Mix",quantity:"300g"}
],
steps:[
"Cook pasta.",
"Cook seafood.",
"Mix with sauce.",
"Serve."
]
},

"Seafood Pizza": {
image:"images/seafood-pizza.jpg",
category:"Fast Food",
cuisine:"Italian",
preparationTime:"20 Minutes",
cookingTime:"15 Minutes",
totalTime:"35 Minutes",
difficulty:"Medium",
servingSize:4,
calories:420,
protein:20,
carbs:42,
fat:18,
ingredients:[
{name:"Pizza Dough",quantity:"1"},
{name:"Seafood Mix",quantity:"250g"}
],
steps:[
"Prepare pizza base.",
"Add toppings.",
"Bake.",
"Serve."
]
},

"Shrimp Fried Rice": {
image:"images/shrimp-fried-rice.jpg",
category:"Rice",
cuisine:"Chinese",
preparationTime:"15 Minutes",
cookingTime:"15 Minutes",
totalTime:"30 Minutes",
difficulty:"Easy",
servingSize:4,
calories:360,
protein:18,
carbs:48,
fat:10,
ingredients:[
{name:"Rice",quantity:"3 cups"},
{name:"Shrimp",quantity:"250g"}
],
steps:[
"Cook rice.",
"Cook shrimp.",
"Mix together.",
"Serve."
]
},

"Fish Tacos": {
image:"images/fish-tacos.jpg",
category:"Fast Food",
cuisine:"Mexican",
preparationTime:"15 Minutes",
cookingTime:"15 Minutes",
totalTime:"30 Minutes",
difficulty:"Easy",
servingSize:4,
calories:310,
protein:16,
carbs:32,
fat:12,
ingredients:[
{name:"Fish",quantity:"300g"},
{name:"Taco Shells",quantity:"8"}
],
steps:[
"Cook fish.",
"Fill tacos.",
"Add toppings.",
"Serve."
]
},

"Salmon Sushi": {
image:"images/salmon-sushi.jpg",
category:"Seafood",
cuisine:"Japanese",
preparationTime:"40 Minutes",
cookingTime:"20 Minutes",
totalTime:"60 Minutes",
difficulty:"Hard",
servingSize:4,
calories:280,
protein:14,
carbs:34,
fat:8,
ingredients:[
{name:"Salmon",quantity:"200g"},
{name:"Rice",quantity:"2 cups"}
],
steps:[
"Prepare rice.",
"Prepare salmon.",
"Roll sushi.",
"Serve."
]
},

"Seafood Soup": {
image:"images/seafood-soup.jpg",
category:"Soup",
cuisine:"International",
preparationTime:"15 Minutes",
cookingTime:"25 Minutes",
totalTime:"40 Minutes",
difficulty:"Medium",
servingSize:4,
calories:220,
protein:20,
carbs:10,
fat:10,
ingredients:[
{name:"Seafood Mix",quantity:"300g"},
{name:"Vegetables",quantity:"1 cup"}
],
steps:[
"Prepare broth.",
"Add seafood.",
"Cook thoroughly.",
"Serve."
]
},

"Tuna Salad": {
image:"images/tuna-salad.jpg",
category:"Healthy Food",
cuisine:"International",
preparationTime:"10 Minutes",
cookingTime:"0 Minutes",
totalTime:"10 Minutes",
difficulty:"Easy",
servingSize:2,
calories:190,
protein:22,
carbs:6,
fat:8,
ingredients:[
{name:"Tuna",quantity:"200g"},
{name:"Lettuce",quantity:"2 cups"}
],
steps:[
"Mix ingredients.",
"Add dressing.",
"Serve fresh."
]
},

"Butter Garlic Prawns": {
image:"images/butter-garlic-prawns.jpg",
category:"Seafood",
cuisine:"International",
preparationTime:"10 Minutes",
cookingTime:"15 Minutes",
totalTime:"25 Minutes",
difficulty:"Easy",
servingSize:4,
calories:290,
protein:28,
carbs:4,
fat:18,
ingredients:[
{name:"Prawns",quantity:"500g"},
{name:"Butter",quantity:"3 tbsp"},
{name:"Garlic",quantity:"8 cloves"}
],
steps:[
"Heat butter.",
"Add garlic.",
"Cook prawns.",
"Serve hot."
]
},
"Veg Puff": {
image:"images/veg-puff.jpg",
category:"Bakery",
cuisine:"Indian",
preparationTime:"20 Minutes",
cookingTime:"25 Minutes",
totalTime:"45 Minutes",
difficulty:"Medium",
servingSize:4,
calories:220,
protein:4,
carbs:26,
fat:10,
ingredients:[
{name:"Puff Pastry",quantity:"4 sheets"},
{name:"Potato Filling",quantity:"2 cups"}
],
steps:[
"Prepare filling.",
"Fill pastry sheets.",
"Bake until golden.",
"Serve hot."
]
},

"Egg Puff": {
image:"images/egg-puff.jpg",
category:"Bakery",
cuisine:"Indian",
preparationTime:"20 Minutes",
cookingTime:"25 Minutes",
totalTime:"45 Minutes",
difficulty:"Medium",
servingSize:4,
calories:260,
protein:8,
carbs:24,
fat:12,
ingredients:[
{name:"Puff Pastry",quantity:"4 sheets"},
{name:"Boiled Eggs",quantity:"4"}
],
steps:[
"Prepare eggs.",
"Wrap in pastry.",
"Bake.",
"Serve."
]
},

"Chicken Puff": {
image:"images/chicken-puff.jpg",
category:"Bakery",
cuisine:"Indian",
preparationTime:"25 Minutes",
cookingTime:"25 Minutes",
totalTime:"50 Minutes",
difficulty:"Medium",
servingSize:4,
calories:310,
protein:14,
carbs:24,
fat:16,
ingredients:[
{name:"Puff Pastry",quantity:"4 sheets"},
{name:"Chicken Filling",quantity:"2 cups"}
],
steps:[
"Cook chicken filling.",
"Fill pastry.",
"Bake.",
"Serve."
]
},

"Samosa": {
image:"images/samosa.jpg",
category:"Snack",
cuisine:"Indian",
preparationTime:"25 Minutes",
cookingTime:"20 Minutes",
totalTime:"45 Minutes",
difficulty:"Medium",
servingSize:4,
calories:280,
protein:5,
carbs:34,
fat:14,
ingredients:[
{name:"Flour",quantity:"2 cups"},
{name:"Potato Filling",quantity:"2 cups"}
],
steps:[
"Prepare dough.",
"Add filling.",
"Shape samosas.",
"Deep fry.",
"Serve."
]
},

"Kachori": {
image:"images/kachori.jpg",
category:"Snack",
cuisine:"Indian",
preparationTime:"25 Minutes",
cookingTime:"20 Minutes",
totalTime:"45 Minutes",
difficulty:"Medium",
servingSize:4,
calories:300,
protein:6,
carbs:36,
fat:15,
ingredients:[
{name:"Flour",quantity:"2 cups"},
{name:"Dal Filling",quantity:"1 cup"}
],
steps:[
"Prepare dough.",
"Add filling.",
"Shape kachori.",
"Fry until golden.",
"Serve."
]
},

"Panipuri": {
image:"images/panipuri.jpg",
category:"Street Food",
cuisine:"Indian",
preparationTime:"20 Minutes",
cookingTime:"10 Minutes",
totalTime:"30 Minutes",
difficulty:"Easy",
servingSize:4,
calories:180,
protein:4,
carbs:32,
fat:4,
ingredients:[
{name:"Puris",quantity:"20"},
{name:"Potato Filling",quantity:"2 cups"},
{name:"Spicy Water",quantity:"3 cups"}
],
steps:[
"Prepare filling.",
"Fill puris.",
"Add pani.",
"Serve immediately."
]
},

"Bhel Puri": {
image:"images/bhel-puri.jpg",
category:"Street Food",
cuisine:"Indian",
preparationTime:"15 Minutes",
cookingTime:"0 Minutes",
totalTime:"15 Minutes",
difficulty:"Easy",
servingSize:4,
calories:160,
protein:4,
carbs:30,
fat:3,
ingredients:[
{name:"Puffed Rice",quantity:"4 cups"},
{name:"Chutneys",quantity:"1/2 cup"}
],
steps:[
"Mix ingredients.",
"Add chutneys.",
"Serve immediately."
]
},

"Sev Puri": {
image:"images/sev-puri.jpg",
category:"Street Food",
cuisine:"Indian",
preparationTime:"15 Minutes",
cookingTime:"0 Minutes",
totalTime:"15 Minutes",
difficulty:"Easy",
servingSize:4,
calories:170,
protein:4,
carbs:28,
fat:5,
ingredients:[
{name:"Puris",quantity:"20"},
{name:"Sev",quantity:"1 cup"}
],
steps:[
"Arrange puris.",
"Add toppings.",
"Top with sev.",
"Serve."
]
},

"Pav Bhaji": {
image:"images/pav-bhaji.jpg",
category:"Street Food",
cuisine:"Indian",
preparationTime:"20 Minutes",
cookingTime:"25 Minutes",
totalTime:"45 Minutes",
difficulty:"Easy",
servingSize:4,
calories:340,
protein:8,
carbs:48,
fat:12,
ingredients:[
{name:"Pav",quantity:"8"},
{name:"Mixed Vegetables",quantity:"3 cups"}
],
steps:[
"Cook vegetables.",
"Mash thoroughly.",
"Add spices.",
"Toast pav.",
"Serve."
]
},

"Vada Pav": {
image:"images/vada-pav.jpg",
category:"Street Food",
cuisine:"Indian",
preparationTime:"20 Minutes",
cookingTime:"20 Minutes",
totalTime:"40 Minutes",
difficulty:"Easy",
servingSize:4,
calories:290,
protein:6,
carbs:38,
fat:12,
ingredients:[
{name:"Pav",quantity:"8"},
{name:"Potato Vada",quantity:"8"}
],
steps:[
"Prepare vada.",
"Fry until golden.",
"Place in pav.",
"Serve."
]
},

"Dhokla": {
image:"images/dhokla.jpg",
category:"Snack",
cuisine:"Gujarati",
preparationTime:"15 Minutes",
cookingTime:"20 Minutes",
totalTime:"35 Minutes",
difficulty:"Easy",
servingSize:4,
calories:160,
protein:6,
carbs:24,
fat:3,
ingredients:[
{name:"Besan",quantity:"2 cups"},
{name:"Curd",quantity:"1 cup"}
],
steps:[
"Prepare batter.",
"Steam mixture.",
"Cut pieces.",
"Serve."
]
},

"Fafda": {
image:"images/fafda.jpg",
category:"Snack",
cuisine:"Gujarati",
preparationTime:"15 Minutes",
cookingTime:"15 Minutes",
totalTime:"30 Minutes",
difficulty:"Medium",
servingSize:4,
calories:220,
protein:5,
carbs:24,
fat:10,
ingredients:[
{name:"Besan",quantity:"2 cups"},
{name:"Oil",quantity:"for frying"}
],
steps:[
"Prepare dough.",
"Shape strips.",
"Deep fry.",
"Serve."
]
},

"Jalebi": {
image:"images/jalebi.jpg",
category:"Dessert",
cuisine:"Indian",
preparationTime:"20 Minutes",
cookingTime:"20 Minutes",
totalTime:"40 Minutes",
difficulty:"Medium",
servingSize:6,
calories:280,
protein:3,
carbs:52,
fat:7,
ingredients:[
{name:"Flour",quantity:"2 cups"},
{name:"Sugar Syrup",quantity:"2 cups"}
],
steps:[
"Prepare batter.",
"Pipe into oil.",
"Fry.",
"Soak in syrup.",
"Serve."
]
},

"Rasgulla": {
image:"images/rasgulla.jpg",
category:"Dessert",
cuisine:"Indian",
preparationTime:"20 Minutes",
cookingTime:"25 Minutes",
totalTime:"45 Minutes",
difficulty:"Medium",
servingSize:6,
calories:170,
protein:5,
carbs:32,
fat:2,
ingredients:[
{name:"Paneer",quantity:"250g"},
{name:"Sugar",quantity:"2 cups"}
],
steps:[
"Prepare paneer balls.",
"Boil in syrup.",
"Cool.",
"Serve."
]
},

"Kheer": {
image:"images/kheer.jpg",
category:"Dessert",
cuisine:"Indian",
preparationTime:"10 Minutes",
cookingTime:"35 Minutes",
totalTime:"45 Minutes",
difficulty:"Easy",
servingSize:6,
calories:220,
protein:6,
carbs:34,
fat:7,
ingredients:[
{name:"Rice",quantity:"1 cup"},
{name:"Milk",quantity:"1 litre"},
{name:"Sugar",quantity:"1/2 cup"}
],
steps:[
"Boil milk.",
"Add rice.",
"Cook until thick.",
"Add sugar.",
"Serve."
]
},
"Strawberry Ice Cream": {
image:"images/strawberry-ice-cream.jpg",
category:"Dessert",
cuisine:"International",
preparationTime:"15 Minutes",
cookingTime:"0 Minutes",
totalTime:"15 Minutes",
difficulty:"Easy",
servingSize:4,
calories:190,
protein:3,
carbs:24,
fat:8,
ingredients:[
{name:"Strawberries",quantity:"2 cups"},
{name:"Milk",quantity:"500ml"},
{name:"Cream",quantity:"200ml"}
],
steps:[
"Blend strawberries.",
"Mix with milk and cream.",
"Freeze mixture.",
"Serve chilled."
]
},

"Butterscotch Ice Cream": {
image:"images/butterscotch-ice-cream.jpg",
category:"Dessert",
cuisine:"International",
preparationTime:"15 Minutes",
cookingTime:"0 Minutes",
totalTime:"15 Minutes",
difficulty:"Easy",
servingSize:4,
calories:220,
protein:3,
carbs:28,
fat:10,
ingredients:[
{name:"Milk",quantity:"500ml"},
{name:"Cream",quantity:"200ml"},
{name:"Butterscotch Essence",quantity:"2 tsp"}
],
steps:[
"Mix ingredients.",
"Freeze.",
"Serve chilled."
]
},

"Black Forest Cake": {
image:"images/black-forest-cake.jpg",
category:"Dessert",
cuisine:"German",
preparationTime:"30 Minutes",
cookingTime:"35 Minutes",
totalTime:"65 Minutes",
difficulty:"Medium",
servingSize:8,
calories:420,
protein:5,
carbs:56,
fat:18,
ingredients:[
{name:"Flour",quantity:"2 cups"},
{name:"Chocolate",quantity:"200g"},
{name:"Cream",quantity:"2 cups"}
],
steps:[
"Prepare batter.",
"Bake cake.",
"Add cream layers.",
"Decorate and serve."
]
},

"Cheesecake": {
image:"images/cheesecake.jpg",
category:"Dessert",
cuisine:"American",
preparationTime:"25 Minutes",
cookingTime:"45 Minutes",
totalTime:"70 Minutes",
difficulty:"Medium",
servingSize:8,
calories:450,
protein:8,
carbs:40,
fat:28,
ingredients:[
{name:"Cream Cheese",quantity:"400g"},
{name:"Biscuits",quantity:"200g"},
{name:"Butter",quantity:"100g"}
],
steps:[
"Prepare crust.",
"Prepare filling.",
"Bake.",
"Cool completely.",
"Serve."
]
},

"Tiramisu": {
image:"images/tiramisu.jpg",
category:"Dessert",
cuisine:"Italian",
preparationTime:"30 Minutes",
cookingTime:"0 Minutes",
totalTime:"30 Minutes",
difficulty:"Medium",
servingSize:6,
calories:390,
protein:7,
carbs:34,
fat:22,
ingredients:[
{name:"Mascarpone",quantity:"250g"},
{name:"Coffee",quantity:"1 cup"},
{name:"Ladyfingers",quantity:"20"}
],
steps:[
"Prepare coffee mixture.",
"Layer biscuits.",
"Add cream mixture.",
"Chill and serve."
]
},

"Macarons": {
image:"images/macarons.jpg",
category:"Dessert",
cuisine:"French",
preparationTime:"25 Minutes",
cookingTime:"20 Minutes",
totalTime:"45 Minutes",
difficulty:"Hard",
servingSize:12,
calories:120,
protein:2,
carbs:18,
fat:4,
ingredients:[
{name:"Almond Flour",quantity:"1 cup"},
{name:"Sugar",quantity:"1 cup"},
{name:"Egg Whites",quantity:"3"}
],
steps:[
"Prepare batter.",
"Pipe circles.",
"Bake.",
"Add filling.",
"Serve."
]
},

"Churros": {
image:"images/churros.jpg",
category:"Dessert",
cuisine:"Spanish",
preparationTime:"15 Minutes",
cookingTime:"15 Minutes",
totalTime:"30 Minutes",
difficulty:"Easy",
servingSize:4,
calories:260,
protein:4,
carbs:38,
fat:10,
ingredients:[
{name:"Flour",quantity:"1 cup"},
{name:"Sugar",quantity:"1/2 cup"},
{name:"Cinnamon",quantity:"1 tsp"}
],
steps:[
"Prepare dough.",
"Pipe strips.",
"Deep fry.",
"Coat with sugar.",
"Serve."
]
},

"Apple Pie": {
image:"images/apple-pie.jpg",
category:"Dessert",
cuisine:"American",
preparationTime:"25 Minutes",
cookingTime:"40 Minutes",
totalTime:"65 Minutes",
difficulty:"Medium",
servingSize:8,
calories:320,
protein:4,
carbs:48,
fat:12,
ingredients:[
{name:"Apples",quantity:"4"},
{name:"Pie Crust",quantity:"1"},
{name:"Sugar",quantity:"1/2 cup"}
],
steps:[
"Prepare filling.",
"Fill crust.",
"Bake.",
"Cool and serve."
]
},

"Banana Bread": {
image:"images/banana-bread.jpg",
category:"Bakery",
cuisine:"American",
preparationTime:"15 Minutes",
cookingTime:"50 Minutes",
totalTime:"65 Minutes",
difficulty:"Easy",
servingSize:8,
calories:260,
protein:4,
carbs:36,
fat:10,
ingredients:[
{name:"Bananas",quantity:"3"},
{name:"Flour",quantity:"2 cups"},
{name:"Sugar",quantity:"1 cup"}
],
steps:[
"Mash bananas.",
"Prepare batter.",
"Bake.",
"Cool and serve."
]
},

"Milk Tea": {
image:"images/milk-tea.jpg",
category:"Beverage",
cuisine:"International",
preparationTime:"5 Minutes",
cookingTime:"10 Minutes",
totalTime:"15 Minutes",
difficulty:"Easy",
servingSize:2,
calories:90,
protein:3,
carbs:12,
fat:3,
ingredients:[
{name:"Tea Powder",quantity:"2 tsp"},
{name:"Milk",quantity:"500ml"}
],
steps:[
"Boil water.",
"Add tea powder.",
"Add milk.",
"Serve hot."
]
},

"Green Tea": {
image:"images/green-tea.jpg",
category:"Beverage",
cuisine:"International",
preparationTime:"2 Minutes",
cookingTime:"5 Minutes",
totalTime:"7 Minutes",
difficulty:"Easy",
servingSize:2,
calories:5,
protein:0,
carbs:1,
fat:0,
ingredients:[
{name:"Green Tea Bag",quantity:"2"},
{name:"Water",quantity:"500ml"}
],
steps:[
"Boil water.",
"Steep tea bag.",
"Serve."
]
},

"Cappuccino": {
image:"images/cappuccino.jpg",
category:"Beverage",
cuisine:"Italian",
preparationTime:"5 Minutes",
cookingTime:"5 Minutes",
totalTime:"10 Minutes",
difficulty:"Easy",
servingSize:2,
calories:80,
protein:4,
carbs:8,
fat:3,
ingredients:[
{name:"Coffee",quantity:"2 tsp"},
{name:"Milk",quantity:"300ml"}
],
steps:[
"Prepare coffee.",
"Froth milk.",
"Combine and serve."
]
},

"Latte": {
image:"images/latte.jpg",
category:"Beverage",
cuisine:"Italian",
preparationTime:"5 Minutes",
cookingTime:"5 Minutes",
totalTime:"10 Minutes",
difficulty:"Easy",
servingSize:2,
calories:110,
protein:5,
carbs:10,
fat:4,
ingredients:[
{name:"Espresso",quantity:"2 shots"},
{name:"Milk",quantity:"300ml"}
],
steps:[
"Prepare espresso.",
"Steam milk.",
"Mix together.",
"Serve."
]
},

"Mojito": {
image:"images/mojito.jpg",
category:"Mocktail",
cuisine:"Cuban",
preparationTime:"5 Minutes",
cookingTime:"0 Minutes",
totalTime:"5 Minutes",
difficulty:"Easy",
servingSize:2,
calories:60,
protein:0,
carbs:14,
fat:0,
ingredients:[
{name:"Mint Leaves",quantity:"15"},
{name:"Lemon",quantity:"2"},
{name:"Soda",quantity:"500ml"}
],
steps:[
"Crush mint.",
"Add lemon juice.",
"Pour soda.",
"Serve chilled."
]
},

"Blue Lagoon": {
image:"images/blue-lagoon.jpg",
category:"Mocktail",
cuisine:"International",
preparationTime:"5 Minutes",
cookingTime:"0 Minutes",
totalTime:"5 Minutes",
difficulty:"Easy",
servingSize:2,
calories:80,
protein:0,
carbs:18,
fat:0,
ingredients:[
{name:"Blue Syrup",quantity:"3 tbsp"},
{name:"Lemon Juice",quantity:"2 tbsp"},
{name:"Soda",quantity:"500ml"}
],
steps:[
"Mix ingredients.",
"Add ice.",
"Serve chilled."
]
},
};