const express = require("express");
const router = express.Router();

const verifyToken = require("../middlewares/verifyToken");
const {
  addToCart,
  updateToCart,
  getCart,
  removeCart,
} = require("../controllers/cartCantroller");

router.post("/add_to_cart", verifyToken, addToCart);
router.put("/update_to_cart", verifyToken, updateToCart);
router.get("/get_cart", verifyToken, getCart);
router.delete("/remove_cart", verifyToken, removeCart);

module.exports = router;
