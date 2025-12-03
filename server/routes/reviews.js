const express = require("express");
const { PrismaClient } = require("@prisma/client");
const router = express.Router();
const prisma = new PrismaClient();
const jwt = require("jsonwebtoken");

// Middleware to authenticate user
const authenticate = (req, res, next) => {
  const token = req.header("Authorization")?.replace("Bearer ", "");
  if (!token)
    return res.status(401).json({ message: "Authentication required" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid token" });
  }
};

// Get reviews for a product
router.get("/product/:productId", async (req, res) => {
  try {
    const reviews = await prisma.review.findMany({
      where: { productId: parseInt(req.params.productId) },
      include: { user: { select: { name: true } } },
      orderBy: { createdAt: "desc" },
    });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: "Error fetching reviews" });
  }
});

// Create a review
router.post("/", authenticate, async (req, res) => {
  try {
    const { productId, rating, comment } = req.body;
    const review = await prisma.review.create({
      data: {
        userId: req.user.id,
        productId: parseInt(productId),
        rating: parseFloat(rating),
        comment,
      },
      include: { user: { select: { name: true } } },
    });
    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ error: "Error creating review" });
  }
});

// Update a review
router.put("/:id", authenticate, async (req, res) => {
  try {
    const reviewId = parseInt(req.params.id);
    const existingReview = await prisma.review.findUnique({
      where: { id: reviewId },
    });

    if (!existingReview) {
      return res.status(404).json({ error: "Review not found" });
    }

    if (existingReview.userId !== req.user.id) {
      return res
        .status(403)
        .json({ error: "Not authorized to update this review" });
    }

    const { rating, comment } = req.body;
    const updatedReview = await prisma.review.update({
      where: { id: reviewId },
      data: { rating: parseFloat(rating), comment },
      include: { user: { select: { name: true } } },
    });
    res.json(updatedReview);
  } catch (error) {
    res.status(500).json({ error: "Error updating review" });
  }
});

// Delete a review
router.delete("/:id", authenticate, async (req, res) => {
  try {
    const reviewId = parseInt(req.params.id);
    const existingReview = await prisma.review.findUnique({
      where: { id: reviewId },
    });

    if (!existingReview) {
      return res.status(404).json({ error: "Review not found" });
    }

    if (existingReview.userId !== req.user.id) {
      return res
        .status(403)
        .json({ error: "Not authorized to delete this review" });
    }

    await prisma.review.delete({ where: { id: reviewId } });
    res.json({ message: "Review deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Error deleting review" });
  }
});

module.exports = router;
