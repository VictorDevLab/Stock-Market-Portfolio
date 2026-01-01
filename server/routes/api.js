const express = require("express");
const { Stock, Watchlist } = require("../models");

const router = express.Router();

router.get("/stocks", async (req, res) => {
  try {
    const stocks = await Stock.find();
    res.json(stocks);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.get("/watchlist", async (req, res) => {
  try {
    const list = await Watchlist.find().populate("stockId");
    res.json(list);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.post("/watchlist", async (req, res) => {
  try {
    const { stockId } = req.body;
    const exists = await Watchlist.findOne({ stockId });
    if (exists) return res.json({ message: "Already in watchlist" });
    const item = new Watchlist({ stockId });
    await item.save();
    res.json({ message: "Added to watchlist" });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router;
