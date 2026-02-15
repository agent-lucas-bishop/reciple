export interface Dish {
  name: string;
  ingredients: string[]; // ordered generic → specific
  cuisine: string;
  region: string;
  funFact: string;
  recipeUrl: string;
}

const dishes: Dish[] = [
  {
    name: "Pad Thai",
    ingredients: ["oil", "sugar", "egg", "bean sprouts", "rice noodles", "tamarind paste", "fish sauce", "dried shrimp", "preserved radish"],
    cuisine: "Thai",
    region: "Asia",
    funFact: "Pad Thai was promoted by the Thai government in the 1930s as part of a nation-building campaign.",
    recipeUrl: "https://www.allrecipes.com/recipe/42518/thai-peanut-chicken/"
  },
  {
    name: "Beef Bourguignon",
    ingredients: ["salt", "butter", "onion", "carrot", "garlic", "beef chuck", "red wine", "pearl onions", "bouquet garni"],
    cuisine: "French",
    region: "Europe",
    funFact: "Julia Child's version in 'Mastering the Art of French Cooking' popularized this dish in America.",
    recipeUrl: "https://www.allrecipes.com/recipe/218009/classic-beef-bourguignon/"
  },
  {
    name: "Sushi",
    ingredients: ["water", "salt", "sugar", "seaweed", "rice", "rice vinegar", "fresh fish", "wasabi", "pickled ginger"],
    cuisine: "Japanese",
    region: "Asia",
    funFact: "Original sushi was fermented fish preserved in rice — the rice was discarded, not eaten!",
    recipeUrl: "https://www.allrecipes.com/recipe/99211/homemade-sushi/"
  },
  {
    name: "Tacos al Pastor",
    ingredients: ["oil", "onion", "salt", "cilantro", "pork shoulder", "corn tortillas", "pineapple", "achiote paste", "guajillo chiles"],
    cuisine: "Mexican",
    region: "Latin America",
    funFact: "Al Pastor was inspired by Lebanese immigrants who brought shawarma to Mexico in the early 1900s.",
    recipeUrl: "https://www.allrecipes.com/recipe/233342/tacos-al-pastor/"
  },
  {
    name: "Chicken Tikka Masala",
    ingredients: ["oil", "salt", "onion", "garlic", "tomatoes", "cream", "chicken", "garam masala", "tandoori spice blend"],
    cuisine: "Indian",
    region: "Asia",
    funFact: "Often claimed as Britain's national dish — its true origin is debated between India and the UK.",
    recipeUrl: "https://www.allrecipes.com/recipe/228293/curry-stand-chicken-tikka-masala-sauce/"
  },
  {
    name: "Ratatouille",
    ingredients: ["olive oil", "salt", "garlic", "onion", "tomatoes", "zucchini", "eggplant", "bell pepper", "herbes de Provence"],
    cuisine: "French",
    region: "Europe",
    funFact: "The name comes from 'touiller' meaning to stir — it was originally a humble peasant stew from Nice.",
    recipeUrl: "https://www.allrecipes.com/recipe/222006/disneys-ratatouille/"
  },
  {
    name: "Pho",
    ingredients: ["water", "salt", "onion", "rice noodles", "beef", "bean sprouts", "star anise", "cinnamon stick", "fish sauce"],
    cuisine: "Vietnamese",
    region: "Asia",
    funFact: "Pho originated in northern Vietnam in the early 20th century and may have French colonial influences.",
    recipeUrl: "https://www.allrecipes.com/recipe/228443/authentic-pho/"
  },
  {
    name: "Paella",
    ingredients: ["olive oil", "salt", "garlic", "onion", "tomatoes", "rice", "saffron", "chicken", "shellfish"],
    cuisine: "Spanish",
    region: "Europe",
    funFact: "Traditional Valencian paella contains rabbit and snails — seafood paella is actually a later variation.",
    recipeUrl: "https://www.allrecipes.com/recipe/84137/easy-paella/"
  },
  {
    name: "Peking Duck",
    ingredients: ["water", "salt", "sugar", "scallions", "cucumber", "duck", "hoisin sauce", "thin pancakes", "maltose glaze"],
    cuisine: "Chinese",
    region: "Asia",
    funFact: "Peking Duck has been served since the Imperial era and was a favorite of Chinese emperors.",
    recipeUrl: "https://www.allrecipes.com/recipe/241927/traditional-peking-duck/"
  },
  {
    name: "Fish and Chips",
    ingredients: ["salt", "oil", "flour", "potato", "white fish", "beer", "malt vinegar", "mushy peas", "tartar sauce"],
    cuisine: "British",
    region: "Europe",
    funFact: "During WWII, fish and chips was one of the few foods not rationed in Britain.",
    recipeUrl: "https://www.allrecipes.com/recipe/20107/fish-and-chips/"
  },
  {
    name: "Ceviche",
    ingredients: ["salt", "onion", "cilantro", "white fish", "lime juice", "jalapeño", "sweet potato", "corn", "leche de tigre"],
    cuisine: "Peruvian",
    region: "Latin America",
    funFact: "The acid in lime juice 'cooks' the fish by denaturing the proteins — no heat required!",
    recipeUrl: "https://www.allrecipes.com/recipe/82381/peruvian-ceviche/"
  },
  {
    name: "Bibimbap",
    ingredients: ["rice", "oil", "egg", "carrot", "spinach", "beef", "zucchini", "gochujang", "stone pot"],
    cuisine: "Korean",
    region: "Asia",
    funFact: "Bibimbap literally means 'mixed rice' and was traditionally made with New Year's Eve leftovers.",
    recipeUrl: "https://www.allrecipes.com/recipe/257935/bibimbap/"
  },
  {
    name: "Falafel",
    ingredients: ["salt", "oil", "garlic", "onion", "cumin", "cilantro", "chickpeas", "tahini", "pita bread"],
    cuisine: "Middle Eastern",
    region: "Middle East",
    funFact: "Falafel's origin is disputed — Egypt, Palestine, and Israel all claim it as their own.",
    recipeUrl: "https://www.allrecipes.com/recipe/25164/falafel/"
  },
  {
    name: "Goulash",
    ingredients: ["salt", "oil", "onion", "garlic", "tomatoes", "potato", "beef", "paprika", "caraway seeds"],
    cuisine: "Hungarian",
    region: "Europe",
    funFact: "Originally a cattlemen's stew cooked in iron kettles over an open fire on the Hungarian plains.",
    recipeUrl: "https://www.allrecipes.com/recipe/219969/traditional-hungarian-goulash/"
  },
  {
    name: "Jollof Rice",
    ingredients: ["oil", "salt", "onion", "garlic", "tomatoes", "rice", "chicken", "scotch bonnet pepper", "bay leaf"],
    cuisine: "West African",
    region: "Africa",
    funFact: "There's a fierce rivalry between Nigeria and Ghana over who makes the best jollof rice!",
    recipeUrl: "https://www.allrecipes.com/recipe/277498/jollof-rice/"
  },
  {
    name: "Moussaka",
    ingredients: ["olive oil", "salt", "onion", "garlic", "tomatoes", "ground lamb", "eggplant", "béchamel sauce", "cinnamon"],
    cuisine: "Greek",
    region: "Europe",
    funFact: "The modern layered version was codified by Greek chef Nikolaos Tselementes in the 1920s.",
    recipeUrl: "https://www.allrecipes.com/recipe/18349/moussaka/"
  },
  {
    name: "Empanadas",
    ingredients: ["salt", "flour", "butter", "egg", "onion", "beef", "cumin", "olives", "paprika"],
    cuisine: "Argentine",
    region: "Latin America",
    funFact: "Empanadas spread across Latin America from Spain — each country has its own signature filling.",
    recipeUrl: "https://www.allrecipes.com/recipe/72238/beef-empanadas/"
  },
  {
    name: "Tom Yum Soup",
    ingredients: ["water", "salt", "shrimp", "mushrooms", "lime juice", "chili paste", "lemongrass", "galangal", "kaffir lime leaves"],
    cuisine: "Thai",
    region: "Asia",
    funFact: "Tom Yum was submitted for UNESCO Intangible Cultural Heritage status by Thailand.",
    recipeUrl: "https://www.allrecipes.com/recipe/228866/thai-tom-yum-soup/"
  },
  {
    name: "Risotto",
    ingredients: ["salt", "butter", "onion", "white wine", "chicken broth", "parmesan", "arborio rice", "saffron", "bone marrow"],
    cuisine: "Italian",
    region: "Europe",
    funFact: "Risotto alla Milanese gets its golden color from saffron — the world's most expensive spice by weight.",
    recipeUrl: "https://www.allrecipes.com/recipe/85389/gourmet-mushroom-risotto/"
  },
  {
    name: "Shakshuka",
    ingredients: ["olive oil", "salt", "garlic", "onion", "tomatoes", "egg", "cumin", "bell pepper", "harissa"],
    cuisine: "North African",
    region: "Africa",
    funFact: "Shakshuka means 'all mixed up' in Arabic — it's now a beloved breakfast across the Middle East.",
    recipeUrl: "https://www.allrecipes.com/recipe/245362/shakshuka/"
  },
  {
    name: "Butter Chicken",
    ingredients: ["salt", "butter", "garlic", "onion", "tomatoes", "cream", "chicken", "garam masala", "kasuri methi"],
    cuisine: "Indian",
    region: "Asia",
    funFact: "Invented in 1950s Delhi when leftover tandoori chicken was simmered in a buttery tomato gravy.",
    recipeUrl: "https://www.allrecipes.com/recipe/246717/indian-butter-chicken/"
  },
  {
    name: "Pierogi",
    ingredients: ["salt", "flour", "egg", "butter", "potato", "onion", "cheese", "sour cream", "dill"],
    cuisine: "Polish",
    region: "Europe",
    funFact: "In Poland, pierogi are served at Christmas Eve dinner and are considered good luck food.",
    recipeUrl: "https://www.allrecipes.com/recipe/65079/polish-pierogi/"
  },
  {
    name: "Jambalaya",
    ingredients: ["oil", "salt", "onion", "garlic", "celery", "rice", "chicken", "andouille sausage", "Cajun seasoning"],
    cuisine: "Creole",
    region: "North America",
    funFact: "Jambalaya is Louisiana's answer to paella — created by Spanish settlers who couldn't get saffron.",
    recipeUrl: "https://www.allrecipes.com/recipe/11945/jambalaya/"
  },
  {
    name: "Banh Mi",
    ingredients: ["salt", "butter", "carrot", "cucumber", "cilantro", "pork", "jalapeño", "pâté", "baguette"],
    cuisine: "Vietnamese",
    region: "Asia",
    funFact: "Banh mi is a perfect fusion dish — French baguette meets Vietnamese pickled vegetables and herbs.",
    recipeUrl: "https://www.allrecipes.com/recipe/187342/banh-mi/"
  },
  {
    name: "Tiramisu",
    ingredients: ["sugar", "egg", "coffee", "cocoa powder", "mascarpone", "ladyfingers", "Marsala wine", "espresso", "savoiardi"],
    cuisine: "Italian",
    region: "Europe",
    funFact: "Tiramisu means 'pick me up' in Italian — named for the caffeine and sugar energy boost!",
    recipeUrl: "https://www.allrecipes.com/recipe/21412/tiramisu-ii/"
  },
  {
    name: "Rendang",
    ingredients: ["oil", "salt", "garlic", "onion", "coconut milk", "beef", "lemongrass", "galangal", "kerisik"],
    cuisine: "Indonesian",
    region: "Asia",
    funFact: "Rendang was voted the world's most delicious food by CNN's reader poll in 2011 and 2017.",
    recipeUrl: "https://www.allrecipes.com/recipe/220237/rendang-daging/"
  },
  {
    name: "Croissant",
    ingredients: ["salt", "sugar", "flour", "milk", "butter", "egg", "yeast", "laminated dough", "European-style butter"],
    cuisine: "French",
    region: "Europe",
    funFact: "Despite being France's icon, the croissant originated from the Austrian kipferl pastry.",
    recipeUrl: "https://www.allrecipes.com/recipe/233651/traditional-croissants/"
  },
  {
    name: "Dim Sum",
    ingredients: ["salt", "oil", "flour", "pork", "shrimp", "soy sauce", "ginger", "rice flour wrapper", "bamboo steamer"],
    cuisine: "Chinese",
    region: "Asia",
    funFact: "Dim sum means 'touch the heart' — it started as snacks for Silk Road travelers at teahouses.",
    recipeUrl: "https://www.allrecipes.com/recipe/61594/dim-sum-pork-buns/"
  },
  {
    name: "Poutine",
    ingredients: ["salt", "oil", "potato", "butter", "flour", "cheese curds", "beef stock", "gravy", "fresh cheese curds"],
    cuisine: "Canadian",
    region: "North America",
    funFact: "Poutine was invented in 1950s Quebec — 'poutine' is Québécois slang for 'a mess.'",
    recipeUrl: "https://www.allrecipes.com/recipe/87404/real-poutine/"
  },
  {
    name: "Tagine",
    ingredients: ["olive oil", "salt", "onion", "garlic", "chicken", "lemon", "olives", "preserved lemon", "ras el hanout"],
    cuisine: "Moroccan",
    region: "Africa",
    funFact: "Named after the cone-shaped clay pot it's cooked in, which recirculates steam for tender meat.",
    recipeUrl: "https://www.allrecipes.com/recipe/229293/moroccan-chicken-tagine/"
  },
  {
    name: "Arepas",
    ingredients: ["salt", "water", "oil", "butter", "cheese", "corn flour", "black beans", "avocado", "masarepa"],
    cuisine: "Venezuelan",
    region: "Latin America",
    funFact: "Arepas date back to pre-Columbian indigenous peoples and are eaten daily in Venezuela and Colombia.",
    recipeUrl: "https://www.allrecipes.com/recipe/38455/colombian-arepas/"
  },
  {
    name: "Tonkotsu Ramen",
    ingredients: ["water", "salt", "egg", "pork", "scallions", "nori", "ramen noodles", "pork bone broth", "chashu"],
    cuisine: "Japanese",
    region: "Asia",
    funFact: "Tonkotsu broth is simmered for 12-18 hours until the pork bones dissolve into a creamy white soup.",
    recipeUrl: "https://www.allrecipes.com/recipe/228878/tonkotsu-ramen/"
  },
  {
    name: "Bangers and Mash",
    ingredients: ["salt", "butter", "onion", "potato", "milk", "pork sausages", "gravy", "mustard", "caramelized onions"],
    cuisine: "British",
    region: "Europe",
    funFact: "Called 'bangers' because WWII-era sausages had so much water they'd explode when fried!",
    recipeUrl: "https://www.allrecipes.com/recipe/72045/bangers-and-mash/"
  },
  {
    name: "Pupusas",
    ingredients: ["salt", "water", "oil", "cheese", "pork", "cabbage", "corn masa", "curtido", "loroco"],
    cuisine: "Salvadoran",
    region: "Latin America",
    funFact: "Pupusas are El Salvador's national dish — they even have a national day on November 13th!",
    recipeUrl: "https://www.allrecipes.com/recipe/213081/salvadoran-pupusas/"
  },
  {
    name: "Carbonara",
    ingredients: ["salt", "black pepper", "olive oil", "egg", "pasta", "parmesan", "guanciale", "pecorino romano", "spaghetti"],
    cuisine: "Italian",
    region: "Europe",
    funFact: "Authentic carbonara uses no cream — the silky sauce comes from egg yolks and pasta water emulsion.",
    recipeUrl: "https://www.allrecipes.com/recipe/11973/spaghetti-carbonara-ii/"
  },
  {
    name: "Dumplings",
    ingredients: ["salt", "flour", "water", "oil", "pork", "ginger", "scallions", "soy sauce", "dumpling wrapper"],
    cuisine: "Chinese",
    region: "Asia",
    funFact: "Chinese dumplings are shaped like ancient gold ingots and symbolize wealth at Lunar New Year.",
    recipeUrl: "https://www.allrecipes.com/recipe/228941/chinese-dumplings/"
  },
  {
    name: "Crème Brûlée",
    ingredients: ["sugar", "salt", "egg", "milk", "vanilla", "cream", "egg yolk", "vanilla bean", "caramelized sugar crust"],
    cuisine: "French",
    region: "Europe",
    funFact: "France, England, and Spain all claim to have invented crème brûlée — the debate continues!",
    recipeUrl: "https://www.allrecipes.com/recipe/13898/creme-brulee/"
  },
  {
    name: "Samosa",
    ingredients: ["salt", "flour", "oil", "potato", "onion", "peas", "cumin", "garam masala", "amchur powder"],
    cuisine: "Indian",
    region: "Asia",
    funFact: "Samosas traveled from Central Asia to India around the 13th century via trade routes.",
    recipeUrl: "https://www.allrecipes.com/recipe/36802/samosa/"
  },
  {
    name: "Coq au Vin",
    ingredients: ["salt", "butter", "onion", "garlic", "mushrooms", "chicken", "red wine", "bacon lardons", "bouquet garni"],
    cuisine: "French",
    region: "Europe",
    funFact: "Legend says Julius Caesar was served an early version of this dish by a Gallic chief.",
    recipeUrl: "https://www.allrecipes.com/recipe/222661/coq-au-vin/"
  },
  {
    name: "Cacio e Pepe",
    ingredients: ["water", "salt", "olive oil", "black pepper", "pasta", "pecorino romano", "tonnarelli", "pasta water", "freshly cracked pepper"],
    cuisine: "Italian",
    region: "Europe",
    funFact: "Roman shepherds carried dried pasta, pecorino, and pepper — the original trail food!",
    recipeUrl: "https://www.allrecipes.com/recipe/262891/cacio-e-pepe/"
  },
  {
    name: "Gyoza",
    ingredients: ["salt", "oil", "flour", "pork", "cabbage", "garlic", "ginger", "sesame oil", "gyoza wrapper"],
    cuisine: "Japanese",
    region: "Asia",
    funFact: "Japanese gyoza evolved from Chinese jiaozi — soldiers brought the recipe back after WWII.",
    recipeUrl: "https://www.allrecipes.com/recipe/20979/gyoza/"
  },
  {
    name: "Borscht",
    ingredients: ["water", "salt", "onion", "potato", "carrot", "cabbage", "beets", "sour cream", "dill"],
    cuisine: "Ukrainian",
    region: "Europe",
    funFact: "UNESCO added Ukrainian borscht to its list of endangered cultural heritage in 2022.",
    recipeUrl: "https://www.allrecipes.com/recipe/84450/borscht-i/"
  },
  {
    name: "Enchiladas",
    ingredients: ["oil", "salt", "onion", "garlic", "chicken", "cheese", "corn tortillas", "chili sauce", "queso fresco"],
    cuisine: "Mexican",
    region: "Latin America",
    funFact: "Enchiladas date back to Mayan times when tortillas were rolled around small fish.",
    recipeUrl: "https://www.allrecipes.com/recipe/57169/easy-chicken-enchiladas/"
  },
  {
    name: "Naan",
    ingredients: ["salt", "sugar", "flour", "water", "oil", "yogurt", "yeast", "butter", "tandoor"],
    cuisine: "Indian",
    region: "Asia",
    funFact: "Traditional naan is slapped onto the inside walls of a cylindrical tandoor clay oven.",
    recipeUrl: "https://www.allrecipes.com/recipe/14565/naan/"
  },
  {
    name: "Beef Wellington",
    ingredients: ["salt", "butter", "egg", "mushrooms", "beef tenderloin", "mustard", "pâté", "puff pastry", "duxelles"],
    cuisine: "British",
    region: "Europe",
    funFact: "Named after the Duke of Wellington, though the connection is historically uncertain.",
    recipeUrl: "https://www.allrecipes.com/recipe/17487/beef-wellington/"
  },
  {
    name: "Baklava",
    ingredients: ["salt", "sugar", "butter", "honey", "walnuts", "pistachios", "cinnamon", "phyllo dough", "rose water"],
    cuisine: "Turkish",
    region: "Middle East",
    funFact: "The Ottoman Empire's palace kitchens had a dedicated baklava chef — the baklava master!",
    recipeUrl: "https://www.allrecipes.com/recipe/9454/baklava/"
  },
  {
    name: "Chimichurri Steak",
    ingredients: ["salt", "oil", "garlic", "steak", "oregano", "parsley", "red pepper flakes", "red wine vinegar", "chimichurri"],
    cuisine: "Argentine",
    region: "Latin America",
    funFact: "Legend says chimichurri was named after an Irishman named Jimmy McCurry who lived in Argentina.",
    recipeUrl: "https://www.allrecipes.com/recipe/256927/chimichurri-sauce/"
  },
  {
    name: "Laksa",
    ingredients: ["salt", "oil", "shrimp", "noodles", "coconut milk", "bean sprouts", "lemongrass", "laksa paste", "daun kesum"],
    cuisine: "Malaysian",
    region: "Asia",
    funFact: "There are two main types: curry laksa (coconut) and assam laksa (tamarind) — fierce rivals!",
    recipeUrl: "https://www.allrecipes.com/recipe/266771/laksa/"
  },
  {
    name: "Churros",
    ingredients: ["salt", "sugar", "flour", "water", "oil", "butter", "cinnamon", "chocolate sauce", "star-shaped nozzle"],
    cuisine: "Spanish",
    region: "Europe",
    funFact: "Spanish shepherds invented churros — the shape was easy to fry over campfires in the mountains.",
    recipeUrl: "https://www.allrecipes.com/recipe/24700/churros/"
  },
  {
    name: "Hummus",
    ingredients: ["salt", "garlic", "olive oil", "lemon juice", "chickpeas", "tahini", "cumin", "paprika", "sumac"],
    cuisine: "Middle Eastern",
    region: "Middle East",
    funFact: "The oldest hummus recipe dates back to 13th century Cairo — it's been a staple for centuries.",
    recipeUrl: "https://www.allrecipes.com/recipe/237423/hummus/"
  },
  {
    name: "Mole Poblano",
    ingredients: ["oil", "salt", "garlic", "onion", "tomatoes", "chicken", "chocolate", "chili peppers", "mole paste"],
    cuisine: "Mexican",
    region: "Latin America",
    funFact: "Mole can contain over 20 ingredients — nuns in Puebla are said to have created it in the 1600s.",
    recipeUrl: "https://www.allrecipes.com/recipe/223261/chicken-mole/"
  },
  {
    name: "Pavlova",
    ingredients: ["salt", "sugar", "egg white", "vanilla", "cream", "strawberries", "cornstarch", "vinegar", "passionfruit"],
    cuisine: "Australian",
    region: "Oceania",
    funFact: "Both Australia and New Zealand claim to have invented pavlova — named after ballerina Anna Pavlova.",
    recipeUrl: "https://www.allrecipes.com/recipe/12126/pavlova/"
  },
  {
    name: "Bulgogi",
    ingredients: ["oil", "sugar", "garlic", "onion", "beef", "soy sauce", "sesame oil", "pear", "gochugaru"],
    cuisine: "Korean",
    region: "Asia",
    funFact: "Bulgogi means 'fire meat' — it evolved from a Goguryeo kingdom dish called maekjeok (37 BC).",
    recipeUrl: "https://www.allrecipes.com/recipe/100606/korean-bulgogi/"
  },
  {
    name: "Gazpacho",
    ingredients: ["salt", "olive oil", "garlic", "tomatoes", "cucumber", "bell pepper", "bread", "sherry vinegar", "stale bread"],
    cuisine: "Spanish",
    region: "Europe",
    funFact: "Pre-tomato gazpacho was white, made from bread, garlic, and almonds — tomatoes came from the Americas.",
    recipeUrl: "https://www.allrecipes.com/recipe/14049/gazpacho-i/"
  },
  {
    name: "Tempura",
    ingredients: ["salt", "oil", "flour", "water", "egg", "shrimp", "vegetables", "dashi", "ice-cold batter"],
    cuisine: "Japanese",
    region: "Asia",
    funFact: "Portuguese missionaries brought the frying technique to Japan in the 16th century!",
    recipeUrl: "https://www.allrecipes.com/recipe/20852/tempura-vegetables/"
  },
  {
    name: "Tabbouleh",
    ingredients: ["salt", "olive oil", "lemon juice", "tomatoes", "onion", "cucumber", "parsley", "mint", "bulgur wheat"],
    cuisine: "Lebanese",
    region: "Middle East",
    funFact: "In Lebanon, tabbouleh should be mostly parsley — the bulgur is just a small addition.",
    recipeUrl: "https://www.allrecipes.com/recipe/14669/tabbouleh/"
  },
  {
    name: "Katsu Curry",
    ingredients: ["salt", "oil", "flour", "egg", "chicken", "rice", "curry roux", "panko breadcrumbs", "Japanese curry"],
    cuisine: "Japanese",
    region: "Asia",
    funFact: "Japanese curry was actually introduced to Japan by the British Navy, not directly from India!",
    recipeUrl: "https://www.allrecipes.com/recipe/260976/chicken-katsu-curry/"
  },
  {
    name: "Stroganoff",
    ingredients: ["salt", "butter", "onion", "mushrooms", "beef", "flour", "sour cream", "egg noodles", "Dijon mustard"],
    cuisine: "Russian",
    region: "Europe",
    funFact: "Named after the wealthy Stroganov family — their personal chef created it in the 19th century.",
    recipeUrl: "https://www.allrecipes.com/recipe/16311/beef-stroganoff-iii/"
  },
  {
    name: "Adobo",
    ingredients: ["oil", "salt", "garlic", "onion", "chicken", "bay leaf", "soy sauce", "vinegar", "peppercorns"],
    cuisine: "Filipino",
    region: "Asia",
    funFact: "Filipino adobo predates Spanish contact — the Spanish just gave it the name 'adobo.'",
    recipeUrl: "https://www.allrecipes.com/recipe/83557/filipino-chicken-adobo/"
  },
  {
    name: "Wiener Schnitzel",
    ingredients: ["salt", "oil", "flour", "egg", "lemon", "butter", "veal cutlet", "breadcrumbs", "lingonberry jam"],
    cuisine: "Austrian",
    region: "Europe",
    funFact: "By Austrian law, Wiener Schnitzel must be made with veal — pork versions must be labeled differently.",
    recipeUrl: "https://www.allrecipes.com/recipe/261007/authentic-wiener-schnitzel/"
  },
  {
    name: "Massaman Curry",
    ingredients: ["oil", "salt", "onion", "potato", "chicken", "coconut milk", "peanuts", "tamarind", "massaman curry paste"],
    cuisine: "Thai",
    region: "Asia",
    funFact: "Massaman has Persian/Muslim origins — 'massaman' comes from 'Musalman' meaning Muslim.",
    recipeUrl: "https://www.allrecipes.com/recipe/233571/massaman-curry/"
  },
  {
    name: "Baba Ganoush",
    ingredients: ["salt", "garlic", "olive oil", "lemon juice", "eggplant", "tahini", "cumin", "smoked paprika", "pomegranate seeds"],
    cuisine: "Lebanese",
    region: "Middle East",
    funFact: "The name translates roughly to 'pampered papa' — charring the eggplant is key to its smoky flavor.",
    recipeUrl: "https://www.allrecipes.com/recipe/21115/baba-ganoush/"
  },
  {
    name: "Chicken Parmesan",
    ingredients: ["salt", "oil", "flour", "egg", "chicken", "tomato sauce", "mozzarella", "parmesan", "breadcrumbs"],
    cuisine: "Italian-American",
    region: "North America",
    funFact: "Chicken parm is actually an Italian-American invention — you won't find it in traditional Italian menus!",
    recipeUrl: "https://www.allrecipes.com/recipe/223042/chicken-parmesan/"
  },
  {
    name: "Lamb Kebab",
    ingredients: ["salt", "oil", "onion", "garlic", "tomatoes", "lamb", "cumin", "sumac", "Aleppo pepper"],
    cuisine: "Turkish",
    region: "Middle East",
    funFact: "Medieval Turkish soldiers are said to have grilled meat on their swords over campfires — the first kebabs!",
    recipeUrl: "https://www.allrecipes.com/recipe/83958/lamb-kebabs/"
  },
  {
    name: "Bruschetta",
    ingredients: ["salt", "olive oil", "garlic", "tomatoes", "basil", "balsamic vinegar", "bread", "red onion", "ciabatta"],
    cuisine: "Italian",
    region: "Europe",
    funFact: "Bruschetta started as a way for olive oil producers to test their new harvest on grilled bread.",
    recipeUrl: "https://www.allrecipes.com/recipe/89820/bruschetta/"
  },
  {
    name: "Kung Pao Chicken",
    ingredients: ["oil", "salt", "garlic", "chicken", "peanuts", "soy sauce", "rice vinegar", "Sichuan peppercorns", "dried red chilies"],
    cuisine: "Chinese",
    region: "Asia",
    funFact: "Named after Ding Baozhen, a Qing dynasty governor whose title was 'Kung Pao' (palace guardian).",
    recipeUrl: "https://www.allrecipes.com/recipe/91499/kung-pao-chicken/"
  },
  {
    name: "Banoffee Pie",
    ingredients: ["salt", "sugar", "butter", "cream", "banana", "biscuits", "condensed milk", "toffee", "digestive biscuit crust"],
    cuisine: "British",
    region: "Europe",
    funFact: "Invented in 1971 at The Hungry Monk restaurant in East Sussex — the name is banana + toffee.",
    recipeUrl: "https://www.allrecipes.com/recipe/15174/banoffee-pie/"
  },
  {
    name: "Poke Bowl",
    ingredients: ["salt", "rice", "avocado", "cucumber", "tuna", "soy sauce", "sesame oil", "seaweed salad", "furikake"],
    cuisine: "Hawaiian",
    region: "North America",
    funFact: "Poke means 'to slice' in Hawaiian — fishermen originally ate it as a simple raw fish snack.",
    recipeUrl: "https://www.allrecipes.com/recipe/257499/poke-bowl/"
  },
  {
    name: "Eggs Benedict",
    ingredients: ["salt", "butter", "egg", "lemon juice", "vinegar", "ham", "English muffin", "hollandaise sauce", "egg yolk emulsion"],
    cuisine: "American",
    region: "North America",
    funFact: "Multiple New York restaurants claim to have invented it in the 1860s — Delmonico's and the Waldorf Hotel.",
    recipeUrl: "https://www.allrecipes.com/recipe/17205/eggs-benedict/"
  },
  {
    name: "Khachapuri",
    ingredients: ["salt", "flour", "egg", "butter", "milk", "yeast", "cheese", "sulguni cheese", "Imeruli cheese"],
    cuisine: "Georgian",
    region: "Europe",
    funFact: "Adjarian khachapuri is shaped like a boat — you mix the runny egg and butter into the cheese!",
    recipeUrl: "https://www.allrecipes.com/recipe/268337/khachapuri/"
  },
  {
    name: "Gumbo",
    ingredients: ["oil", "salt", "onion", "celery", "bell pepper", "chicken", "andouille sausage", "okra", "filé powder"],
    cuisine: "Creole",
    region: "North America",
    funFact: "Gumbo combines French, African, and Native American cooking — a true melting pot dish.",
    recipeUrl: "https://www.allrecipes.com/recipe/216888/gumbo/"
  },
  {
    name: "Spring Rolls",
    ingredients: ["oil", "salt", "carrot", "cabbage", "pork", "rice noodles", "soy sauce", "rice paper", "sweet chili sauce"],
    cuisine: "Vietnamese",
    region: "Asia",
    funFact: "The name comes from being traditionally eaten during the Spring Festival (Lunar New Year).",
    recipeUrl: "https://www.allrecipes.com/recipe/24322/vietnamese-fresh-spring-rolls/"
  },
  {
    name: "Cobb Salad",
    ingredients: ["salt", "chicken", "egg", "tomato", "avocado", "bacon", "blue cheese", "Roquefort dressing", "iceberg lettuce"],
    cuisine: "American",
    region: "North America",
    funFact: "Created in 1937 by Bob Cobb at the Hollywood Brown Derby restaurant from midnight leftovers.",
    recipeUrl: "https://www.allrecipes.com/recipe/14415/cobb-salad/"
  },
  {
    name: "Sachertorte",
    ingredients: ["salt", "sugar", "butter", "egg", "flour", "chocolate", "cream", "apricot jam", "dark chocolate glaze"],
    cuisine: "Austrian",
    region: "Europe",
    funFact: "The Hotel Sacher and Demel café had a 7-year legal battle over who makes the 'original' Sachertorte.",
    recipeUrl: "https://www.allrecipes.com/recipe/20526/sachertorte/"
  },
  {
    name: "Bunny Chow",
    ingredients: ["oil", "salt", "onion", "garlic", "tomatoes", "potato", "chicken", "curry powder", "hollowed-out bread loaf"],
    cuisine: "South African",
    region: "Africa",
    funFact: "Invented by Indian workers in Durban who used hollowed bread as an edible bowl for curry.",
    recipeUrl: "https://www.allrecipes.com/recipe/269771/bunny-chow/"
  },
  {
    name: "Croquettes",
    ingredients: ["salt", "butter", "flour", "milk", "oil", "ham", "béchamel", "breadcrumbs", "nutmeg"],
    cuisine: "Spanish",
    region: "Europe",
    funFact: "Spanish grandmothers are fiercely competitive about their croqueta recipes — it's a point of pride!",
    recipeUrl: "https://www.allrecipes.com/recipe/238959/croquetas-de-jamon/"
  },
  {
    name: "Mapo Tofu",
    ingredients: ["oil", "salt", "garlic", "ginger", "tofu", "pork", "soy sauce", "doubanjiang", "Sichuan peppercorns"],
    cuisine: "Chinese",
    region: "Asia",
    funFact: "Named after a pockmarked old woman (Ma Po) who ran a restaurant in Chengdu in the 1860s.",
    recipeUrl: "https://www.allrecipes.com/recipe/228392/mapo-tofu/"
  },
  {
    name: "Crêpes",
    ingredients: ["salt", "sugar", "flour", "egg", "milk", "butter", "vanilla", "Nutella", "crêpe pan"],
    cuisine: "French",
    region: "Europe",
    funFact: "In France, La Chandeleur (February 2nd) is Crêpe Day — you flip a crêpe while holding a coin for luck!",
    recipeUrl: "https://www.allrecipes.com/recipe/16383/basic-crepes/"
  },
  {
    name: "Jerk Chicken",
    ingredients: ["oil", "salt", "garlic", "onion", "chicken", "thyme", "allspice", "scotch bonnet pepper", "pimento wood"],
    cuisine: "Jamaican",
    region: "Caribbean",
    funFact: "Jerk seasoning was developed by escaped enslaved people (Maroons) in the Blue Mountains of Jamaica.",
    recipeUrl: "https://www.allrecipes.com/recipe/83137/jamaican-jerk-chicken/"
  },
  {
    name: "Panna Cotta",
    ingredients: ["salt", "sugar", "cream", "milk", "vanilla", "gelatin", "berry sauce", "vanilla bean", "buttermilk"],
    cuisine: "Italian",
    region: "Europe",
    funFact: "Panna cotta means 'cooked cream' — despite its elegance, it's one of the simplest Italian desserts.",
    recipeUrl: "https://www.allrecipes.com/recipe/51950/panna-cotta/"
  },
  {
    name: "Feijoada",
    ingredients: ["oil", "salt", "garlic", "onion", "rice", "black beans", "pork", "bay leaf", "farofa"],
    cuisine: "Brazilian",
    region: "Latin America",
    funFact: "Brazil's national dish was born from enslaved people cooking with leftover pork parts and beans.",
    recipeUrl: "https://www.allrecipes.com/recipe/70069/feijoada-brazilian-black-bean-stew/"
  },
  {
    name: "Okonomiyaki",
    ingredients: ["salt", "oil", "egg", "flour", "cabbage", "pork belly", "pickled ginger", "bonito flakes", "okonomiyaki sauce"],
    cuisine: "Japanese",
    region: "Asia",
    funFact: "Okonomiyaki means 'grilled as you like it' — Osaka and Hiroshima styles fiercely compete!",
    recipeUrl: "https://www.allrecipes.com/recipe/80370/japanese-okonomiyaki/"
  },
  {
    name: "Clam Chowder",
    ingredients: ["salt", "butter", "onion", "celery", "potato", "cream", "clams", "bacon", "oyster crackers"],
    cuisine: "American",
    region: "North America",
    funFact: "In Maine, it's illegal to put tomatoes in clam chowder — that's Manhattan style, and it's controversial!",
    recipeUrl: "https://www.allrecipes.com/recipe/12956/new-england-clam-chowder/"
  },
  {
    name: "Cachapa",
    ingredients: ["salt", "sugar", "butter", "corn", "milk", "flour", "cheese", "queso de mano", "fresh corn batter"],
    cuisine: "Venezuelan",
    region: "Latin America",
    funFact: "Cachapas are made from fresh corn — the natural sweetness of the corn contrasts with salty cheese.",
    recipeUrl: "https://www.allrecipes.com/recipe/259316/cachapas/"
  },
  {
    name: "Chana Masala",
    ingredients: ["oil", "salt", "garlic", "onion", "tomatoes", "chickpeas", "ginger", "garam masala", "amchur powder"],
    cuisine: "Indian",
    region: "Asia",
    funFact: "Also called chole — it's one of the most popular street foods in North India, especially Punjab.",
    recipeUrl: "https://www.allrecipes.com/recipe/14565/chana-masala/"
  },
  {
    name: "Lobster Thermidor",
    ingredients: ["salt", "butter", "egg yolk", "cream", "lobster", "white wine", "mustard", "gruyère", "cognac"],
    cuisine: "French",
    region: "Europe",
    funFact: "Created in 1894 at a Paris restaurant to celebrate the play 'Thermidor' about the French Revolution.",
    recipeUrl: "https://www.allrecipes.com/recipe/228041/lobster-thermidor/"
  },
  {
    name: "Elote",
    ingredients: ["salt", "butter", "lime", "corn", "mayonnaise", "chili powder", "cotija cheese", "cilantro", "tajín"],
    cuisine: "Mexican",
    region: "Latin America",
    funFact: "Elote (street corn) vendors called 'eloteros' are an iconic part of Mexican street life.",
    recipeUrl: "https://www.allrecipes.com/recipe/262706/elote/"
  },
  {
    name: "Schnitzel",
    ingredients: ["salt", "oil", "flour", "egg", "lemon", "pork", "breadcrumbs", "butter", "lingonberry"],
    cuisine: "German",
    region: "Europe",
    funFact: "A proper schnitzel should be so thin and well-pounded that the breading puffs away from the meat.",
    recipeUrl: "https://www.allrecipes.com/recipe/78556/german-schnitzel/"
  },
  {
    name: "Bouillabaisse",
    ingredients: ["olive oil", "salt", "garlic", "onion", "tomatoes", "fish", "fennel", "saffron", "rouille"],
    cuisine: "French",
    region: "Europe",
    funFact: "Marseille fishermen created bouillabaisse from the bony fish they couldn't sell at market.",
    recipeUrl: "https://www.allrecipes.com/recipe/16077/bouillabaisse/"
  },
  {
    name: "Tamales",
    ingredients: ["salt", "oil", "garlic", "chicken", "corn husks", "chili sauce", "lard", "masa harina", "salsa verde"],
    cuisine: "Mexican",
    region: "Latin America",
    funFact: "Tamales date back 10,000 years — Aztecs, Mayans, and Olmecs all made them as portable food.",
    recipeUrl: "https://www.allrecipes.com/recipe/34759/real-homemade-tamales/"
  },
  {
    name: "Satay",
    ingredients: ["oil", "salt", "garlic", "chicken", "coconut milk", "turmeric", "lemongrass", "peanut sauce", "bamboo skewers"],
    cuisine: "Indonesian",
    region: "Asia",
    funFact: "Satay was inspired by Middle Eastern kebabs brought by Arab traders to Southeast Asia.",
    recipeUrl: "https://www.allrecipes.com/recipe/133573/chicken-satay/"
  },
  {
    name: "Spanakopita",
    ingredients: ["salt", "olive oil", "egg", "onion", "spinach", "dill", "feta cheese", "phyllo dough", "nutmeg"],
    cuisine: "Greek",
    region: "Europe",
    funFact: "Spanakopita is a staple of Greek Easter and can be made as a big pie or individual triangles.",
    recipeUrl: "https://www.allrecipes.com/recipe/14053/spanakopita/"
  },
  {
    name: "Nasi Goreng",
    ingredients: ["oil", "salt", "garlic", "egg", "rice", "chicken", "soy sauce", "shrimp paste", "kecap manis"],
    cuisine: "Indonesian",
    region: "Asia",
    funFact: "Indonesia's national dish — every family has their own recipe. It's basically 'fried rice' elevated!",
    recipeUrl: "https://www.allrecipes.com/recipe/257190/nasi-goreng/"
  },
  {
    name: "Beignets",
    ingredients: ["salt", "sugar", "flour", "egg", "milk", "butter", "yeast", "oil", "powdered sugar"],
    cuisine: "Creole",
    region: "North America",
    funFact: "Café Du Monde in New Orleans has served beignets 24/7 since 1862 — they go through tons of powdered sugar!",
    recipeUrl: "https://www.allrecipes.com/recipe/233730/beignets/"
  },
  {
    name: "Injera with Wat",
    ingredients: ["salt", "oil", "onion", "garlic", "chicken", "butter", "berbere spice", "teff flour", "niter kibbeh"],
    cuisine: "Ethiopian",
    region: "Africa",
    funFact: "Injera is both the plate and the utensil — you tear off pieces to scoop up the stew!",
    recipeUrl: "https://www.allrecipes.com/recipe/172138/doro-wat/"
  },
  {
    name: "Tostones",
    ingredients: ["salt", "oil", "garlic", "lime", "plantain", "salt water", "green plantain", "mojo sauce", "tostonera"],
    cuisine: "Puerto Rican",
    region: "Caribbean",
    funFact: "Tostones are smashed and fried twice — the double-fry technique gives them their signature crunch.",
    recipeUrl: "https://www.allrecipes.com/recipe/87762/tostones/"
  },
  {
    name: "Souvlaki",
    ingredients: ["salt", "olive oil", "garlic", "lemon", "chicken", "oregano", "pita bread", "tzatziki", "red onion"],
    cuisine: "Greek",
    region: "Europe",
    funFact: "Ancient Greeks ate 'obeliskos' — meat on skewers — making souvlaki one of the oldest fast foods!",
    recipeUrl: "https://www.allrecipes.com/recipe/172704/souvlaki/"
  },
  {
    name: "Chicken Shawarma",
    ingredients: ["oil", "salt", "garlic", "onion", "chicken", "yogurt", "lemon", "cumin", "shawarma spice blend"],
    cuisine: "Middle Eastern",
    region: "Middle East",
    funFact: "Shawarma evolved from the Turkish döner kebab — the vertical rotisserie spread across the Arab world.",
    recipeUrl: "https://www.allrecipes.com/recipe/237164/chicken-shawarma/"
  },
  {
    name: "Lobster Roll",
    ingredients: ["salt", "butter", "lemon", "celery", "lobster", "mayonnaise", "chives", "hot dog bun", "split-top roll"],
    cuisine: "American",
    region: "North America",
    funFact: "Connecticut style is warm with butter; Maine style is cold with mayo — it's a New England rivalry!",
    recipeUrl: "https://www.allrecipes.com/recipe/221958/lobster-roll/"
  },
  {
    name: "Dosa",
    ingredients: ["salt", "oil", "water", "rice", "onion", "potato", "mustard seeds", "urad dal", "sambar"],
    cuisine: "Indian",
    region: "Asia",
    funFact: "Dosa batter is fermented overnight — the natural fermentation gives it that signature tangy flavor.",
    recipeUrl: "https://www.allrecipes.com/recipe/149202/dosa/"
  },
  {
    name: "Chili con Carne",
    ingredients: ["oil", "salt", "onion", "garlic", "tomatoes", "beef", "kidney beans", "chili powder", "cumin"],
    cuisine: "Tex-Mex",
    region: "North America",
    funFact: "Texas purists insist real chili has no beans — adding beans is fighting words in San Antonio!",
    recipeUrl: "https://www.allrecipes.com/recipe/78299/chili-con-carne/"
  },
  {
    name: "Mochi",
    ingredients: ["water", "sugar", "salt", "rice", "cornstarch", "red bean paste", "glutinous rice flour", "mochiko", "anko"],
    cuisine: "Japanese",
    region: "Asia",
    funFact: "Making mochi the traditional way (mochitsuki) involves rhythmically pounding rice — it's an art form!",
    recipeUrl: "https://www.allrecipes.com/recipe/68689/microwave-mochi/"
  },
  {
    name: "Ackee and Saltfish",
    ingredients: ["oil", "salt", "onion", "garlic", "tomatoes", "thyme", "scotch bonnet", "saltfish", "ackee fruit"],
    cuisine: "Jamaican",
    region: "Caribbean",
    funFact: "Jamaica's national dish — ackee was brought from West Africa and is toxic if not properly ripened!",
    recipeUrl: "https://www.allrecipes.com/recipe/213255/ackee-and-saltfish/"
  },
  {
    name: "Focaccia",
    ingredients: ["salt", "sugar", "flour", "water", "olive oil", "yeast", "rosemary", "sea salt flakes", "dimpled dough"],
    cuisine: "Italian",
    region: "Europe",
    funFact: "Focaccia dates to ancient Rome — 'focus' means fireplace, where the bread was originally baked.",
    recipeUrl: "https://www.allrecipes.com/recipe/6865/focaccia-bread/"
  },
  {
    name: "Chicken Katsu",
    ingredients: ["salt", "oil", "flour", "egg", "chicken", "rice", "cabbage", "panko", "tonkatsu sauce"],
    cuisine: "Japanese",
    region: "Asia",
    funFact: "'Katsu' comes from 'cutlet' — it's also a pun on 'katsu' meaning 'to win,' so students eat it before exams!",
    recipeUrl: "https://www.allrecipes.com/recipe/72068/chicken-katsu/"
  },
  {
    name: "Pão de Queijo",
    ingredients: ["salt", "oil", "egg", "milk", "cheese", "butter", "tapioca flour", "Minas cheese", "polvilho azedo"],
    cuisine: "Brazilian",
    region: "Latin America",
    funFact: "These chewy cheese balls are naturally gluten-free — made with tapioca starch from cassava root.",
    recipeUrl: "https://www.allrecipes.com/recipe/98554/pao-de-queijo/"
  },
  {
    name: "Perogies",
    ingredients: ["salt", "flour", "egg", "butter", "potato", "onion", "cheddar cheese", "sour cream", "fried onions"],
    cuisine: "Ukrainian",
    region: "Europe",
    funFact: "In Canada, perogies are so popular that a giant perogy statue stands in Alberta!",
    recipeUrl: "https://www.allrecipes.com/recipe/186664/perogies/"
  },
  {
    name: "Loco Moco",
    ingredients: ["salt", "oil", "rice", "egg", "onion", "beef patty", "mushroom gravy", "brown gravy", "macaroni salad"],
    cuisine: "Hawaiian",
    region: "North America",
    funFact: "Created in 1949 in Hilo, Hawaii for teenagers who wanted something cheap, filling, and different.",
    recipeUrl: "https://www.allrecipes.com/recipe/229479/loco-moco/"
  },
  {
    name: "Couscous",
    ingredients: ["salt", "olive oil", "onion", "garlic", "chickpeas", "vegetables", "chicken", "harissa", "preserved lemon"],
    cuisine: "Moroccan",
    region: "Africa",
    funFact: "Couscous preparation was added to UNESCO's Intangible Cultural Heritage list in 2020.",
    recipeUrl: "https://www.allrecipes.com/recipe/12572/moroccan-couscous/"
  },
  {
    name: "Palak Paneer",
    ingredients: ["salt", "oil", "garlic", "onion", "cream", "spinach", "cumin", "paneer", "garam masala"],
    cuisine: "Indian",
    region: "Asia",
    funFact: "Paneer doesn't melt because it's an acid-set cheese — it holds its shape perfectly in hot curry!",
    recipeUrl: "https://www.allrecipes.com/recipe/229293/palak-paneer/"
  },
  {
    name: "Quiche Lorraine",
    ingredients: ["salt", "butter", "flour", "egg", "cream", "cheese", "bacon", "nutmeg", "pie crust"],
    cuisine: "French",
    region: "Europe",
    funFact: "Originally from the Lorraine region — the word 'quiche' comes from the German 'kuchen' meaning cake.",
    recipeUrl: "https://www.allrecipes.com/recipe/18088/quiche-lorraine-i/"
  },
  {
    name: "Peri Peri Chicken",
    ingredients: ["oil", "salt", "garlic", "lemon", "chicken", "oregano", "paprika", "bird's eye chili", "peri peri sauce"],
    cuisine: "Portuguese",
    region: "Europe",
    funFact: "Peri peri means 'pepper pepper' in Swahili — the sauce was born when Portuguese explorers reached Africa.",
    recipeUrl: "https://www.allrecipes.com/recipe/238829/peri-peri-chicken/"
  },
  {
    name: "Miso Soup",
    ingredients: ["water", "salt", "tofu", "seaweed", "scallions", "dashi", "wakame", "miso paste", "bonito flakes"],
    cuisine: "Japanese",
    region: "Asia",
    funFact: "Most Japanese people eat miso soup daily — it's considered essential for a traditional breakfast.",
    recipeUrl: "https://www.allrecipes.com/recipe/13107/miso-soup/"
  },
  {
    name: "Arroz con Pollo",
    ingredients: ["oil", "salt", "garlic", "onion", "rice", "chicken", "bell pepper", "cumin", "sazon seasoning"],
    cuisine: "Latin American",
    region: "Latin America",
    funFact: "Every Latin American country has its own version — the spicing changes as you travel south!",
    recipeUrl: "https://www.allrecipes.com/recipe/213239/arroz-con-pollo/"
  },
  {
    name: "Tarte Tatin",
    ingredients: ["salt", "sugar", "butter", "flour", "apple", "cream", "lemon juice", "puff pastry", "caramelized apples"],
    cuisine: "French",
    region: "Europe",
    funFact: "Created by accident when the Tatin sisters overcooked apples and flipped the tart to save it!",
    recipeUrl: "https://www.allrecipes.com/recipe/239754/tarte-tatin/"
  },
  {
    name: "Biscuits and Gravy",
    ingredients: ["salt", "flour", "butter", "milk", "black pepper", "pork sausage", "baking powder", "buttermilk", "country gravy"],
    cuisine: "American",
    region: "North America",
    funFact: "Born in the Appalachian South as a cheap, calorie-dense breakfast for laborers and loggers.",
    recipeUrl: "https://www.allrecipes.com/recipe/216391/biscuits-and-gravy/"
  },
  {
    name: "Fried Plantain",
    ingredients: ["salt", "oil", "sugar", "plantain", "lime", "cinnamon", "ripe plantain", "coconut oil", "sour cream"],
    cuisine: "West African",
    region: "Africa",
    funFact: "Fried plantain is eaten across Africa, the Caribbean, and Latin America — each region styles it differently.",
    recipeUrl: "https://www.allrecipes.com/recipe/79438/fried-plantains/"
  },
  {
    name: "Caprese Salad",
    ingredients: ["salt", "olive oil", "tomatoes", "basil", "mozzarella", "balsamic glaze", "fresh mozzarella", "heirloom tomatoes", "bufala mozzarella"],
    cuisine: "Italian",
    region: "Europe",
    funFact: "The red, white, and green colors represent the Italian flag — it's patriotism on a plate!",
    recipeUrl: "https://www.allrecipes.com/recipe/56741/caprese-salad/"
  },
  {
    name: "Vindaloo",
    ingredients: ["oil", "salt", "garlic", "onion", "tomatoes", "pork", "vinegar", "chili peppers", "Kashmiri chilies"],
    cuisine: "Indian",
    region: "Asia",
    funFact: "Vindaloo comes from Portuguese 'carne de vinha d'alhos' (meat in garlic wine) adapted in Goa.",
    recipeUrl: "https://www.allrecipes.com/recipe/239867/vindaloo/"
  },
  {
    name: "Wonton Soup",
    ingredients: ["water", "salt", "ginger", "pork", "shrimp", "sesame oil", "soy sauce", "wonton wrappers", "bok choy"],
    cuisine: "Chinese",
    region: "Asia",
    funFact: "Wontons symbolize ingots of gold — eating them during Chinese New Year brings prosperity!",
    recipeUrl: "https://www.allrecipes.com/recipe/228699/wonton-soup/"
  },
  {
    name: "Key Lime Pie",
    ingredients: ["salt", "sugar", "egg", "butter", "lime", "condensed milk", "cream", "graham crackers", "key limes"],
    cuisine: "American",
    region: "North America",
    funFact: "Authentic Key lime pie is yellow, not green — food coloring is considered sacrilege in the Florida Keys!",
    recipeUrl: "https://www.allrecipes.com/recipe/15891/key-lime-pie-iii/"
  },
  {
    name: "Bibim Naengmyeon",
    ingredients: ["salt", "sugar", "cucumber", "egg", "pear", "beef", "gochujang", "buckwheat noodles", "dongchimi"],
    cuisine: "Korean",
    region: "Asia",
    funFact: "This ice-cold spicy noodle dish was originally a North Korean specialty that migrated south after the Korean War.",
    recipeUrl: "https://www.allrecipes.com/recipe/270102/naengmyeon/"
  },
  {
    name: "Açaí Bowl",
    ingredients: ["honey", "banana", "granola", "blueberries", "coconut", "almond milk", "açaí pulp", "guarana syrup", "bee pollen"],
    cuisine: "Brazilian",
    region: "Latin America",
    funFact: "Açaí has been a staple food of Amazonian tribes for centuries before becoming a global health trend.",
    recipeUrl: "https://www.allrecipes.com/recipe/261244/acai-bowl/"
  },
  {
    name: "Lasagna",
    ingredients: ["salt", "olive oil", "garlic", "onion", "tomatoes", "beef", "ricotta", "mozzarella", "lasagna noodles"],
    cuisine: "Italian",
    region: "Europe",
    funFact: "The first recorded lasagna recipe is from 14th century England — before Italy's version became famous!",
    recipeUrl: "https://www.allrecipes.com/recipe/23600/worlds-best-lasagna/"
  },
  {
    name: "Lamb Tagine",
    ingredients: ["olive oil", "salt", "onion", "garlic", "lamb", "honey", "almonds", "dried apricots", "ras el hanout"],
    cuisine: "Moroccan",
    region: "Africa",
    funFact: "The conical tagine lid creates a self-basting environment — steam condenses and drips back down.",
    recipeUrl: "https://www.allrecipes.com/recipe/229293/lamb-tagine/"
  },
  {
    name: "Eton Mess",
    ingredients: ["sugar", "salt", "egg white", "cream", "strawberries", "vanilla", "meringue", "lemon juice", "crushed meringue"],
    cuisine: "British",
    region: "Europe",
    funFact: "Named after Eton College where a Labrador supposedly sat on a pavlova, creating this 'mess.'",
    recipeUrl: "https://www.allrecipes.com/recipe/239207/eton-mess/"
  },
  {
    name: "Poutine Italienne",
    ingredients: ["salt", "oil", "garlic", "tomatoes", "ground beef", "pasta", "cheese", "meat sauce", "Italian seasoning"],
    cuisine: "Canadian",
    region: "North America",
    funFact: "In Quebec, 'poutine italienne' is spaghetti with meat sauce — completely different from fries poutine!",
    recipeUrl: "https://www.allrecipes.com/recipe/87404/real-poutine/"
  },
  {
    name: "Kebab Pizza",
    ingredients: ["salt", "oil", "flour", "garlic", "onion", "tomato sauce", "cheese", "kebab meat", "garlic sauce"],
    cuisine: "Swedish",
    region: "Europe",
    funFact: "Kebab pizza is the most popular pizza in Sweden — a Turkish-Swedish fusion born in immigrant-run pizzerias!",
    recipeUrl: "https://www.allrecipes.com/recipe/260641/kebab-pizza/"
  },
  {
    name: "Dan Dan Noodles",
    ingredients: ["oil", "salt", "garlic", "pork", "soy sauce", "scallions", "sesame paste", "Sichuan peppercorns", "ya cai"],
    cuisine: "Chinese",
    region: "Asia",
    funFact: "Named after the shoulder poles ('dan dan') that street vendors used to carry their noodle stalls.",
    recipeUrl: "https://www.allrecipes.com/recipe/257517/dan-dan-noodles/"
  },
  {
    name: "Katsudon",
    ingredients: ["salt", "oil", "egg", "onion", "rice", "pork cutlet", "soy sauce", "panko", "dashi"],
    cuisine: "Japanese",
    region: "Asia",
    funFact: "Students eat katsudon before exams because 'katsu' sounds like the word for 'to win' in Japanese!",
    recipeUrl: "https://www.allrecipes.com/recipe/236612/katsudon/"
  },
  {
    name: "Pav Bhaji",
    ingredients: ["salt", "butter", "onion", "garlic", "tomatoes", "potato", "peas", "pav bhaji masala", "buttered pav bun"],
    cuisine: "Indian",
    region: "Asia",
    funFact: "Mumbai street food legend — invented in the 1850s as a quick midnight meal for textile mill workers.",
    recipeUrl: "https://www.allrecipes.com/recipe/236572/pav-bhaji/"
  },
  {
    name: "Arancini",
    ingredients: ["salt", "oil", "flour", "egg", "rice", "mozzarella", "tomato sauce", "breadcrumbs", "saffron risotto"],
    cuisine: "Italian",
    region: "Europe",
    funFact: "Arancini means 'little oranges' — these Sicilian rice balls are named for their golden color and shape.",
    recipeUrl: "https://www.allrecipes.com/recipe/229820/arancini/"
  },
  {
    name: "Chicken Pot Pie",
    ingredients: ["salt", "butter", "flour", "onion", "carrot", "peas", "chicken", "cream", "pie crust"],
    cuisine: "American",
    region: "North America",
    funFact: "Pot pies date back to ancient Greece — Romans spread the concept throughout their empire!",
    recipeUrl: "https://www.allrecipes.com/recipe/26317/chicken-pot-pie-ix/"
  },
  {
    name: "Kimchi Jjigae",
    ingredients: ["water", "salt", "garlic", "onion", "tofu", "pork belly", "scallions", "kimchi", "gochugaru"],
    cuisine: "Korean",
    region: "Asia",
    funFact: "The best kimchi jjigae uses old, well-fermented kimchi — Koreans save aged kimchi specifically for this.",
    recipeUrl: "https://www.allrecipes.com/recipe/228948/kimchi-jjigae/"
  },
  {
    name: "Bananas Foster",
    ingredients: ["salt", "sugar", "butter", "banana", "cinnamon", "rum", "vanilla ice cream", "dark rum", "banana liqueur"],
    cuisine: "American",
    region: "North America",
    funFact: "Created in 1951 at Brennan's restaurant in New Orleans — they flambé 35,000 pounds of bananas yearly!",
    recipeUrl: "https://www.allrecipes.com/recipe/21061/bananas-foster/"
  },
  {
    name: "Bánh Xèo",
    ingredients: ["salt", "oil", "onion", "shrimp", "pork", "bean sprouts", "turmeric", "rice flour batter", "nước chấm"],
    cuisine: "Vietnamese",
    region: "Asia",
    funFact: "Bánh xèo means 'sizzling cake' — named after the loud sizzle when batter hits the hot pan!",
    recipeUrl: "https://www.allrecipes.com/recipe/257445/banh-xeo/"
  },
  {
    name: "Millionaire's Shortbread",
    ingredients: ["salt", "sugar", "butter", "flour", "chocolate", "condensed milk", "vanilla", "caramel", "milk chocolate topping"],
    cuisine: "British",
    region: "Europe",
    funFact: "Also called 'caramel shortcake' — the three layers represent shortbread, caramel, and chocolate decadence.",
    recipeUrl: "https://www.allrecipes.com/recipe/17389/millionaires-shortbread/"
  },
  {
    name: "Sisig",
    ingredients: ["oil", "salt", "onion", "garlic", "egg", "chili peppers", "lime", "pig face", "calamansi"],
    cuisine: "Filipino",
    region: "Asia",
    funFact: "Originally made from pig face and ears — invented in Pampanga and served sizzling on a hot plate!",
    recipeUrl: "https://www.allrecipes.com/recipe/260287/sisig/"
  },
  {
    name: "Tourtière",
    ingredients: ["salt", "flour", "butter", "onion", "garlic", "pork", "potato", "cloves", "pie crust"],
    cuisine: "Canadian",
    region: "North America",
    funFact: "A Christmas Eve tradition in Quebec — every family guards their tourtière recipe jealously!",
    recipeUrl: "https://www.allrecipes.com/recipe/16709/tourtiere/"
  },
  {
    name: "Char Siu",
    ingredients: ["salt", "sugar", "garlic", "pork", "soy sauce", "honey", "five-spice powder", "hoisin sauce", "red food coloring"],
    cuisine: "Chinese",
    region: "Asia",
    funFact: "Char siu means 'fork roasted' — the meat is traditionally roasted on long forks over fire.",
    recipeUrl: "https://www.allrecipes.com/recipe/223309/char-siu/"
  },
  {
    name: "Shakshuka Verde",
    ingredients: ["olive oil", "salt", "garlic", "onion", "egg", "cilantro", "tomatillos", "jalapeño", "green shakshuka base"],
    cuisine: "Israeli",
    region: "Middle East",
    funFact: "Green shakshuka swaps tomatoes for tomatillos and herbs — a fresh twist on the North African classic.",
    recipeUrl: "https://www.allrecipes.com/recipe/268337/green-shakshuka/"
  },
  {
    name: "Pastel de Nata",
    ingredients: ["salt", "sugar", "flour", "egg yolk", "milk", "cream", "cinnamon", "puff pastry", "vanilla custard"],
    cuisine: "Portuguese",
    region: "Europe",
    funFact: "The secret recipe is guarded by the monks' bakery Pastéis de Belém in Lisbon since 1837!",
    recipeUrl: "https://www.allrecipes.com/recipe/232803/pastel-de-nata/"
  },
  {
    name: "General Tso's Chicken",
    ingredients: ["oil", "salt", "garlic", "ginger", "chicken", "soy sauce", "sugar", "dried red chilies", "rice vinegar"],
    cuisine: "Chinese-American",
    region: "North America",
    funFact: "General Tso never ate this dish — it was invented in NYC in the 1970s and doesn't exist in Hunan!",
    recipeUrl: "https://www.allrecipes.com/recipe/91499/general-tsos-chicken/"
  },
  {
    name: "Coxinha",
    ingredients: ["salt", "flour", "butter", "onion", "chicken", "cream cheese", "breadcrumbs", "chicken broth dough", "catupiry cheese"],
    cuisine: "Brazilian",
    region: "Latin America",
    funFact: "Shaped like a chicken drumstick — legend says it was created for a prince who only ate chicken legs!",
    recipeUrl: "https://www.allrecipes.com/recipe/240102/coxinha/"
  },
  {
    name: "Scotch Egg",
    ingredients: ["salt", "oil", "flour", "egg", "pork sausage", "mustard", "breadcrumbs", "sage", "English mustard"],
    cuisine: "British",
    region: "Europe",
    funFact: "Fortnum & Mason claims to have invented Scotch eggs in 1738 as a traveler's snack.",
    recipeUrl: "https://www.allrecipes.com/recipe/70682/scotch-eggs/"
  },
  {
    name: "Birria",
    ingredients: ["oil", "salt", "garlic", "onion", "tomatoes", "beef", "oregano", "guajillo chiles", "consommé"],
    cuisine: "Mexican",
    region: "Latin America",
    funFact: "Birria tacos went viral on social media — the consommé dipping tradition comes from Jalisco, Mexico.",
    recipeUrl: "https://www.allrecipes.com/recipe/257680/birria/"
  },
  {
    name: "Croffle",
    ingredients: ["salt", "sugar", "butter", "egg", "flour", "cream", "croissant dough", "waffle iron", "laminated dough"],
    cuisine: "Korean",
    region: "Asia",
    funFact: "The croffle (croissant + waffle) was invented in Seoul and became a global dessert trend in 2020.",
    recipeUrl: "https://www.allrecipes.com/recipe/282072/croffles/"
  },
  {
    name: "Raclette",
    ingredients: ["salt", "potato", "onion", "cornichons", "ham", "mushrooms", "raclette cheese", "pearl onions", "charcuterie"],
    cuisine: "Swiss",
    region: "Europe",
    funFact: "Swiss herders originally melted cheese by the campfire and scraped it onto bread — 'racler' means 'to scrape.'",
    recipeUrl: "https://www.allrecipes.com/recipe/232427/raclette/"
  },
  {
    name: "Mansaf",
    ingredients: ["salt", "rice", "onion", "garlic", "lamb", "almonds", "pine nuts", "jameed yogurt", "dried jameed"],
    cuisine: "Jordanian",
    region: "Middle East",
    funFact: "Jordan's national dish — traditionally eaten communally with the right hand from a shared platter.",
    recipeUrl: "https://www.allrecipes.com/recipe/233579/mansaf/"
  },
  {
    name: "Pierogi Ruskie",
    ingredients: ["salt", "flour", "egg", "butter", "potato", "onion", "farmer's cheese", "sour cream", "twaróg"],
    cuisine: "Polish",
    region: "Europe",
    funFact: "'Ruskie' doesn't mean Russian — it refers to the Ruthenia region (now Ukraine) where this filling originated.",
    recipeUrl: "https://www.allrecipes.com/recipe/186664/pierogi-ruskie/"
  },
  {
    name: "Beef Rendang",
    ingredients: ["oil", "salt", "garlic", "onion", "coconut milk", "beef", "turmeric", "galangal", "toasted coconut"],
    cuisine: "Malaysian",
    region: "Asia",
    funFact: "Dry rendang takes hours — the coconut milk slowly reduces until the meat is coated in rich, dry spice.",
    recipeUrl: "https://www.allrecipes.com/recipe/261493/beef-rendang/"
  },
  {
    name: "Welsh Rarebit",
    ingredients: ["salt", "butter", "flour", "egg", "cheese", "beer", "mustard", "Worcestershire sauce", "thick-cut toast"],
    cuisine: "British",
    region: "Europe",
    funFact: "It's NOT 'rabbit' — there's no rabbit in it! The name is likely an old joke about Welsh poverty.",
    recipeUrl: "https://www.allrecipes.com/recipe/21258/welsh-rarebit/"
  },
  {
    name: "Chole Bhature",
    ingredients: ["salt", "flour", "oil", "yogurt", "onion", "chickpeas", "ginger", "chole masala", "bhatura dough"],
    cuisine: "Indian",
    region: "Asia",
    funFact: "A Punjabi breakfast icon — the fried bread puffs up like a balloon and deflates as you eat it!",
    recipeUrl: "https://www.allrecipes.com/recipe/244948/chole-bhature/"
  },
  {
    name: "Jansson's Temptation",
    ingredients: ["salt", "butter", "onion", "potato", "cream", "breadcrumbs", "anchovy", "Swedish anchovies", "sprat fillets"],
    cuisine: "Swedish",
    region: "Europe",
    funFact: "A Swedish Christmas staple — named after a food-loving opera singer who couldn't resist this dish!",
    recipeUrl: "https://www.allrecipes.com/recipe/232427/janssons-temptation/"
  },
  {
    name: "Chicken 65",
    ingredients: ["oil", "salt", "garlic", "ginger", "chicken", "yogurt", "curry leaves", "Kashmiri chili powder", "cornflour batter"],
    cuisine: "Indian",
    region: "Asia",
    funFact: "Nobody knows why it's called 'Chicken 65' — theories include the year, the number of chilies, or a menu number.",
    recipeUrl: "https://www.allrecipes.com/recipe/244137/chicken-65/"
  }
];

export default dishes;
