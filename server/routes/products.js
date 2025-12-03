const express = require("express");
const { PrismaClient } = require("@prisma/client");
const router = express.Router();
const prisma = new PrismaClient();
const admin = require("../middleware/admin");

// Get all products
router.get("/", async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || "";
    const category = req.query.category || "";
    const minPrice = parseInt(req.query.minPrice);
    const maxPrice = parseInt(req.query.maxPrice);
    const colors = req.query.colors ? req.query.colors.split(",") : [];
    const sizes = req.query.sizes ? req.query.sizes.split(",") : [];
    const style = req.query.style || "";
    const skip = (page - 1) * limit;

    const where = {
      ...(search
        ? {
            OR: [
              { name: { contains: search } },
              { description: { contains: search } },
            ],
          }
        : {}),
      ...(category ? { category } : {}),
      ...(minPrice || maxPrice
        ? {
            price: {
              ...(minPrice ? { gte: minPrice } : {}),
              ...(maxPrice ? { lte: maxPrice } : {}),
            },
          }
        : {}),
      ...(colors.length > 0
        ? {
            OR: colors.map((color) => ({
              colors: { contains: color },
            })),
          }
        : {}),
      ...(sizes.length > 0
        ? {
            OR: sizes.map((size) => ({
              sizes: { contains: size },
            })),
          }
        : {}),
      ...(style ? { category: { equals: style.toLowerCase() } } : {}),
    };

    const [products, total] = await prisma.$transaction([
      prisma.product.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: "desc" },
      }),
      prisma.product.count({ where }),
    ]);

    res.json({
      data: products,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    res.status(500).json({ error: "Error fetching products" });
  }
});

// Get single product
router.get("/:id", async (req, res) => {
  try {
    const product = await prisma.product.findUnique({
      where: { id: parseInt(req.params.id) },
    });
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: "Error fetching product" });
  }
});

// Create product
router.post("/", admin, async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      originalPrice,
      discount,
      rating,
      image,
      category,
      colors,
      sizes,
    } = req.body;

    const product = await prisma.product.create({
      data: {
        name,
        description,
        price: parseFloat(price),
        originalPrice: originalPrice ? parseFloat(originalPrice) : null,
        discount: discount ? parseInt(discount) : null,
        rating: rating ? parseFloat(rating) : 0,
        image,
        category,
        colors,
        sizes,
      },
    });
    res.status(201).json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error creating product" });
  }
});

// Update product
router.put("/:id", admin, async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      originalPrice,
      discount,
      rating,
      image,
      category,
      colors,
      sizes,
    } = req.body;

    const product = await prisma.product.update({
      where: { id: parseInt(req.params.id) },
      data: {
        name,
        description,
        price: parseFloat(price),
        originalPrice: originalPrice ? parseFloat(originalPrice) : null,
        discount: discount ? parseInt(discount) : null,
        rating: rating ? parseFloat(rating) : undefined,
        image,
        category,
        colors,
        sizes,
      },
    });
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: "Error updating product" });
  }
});

// Delete product
router.delete("/:id", admin, async (req, res) => {
  try {
    await prisma.product.delete({
      where: { id: parseInt(req.params.id) },
    });
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Error deleting product" });
  }
});

module.exports = router;
