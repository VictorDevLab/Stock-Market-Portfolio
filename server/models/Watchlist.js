const mongoose = require("mongoose");

const watchlistSchema = new mongoose.Schema({
  stockId: { type: mongoose.Schema.Types.ObjectId, ref: "Stock" },
  addedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Watchlist", watchlistSchema);
