const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const unsplashImages = [
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1542272617-08f08630252f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1503342217505-b0815a046baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
];

const categories = ["casual", "formal", "party", "gym"];
const colors = ["Red", "Blue", "Green", "Black", "White", "Yellow", "Orange"];
const sizes = ["Small", "Medium", "Large", "X-Large"];
const adjectives = [
  "Stylish",
  "Comfortable",
  "Elegant",
  "Modern",
  "Classic",
  "Trendy",
  "Vintage",
  "Urban",
];
const nouns = [
  "T-Shirt",
  "Jeans",
  "Dress",
  "Jacket",
  "Hoodie",
  "Sweater",
  "Shorts",
  "Skirt",
];

const getRandomElement = (arr) => arr[Math.floor(Math.random() * arr.length)];
const getRandomInt = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

async function main() {
  console.log("Start seeding...");

  const products = [];

  for (let i = 0; i < 40; i++) {
    const name = `${getRandomElement(adjectives)} ${getRandomElement(nouns)}`;
    const price = getRandomInt(20, 200);
    const originalPrice =
      Math.random() > 0.5 ? price + getRandomInt(10, 50) : null;
    const discount = originalPrice
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : null;

    products.push({
      name,
      description: `This is a ${name.toLowerCase()}. It is very ${getRandomElement(
        adjectives
      ).toLowerCase()} and perfect for ${getRandomElement(categories)} wear.`,
      price: parseFloat(price),
      originalPrice: originalPrice ? parseFloat(originalPrice) : null,
      discount,
      rating: getRandomInt(30, 50) / 10, // 3.0 to 5.0
      image: getRandomElement(unsplashImages),
      category: getRandomElement(categories),
      colors: colors
        .sort(() => 0.5 - Math.random())
        .slice(0, 3)
        .join(","),
      sizes: sizes
        .sort(() => 0.5 - Math.random())
        .slice(0, 3)
        .join(","),
    });
  }

  for (const product of products) {
    await prisma.product.create({
      data: product,
    });
  }

  console.log("Seeding finished.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
