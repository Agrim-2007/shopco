const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function makeAdmin(email) {
  try {
    const user = await prisma.user.update({
      where: { email },
      data: { role: "admin" },
    });
    console.log(`User ${user.email} is now an admin.`);
  } catch (error) {
    console.error("Error updating user:", error);
  } finally {
    await prisma.$disconnect();
  }
}

// Usage: node make_admin.js <email>
const email = process.argv[2] || "john@example.com";
makeAdmin(email);
