const express = require("express");
const router = express.Router();
const Item = require("../models/Item");

// GET all items
router.get("/", async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

// CREATE item
router.post("/", async (req, res) => {
  const newItem = new Item(req.body);
  await newItem.save();
  res.json(await Item.find());
});

// UPDATE item
router.put("/:id", async (req, res) => {
  await Item.findByIdAndUpdate(req.params.id, req.body);
  res.json(await Item.find());
});

// DELETE item
router.delete("/:id", async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);
  res.json(await Item.find());
});

module.exports = router;