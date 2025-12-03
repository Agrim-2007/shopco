const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function checkUserRole(email) {
  try {
    const user = await prisma.user.findUnique({
      where: { email },
    });
    if (user) {
      console.log(`User found: ${user.email}`);
      console.log(`Role: ${user.role}`);
    } else {
      console.log(`User not found: ${email}`);
    }
  } catch (error) {
    console.error("Error fetching user:", error);
  } finally {
    await prisma.$disconnect();
  }
}

const email = process.argv[2] || "shubhaang.kataruka2024@nst.rishihood.edu.in";
checkUserRole(email);
