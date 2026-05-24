const router = require("express").Router();
const AppDataSource = require("../config/data-source");

const productRepo = () =>
  AppDataSource.getRepository("Product");

// GET all products
router.get("/", async (req, res) => {
  const products = await productRepo().find();
  res.json(products);
});

// POST product
router.post("/", async (req, res) => {
  const product = productRepo().create(req.body);
  const result = await productRepo().save(product);
  res.json(result);
});

// new code
router.get("/category/:cat", async (req, res) => {
  try {
    const { cat } = req.params;

    const products = await productRepo().find({
      where: { category: cat },
    });

    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Error filtering products" });
  }
});

module.exports = router;