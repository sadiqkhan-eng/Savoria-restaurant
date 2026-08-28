import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting seed...");

  // Create admin user
  const hashedPassword = await bcrypt.hash("admin123", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@savoria.com" },
    update: {},
    create: {
      email: "admin@savoria.com",
      name: "Admin User",
      password: hashedPassword,
      role: "ADMIN",
    },
  });
  console.log("✅ Admin user created:", admin.email);

  // Create test user
  const userPassword = await bcrypt.hash("user123", 12);
  const user = await prisma.user.upsert({
    where: { email: "user@example.com" },
    update: {},
    create: {
      email: "user@example.com",
      name: "Test User",
      password: userPassword,
      role: "USER",
    },
  });
  console.log("✅ Test user created:", user.email);

  // Create categories
  const categories = [
    {
      name: "Pizza",
      slug: "pizza",
      description: "Handcrafted pizzas with fresh ingredients",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800",
    },
    {
      name: "Burgers",
      slug: "burgers",
      description: "Juicy burgers made with premium beef",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
    },
    {
      name: "Pasta",
      slug: "pasta",
      description: "Authentic Italian pasta dishes",
      image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800",
    },
    {
      name: "Drinks",
      slug: "drinks",
      description: "Refreshing beverages and cocktails",
      image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800",
    },
    {
      name: "Desserts",
      slug: "desserts",
      description: "Sweet treats to end your meal",
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800",
    },
    {
      name: "Appetizers",
      slug: "appetizers",
      description: "Start your meal with our delicious appetizers",
      image: "https://images.unsplash.com/photo-1541014741259-de529411b96a?w=800",
    },
  ];

  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: category,
      create: category,
    });
  }
  console.log("✅ Categories created");

  // Get categories for menu items
  const pizzaCategory = await prisma.category.findUnique({ where: { slug: "pizza" } });
  const burgerCategory = await prisma.category.findUnique({ where: { slug: "burgers" } });
  const pastaCategory = await prisma.category.findUnique({ where: { slug: "pasta" } });
  const drinkCategory = await prisma.category.findUnique({ where: { slug: "drinks" } });
  const dessertCategory = await prisma.category.findUnique({ where: { slug: "desserts" } });
  const appetizerCategory = await prisma.category.findUnique({ where: { slug: "appetizers" } });

  // Create menu items
  const menuItems = [
    // Pizzas
    {
      name: "Margherita Pizza",
      slug: "margherita-pizza",
      description: "Classic tomato sauce, fresh mozzarella, basil, and extra virgin olive oil",
      price: 14.99,
      image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800",
      categoryId: pizzaCategory!.id,
      isFeatured: true,
    },
    {
      name: "Pepperoni Pizza",
      slug: "pepperoni-pizza",
      description: "Tomato sauce, mozzarella, and premium pepperoni slices",
      price: 16.99,
      image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800",
      categoryId: pizzaCategory!.id,
      isFeatured: true,
    },
    {
      name: "BBQ Chicken Pizza",
      slug: "bbq-chicken-pizza",
      description: "BBQ sauce, grilled chicken, red onions, and cilantro",
      price: 18.99,
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800",
      categoryId: pizzaCategory!.id,
    },
    {
      name: "Quattro Formaggi",
      slug: "quattro-formaggi",
      description: "Four cheese blend: mozzarella, gorgonzola, parmesan, and fontina",
      price: 17.99,
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800",
      categoryId: pizzaCategory!.id,
    },
    // Burgers
    {
      name: "Classic Cheeseburger",
      slug: "classic-cheeseburger",
      description: "Angus beef patty, cheddar cheese, lettuce, tomato, and special sauce",
      price: 13.99,
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
      categoryId: burgerCategory!.id,
      isFeatured: true,
    },
    {
      name: "Bacon Burger",
      slug: "bacon-burger",
      description: "Beef patty, crispy bacon, swiss cheese, caramelized onions",
      price: 15.99,
      image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=800",
      categoryId: burgerCategory!.id,
    },
    {
      name: "Mushroom Swiss Burger",
      slug: "mushroom-swiss-burger",
      description: "Beef patty, sautéed mushrooms, swiss cheese, garlic aioli",
      price: 15.99,
      image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=800",
      categoryId: burgerCategory!.id,
    },
    {
      name: "Veggie Burger",
      slug: "veggie-burger",
      description: "Plant-based patty, avocado, sprouts, tomato, vegan mayo",
      price: 14.99,
      image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=800",
      categoryId: burgerCategory!.id,
    },
    // Pasta
    {
      name: "Spaghetti Carbonara",
      slug: "spaghetti-carbonara",
      description: "Creamy egg sauce, pancetta, parmesan, black pepper",
      price: 16.99,
      image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800",
      categoryId: pastaCategory!.id,
      isFeatured: true,
    },
    {
      name: "Fettuccine Alfredo",
      slug: "fettuccine-alfredo",
      description: "Rich cream sauce, parmesan, garlic, fresh parsley",
      price: 15.99,
      image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=800",
      categoryId: pastaCategory!.id,
    },
    {
      name: "Penne Arrabbiata",
      slug: "penne-arrabbiata",
      description: "Spicy tomato sauce, garlic, red chili flakes, fresh basil",
      price: 14.99,
      image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800",
      categoryId: pastaCategory!.id,
    },
    {
      name: "Lasagna",
      slug: "lasagna",
      description: "Layers of pasta, meat ragu, béchamel, mozzarella",
      price: 18.99,
      image: "https://images.unsplash.com/photo-1619895092538-128341789043?w=800",
      categoryId: pastaCategory!.id,
    },
    // Drinks
    {
      name: "Fresh Lemonade",
      slug: "fresh-lemonade",
      description: "Freshly squeezed lemons, mint, sparkling water",
      price: 4.99,
      image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=800",
      categoryId: drinkCategory!.id,
    },
    {
      name: "Mango Smoothie",
      slug: "mango-smoothie",
      description: "Fresh mango, yogurt, honey, ice",
      price: 6.99,
      image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=800",
      categoryId: drinkCategory!.id,
    },
    {
      name: "Iced Coffee",
      slug: "iced-coffee",
      description: "Cold brew coffee, milk, vanilla syrup",
      price: 5.99,
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800",
      categoryId: drinkCategory!.id,
    },
    {
      name: "Sparkling Water",
      slug: "sparkling-water",
      description: "Premium sparkling mineral water",
      price: 2.99,
      image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=800",
      categoryId: drinkCategory!.id,
    },
    // Desserts
    {
      name: "Tiramisu",
      slug: "tiramisu",
      description: "Classic Italian dessert with espresso-soaked ladyfingers and mascarpone",
      price: 8.99,
      image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800",
      categoryId: dessertCategory!.id,
      isFeatured: true,
    },
    {
      name: "Chocolate Lava Cake",
      slug: "chocolate-lava-cake",
      description: "Warm chocolate cake with molten center, vanilla ice cream",
      price: 9.99,
      image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=800",
      categoryId: dessertCategory!.id,
    },
    {
      name: "Cheesecake",
      slug: "cheesecake",
      description: "New York style cheesecake with berry compote",
      price: 7.99,
      image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800",
      categoryId: dessertCategory!.id,
    },
    {
      name: "Panna Cotta",
      slug: "panna-cotta",
      description: "Italian cream dessert with caramel sauce",
      price: 7.99,
      image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800",
      categoryId: dessertCategory!.id,
    },
    // Appetizers
    {
      name: "Bruschetta",
      slug: "bruschetta",
      description: "Toasted bread topped with tomatoes, basil, garlic, olive oil",
      price: 8.99,
      image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=800",
      categoryId: appetizerCategory!.id,
    },
    {
      name: "Calamari Fritti",
      slug: "calamari-fritti",
      description: "Crispy fried calamari with marinara sauce",
      price: 12.99,
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800",
      categoryId: appetizerCategory!.id,
    },
    {
      name: "Garlic Bread",
      slug: "garlic-bread",
      description: "Toasted bread with garlic butter and herbs",
      price: 5.99,
      image: "https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?w=800",
      categoryId: appetizerCategory!.id,
    },
    {
      name: "Caprese Salad",
      slug: "caprese-salad",
      description: "Fresh mozzarella, tomatoes, basil, balsamic glaze",
      price: 10.99,
      image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=800",
      categoryId: appetizerCategory!.id,
    },
  ];

  for (const item of menuItems) {
    await prisma.menuItem.upsert({
      where: { slug: item.slug },
      update: item,
      create: item,
    });
  }
  console.log("✅ Menu items created");

  // Create site settings
  await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      restaurantName: "Savoria Restaurant",
      tagline: "Experience Culinary Excellence",
      description: "Welcome to Savoria, where every dish tells a story. We blend traditional recipes with modern techniques to create unforgettable dining experiences.",
      phone: "+1 (555) 123-4567",
      email: "hello@savoria.com",
      address: "123 Gourmet Street, Culinary District, New York, NY 10001",
      openingHours: "Mon-Thu: 11AM-10PM, Fri-Sat: 11AM-11PM, Sun: 12PM-9PM",
      socialFacebook: "https://facebook.com/savoria",
      socialTwitter: "https://twitter.com/savoria",
      socialInstagram: "https://instagram.com/savoria",
    },
  });
  console.log("✅ Site settings created");

  console.log("🎉 Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
