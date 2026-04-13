require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Chef = require('../models/Chef');
const Recipe = require('../models/Recipe');

const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/recipe_nest';

async function setup() {
  await mongoose.connect(mongoUri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  console.log('✅ Connected to MongoDB');

  const chefs = [
    { name: 'Admin', email: 'admin@recipenest.com', password: 'admin123', bio: 'Platform administrator', photo_url: '', social_links: {}, role: 'admin' },
    { name: 'Food Lover', email: 'customer@recipenest.com', password: 'customer123', bio: 'I love discovering new recipes!', photo_url: '', social_links: {}, role: 'customer' },
    { name: 'Marco Rossi', email: 'marco@recipenest.com', password: 'password123', bio: 'Italian chef with 15 years of experience in traditional pasta and risotto. Trained in Bologna and now sharing my love for authentic Italian cuisine.', photo_url: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400', social_links: { instagram: 'https://instagram.com', twitter: 'https://twitter.com', website: 'https://example.com' }, role: 'chef' },
    { name: 'Aisha Patel', email: 'aisha@recipenest.com', password: 'password123', bio: 'Specialising in South Asian fusion cuisine. I blend traditional spices with modern techniques to create vibrant, flavourful dishes.', photo_url: 'https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=400', social_links: { instagram: 'https://instagram.com', website: 'https://example.com' }, role: 'chef' },
    { name: 'James Carter', email: 'james@recipenest.com', password: 'password123', bio: 'BBQ and comfort food enthusiast from Texas. I believe great food brings people together — slow-cooked, smoky, and always made with love.', photo_url: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400', social_links: { twitter: 'https://twitter.com', website: 'https://example.com' }, role: 'chef' },
    { name: 'Yuki Tanaka', email: 'yuki@recipenest.com', password: 'password123', bio: 'Japanese chef passionate about ramen, sushi, and the art of umami. Every dish is a balance of simplicity and depth.', photo_url: 'https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=400', social_links: { instagram: 'https://instagram.com' }, role: 'chef' },
    { name: 'Sofia Mendes', email: 'sofia@recipenest.com', password: 'password123', bio: 'Brazilian chef bringing the bold flavours of South America to your kitchen. From churrasco to brigadeiros, food is my love language.', photo_url: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400', social_links: { instagram: 'https://instagram.com', twitter: 'https://twitter.com' }, role: 'chef' },
    { name: 'Liam O\'Brien', email: 'liam@recipenest.com', password: 'password123', bio: 'Farm-to-table advocate and seasonal cooking enthusiast. I source local ingredients and let their natural flavours shine.', photo_url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400', social_links: { website: 'https://example.com' }, role: 'chef' },
  ];

  const chefIds = {};
  for (const data of chefs) {
    const email = data.email.toLowerCase().trim();
    const existing = await Chef.findOne({ email });
    if (existing) {
      chefIds[email] = existing._id;
      console.log(`⏭️  Chef already exists: ${data.name}`);
      continue;
    }

    const password_hash = await bcrypt.hash(data.password, 10);
    const created = await Chef.create({
      name: data.name,
      email,
      password_hash,
      bio: data.bio,
      photo_url: data.photo_url,
      social_links: data.social_links,
      role: data.role,
      age: data.age,
      gender: data.gender,
    });
    chefIds[email] = created._id;
    console.log(`✅ Inserted chef: ${data.name}`);
  }

  const recipes = [
    { chef: 'marco@recipenest.com', title: 'Classic Spaghetti Carbonara', description: 'A rich and creamy Roman pasta dish made with eggs, Pecorino Romano, guanciale, and black pepper. No cream needed — just technique.', image_url: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600', ingredients: '400g spaghetti\n200g guanciale (or pancetta)\n4 large eggs\n100g Pecorino Romano, finely grated\n50g Parmesan, finely grated\n2 tsp freshly cracked black pepper\nSalt for pasta water', instructions: '1. Bring a large pot of salted water to a boil and cook spaghetti until al dente.\n2. While pasta cooks, fry guanciale in a large pan over medium heat until crispy. Remove from heat.\n3. Whisk eggs with Pecorino, Parmesan, and black pepper in a bowl.\n4. Reserve 1 cup of pasta water before draining.\n5. Add hot drained pasta to the guanciale pan off the heat.\n6. Pour egg mixture over pasta, tossing quickly and adding pasta water a splash at a time to create a creamy sauce.\n7. Serve immediately with extra Pecorino and black pepper.' },
    { chef: 'marco@recipenest.com', title: 'Mushroom Risotto', description: 'Velvety Arborio rice slow-cooked with porcini mushrooms, white wine, and finished with butter and Parmesan for the ultimate comfort dish.', image_url: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600', ingredients: '300g Arborio rice\n500g mixed mushrooms\n1 onion, finely diced\n3 garlic cloves, minced\n150ml dry white wine\n1.2L warm vegetable stock\n60g butter\n80g Parmesan, grated\n2 tbsp olive oil\nFresh thyme\nSalt and pepper', instructions: '1. Heat stock in a separate pan and keep warm.\n2. Sauté onion in olive oil over medium heat for 5 minutes. Add garlic and thyme.\n3. Add mushrooms and cook until golden, about 8 minutes.\n4. Add rice to the pan and toast for 2 minutes, stirring constantly.\n5. Pour in wine and stir until absorbed.\n6. Add stock one ladle at a time, stirring continuously.\n7. After 18-20 minutes, rice should be creamy and al dente.\n8. Remove from heat, stir in butter and Parmesan. Season well.' },
    { chef: 'aisha@recipenest.com', title: 'Butter Chicken', description: 'Tender chicken in a velvety tomato-cream sauce fragrant with aromatic spices. A beloved classic that is rich, mildly spiced, and deeply satisfying.', image_url: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600', ingredients: '700g chicken thighs, cubed\n200ml plain yoghurt\n2 tsp garam masala\n1 tsp turmeric\n1 tsp chilli powder\n3 tbsp butter\n1 onion, diced\n4 garlic cloves\n400g tinned tomatoes\n150ml double cream\nSalt to taste\nFresh coriander to serve', instructions: '1. Marinate chicken in yoghurt, garam masala, turmeric, and chilli for at least 1 hour.\n2. Grill or pan-fry chicken until charred at edges. Set aside.\n3. Melt butter in a pan, sauté onion until golden. Add garlic and ginger paste.\n4. Add tinned tomatoes and cook down for 15 minutes.\n5. Blend sauce until smooth, return to pan.\n6. Stir in cream, sugar, and salt. Simmer 5 minutes.\n7. Add chicken and simmer 10 more minutes.\n8. Garnish with coriander and serve with naan or basmati rice.' },
    { chef: 'aisha@recipenest.com', title: 'Mango Lassi', description: 'A refreshing Indian yoghurt-based drink blended with sweet Alphonso mangoes, a pinch of cardamom, and a drizzle of honey.', image_url: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=600', ingredients: '2 ripe mangoes, peeled and chopped\n300ml plain yoghurt\n150ml cold milk\n2 tbsp honey\n1/4 tsp ground cardamom\nPinch of salt\nIce cubes', instructions: '1. Add mango, yoghurt, milk, honey, cardamom, and salt to a blender.\n2. Blend on high until completely smooth and frothy.\n3. Taste and adjust sweetness.\n4. Pour over ice cubes in tall glasses.\n5. Serve immediately.' },
    { chef: 'james@recipenest.com', title: 'Texas Slow-Smoked Brisket', description: 'A 12-hour smoked beef brisket with a peppery bark, juicy pink smoke ring, and melt-in-your-mouth tenderness. The crown jewel of Texas BBQ.', image_url: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=600', ingredients: '4-5kg beef brisket\n3 tbsp coarse black pepper\n2 tbsp kosher salt\n1 tbsp garlic powder\n1 tbsp onion powder\nOak or hickory wood chunks\nYellow mustard (as binder)', instructions: '1. Trim brisket to leave 1/4 inch fat cap.\n2. Coat with a thin layer of yellow mustard as a binder.\n3. Mix pepper, salt, garlic powder, and onion powder. Apply generously all over.\n4. Preheat smoker to 107C with oak wood.\n5. Place brisket fat-side up and smoke for 6 hours.\n6. Wrap tightly in butcher paper and return to smoker.\n7. Continue cooking until internal temp reaches 96C.\n8. Rest wrapped brisket for at least 1 hour before slicing.' },
    { chef: 'james@recipenest.com', title: 'Classic Mac and Cheese', description: 'Ultra-creamy stovetop mac and cheese with a three-cheese sauce, topped with golden breadcrumbs. Pure comfort in a bowl.', image_url: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?w=600', ingredients: '400g macaroni\n60g butter\n60g plain flour\n700ml whole milk\n200g mature cheddar, grated\n100g Gruyere, grated\n50g Parmesan, grated\n1 tsp mustard powder\n1/2 tsp smoked paprika\nSalt and white pepper\n100g panko breadcrumbs', instructions: '1. Cook macaroni in salted water until just al dente. Drain and set aside.\n2. Melt butter in a large saucepan over medium heat. Whisk in flour and cook 2 minutes.\n3. Gradually whisk in milk, stirring constantly until thick and smooth.\n4. Remove from heat and stir in cheddar, Gruyere, and Parmesan until melted.\n5. Season with mustard powder, paprika, salt, and pepper.\n6. Fold in cooked macaroni.\n7. Transfer to a baking dish. Scatter panko on top.\n8. Grill under high heat for 3-4 minutes until golden and bubbling.' },
    { chef: 'yuki@recipenest.com', title: 'Tonkotsu Ramen', description: 'A rich, milky pork bone broth ramen with chashu pork, soft-boiled marinated eggs, nori, and spring onions. A labour of love worth every minute.', image_url: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600', ingredients: '1kg pork trotters\n500g pork neck bones\n1 onion\n6 garlic cloves\n2 inch ginger\n500g pork belly (for chashu)\nSoy sauce, mirin, sake, sugar\n4 eggs\n400g fresh ramen noodles\nNori sheets, spring onions, bamboo shoots, sesame seeds', instructions: '1. Blanch pork bones in boiling water for 10 minutes. Rinse well.\n2. Simmer bones with onion, garlic, and ginger in 3L water for 10-12 hours until broth is milky white.\n3. For chashu: roll pork belly tightly, braise in soy, mirin, sake, and sugar for 2 hours.\n4. For eggs: soft-boil 6.5 minutes, peel, marinate in soy and mirin overnight.\n5. Strain broth and season with salt.\n6. Cook noodles per packet instructions.\n7. Assemble: ladle hot broth into bowls, add noodles, top with chashu, egg, nori, and spring onions.' },
    { chef: 'yuki@recipenest.com', title: 'Salmon Avocado Sushi Roll', description: 'Fresh salmon and creamy avocado wrapped in seasoned sushi rice and nori. A beginner-friendly roll that tastes like it came from a restaurant.', image_url: 'https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=600', ingredients: '300g sushi rice\n3 tbsp rice vinegar\n1 tbsp sugar\n1 tsp salt\n4 nori sheets\n200g sashimi-grade salmon, sliced\n1 ripe avocado, sliced\n1/2 cucumber, julienned\nSoy sauce, wasabi, pickled ginger to serve', instructions: '1. Cook sushi rice per packet. Mix rice vinegar, sugar, and salt until dissolved. Fold into warm rice.\n2. Place nori shiny-side down on a bamboo mat.\n3. Wet hands and spread a thin, even layer of rice over nori.\n4. Lay salmon, avocado, and cucumber in a line across the centre.\n5. Using the mat, roll tightly away from you, pressing firmly.\n6. Slice with a wet sharp knife into 8 pieces.\n7. Serve with soy sauce, wasabi, and pickled ginger.' },
    { chef: 'sofia@recipenest.com', title: 'Brazilian Churrasco', description: 'Juicy skewered meats seasoned simply with coarse salt and grilled over charcoal. The Brazilian way — bold, smoky, and utterly delicious.', image_url: 'https://images.unsplash.com/photo-1558030006-450675393462?w=600', ingredients: '1kg picanha or sirloin\n1kg chicken thighs\n500g pork sausages\nCoarse rock salt\nChimichurri: parsley, garlic, olive oil, red wine vinegar, chilli flakes, salt', instructions: '1. Cut picanha into thick C-shaped slices and thread onto skewers fat-side out.\n2. Season all meats generously with coarse rock salt just before grilling.\n3. Prepare charcoal grill to high heat.\n4. Grill picanha skewers, turning every 2-3 minutes, for 12-15 minutes for medium.\n5. Grill chicken thighs 6-7 minutes per side until cooked through.\n6. For chimichurri: blend all ingredients and rest 30 minutes.\n7. Slice meats thinly at the table and serve with chimichurri and rice.' },
    { chef: 'sofia@recipenest.com', title: 'Brigadeiros', description: "Brazil's most beloved chocolate truffle — made with just condensed milk, cocoa, and butter, rolled in chocolate sprinkles. Irresistible.", image_url: 'https://images.unsplash.com/photo-1548365328-8c6db3220e4c?w=600', ingredients: '400g sweetened condensed milk\n3 tbsp unsweetened cocoa powder\n1 tbsp unsalted butter\nPinch of salt\nChocolate sprinkles for coating', instructions: '1. Combine condensed milk, cocoa, butter, and salt in a non-stick saucepan.\n2. Cook over medium-low heat, stirring constantly with a spatula.\n3. Cook for 10-15 minutes until mixture thickens and pulls away from the sides.\n4. Pour onto a buttered plate and cool to room temperature.\n5. Butter your hands lightly. Roll mixture into small balls.\n6. Roll each ball in chocolate sprinkles until fully coated.\n7. Refrigerate for 30 minutes before serving.' },
    { chef: 'liam@recipenest.com', title: 'Roasted Butternut Squash Soup', description: 'A silky, warming soup made with oven-roasted butternut squash, caramelised onions, and a hint of nutmeg. Perfect for autumn evenings.', image_url: 'https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?w=600', ingredients: '1 large butternut squash, halved\n2 onions, quartered\n4 garlic cloves\n1L vegetable stock\n200ml coconut milk\n2 tbsp olive oil\n1 tsp ground nutmeg\n1 tsp smoked paprika\nSalt and pepper', instructions: '1. Preheat oven to 200C. Place squash cut-side up on a baking tray with onions and garlic.\n2. Drizzle with olive oil, season with salt and pepper.\n3. Roast for 45 minutes until tender and caramelised.\n4. Scoop squash flesh into a large pot. Squeeze garlic from skins and add with onions.\n5. Pour in stock and bring to a simmer for 10 minutes.\n6. Blend until completely smooth.\n7. Stir in coconut milk, nutmeg, and paprika. Simmer 5 more minutes.\n8. Adjust seasoning and serve.' },
    { chef: 'liam@recipenest.com', title: 'Sourdough Bread', description: 'A crusty, tangy sourdough loaf with an open crumb and chewy texture. Made with just flour, water, salt, and a live starter.', image_url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600', ingredients: '500g strong white bread flour\n375ml lukewarm water\n100g active sourdough starter\n10g fine sea salt', instructions: '1. Mix flour and 350ml water. Rest 1 hour.\n2. Add starter and remaining water. Mix well. Rest 30 minutes.\n3. Add salt. Stretch and fold dough every 30 minutes for 3 hours.\n4. Shape dough into a tight round and place in a floured banneton.\n5. Cover and refrigerate overnight.\n6. Preheat oven to 250C with a Dutch oven inside for 45 minutes.\n7. Turn dough onto parchment, score the top.\n8. Bake covered for 20 minutes, then uncovered for 20-25 minutes until deep brown.\n9. Cool on a wire rack for at least 1 hour before slicing.' },
  ];

  for (const recipeData of recipes) {
    const chefId = chefIds[recipeData.chef];
    if (!chefId) {
      console.warn(`⚠️  Skipping recipe because chef not found: ${recipeData.title}`);
      continue;
    }

    const existing = await Recipe.findOne({ title: recipeData.title, chef_id: chefId });
    if (existing) {
      console.log(`⏭️  Recipe already exists: ${recipeData.title}`);
      continue;
    }

    await Recipe.create({
      chef_id: chefId,
      title: recipeData.title,
      description: recipeData.description,
      image_url: recipeData.image_url,
      ingredients: recipeData.ingredients,
      instructions: recipeData.instructions,
    });
    console.log(`✅ Inserted recipe: ${recipeData.title}`);
  }

  console.log('\n🎉 MongoDB seeding complete!');
  await mongoose.disconnect();
}

setup().catch((err) => {
  console.error('❌ Seeding failed:', err);
  process.exit(1);
});
