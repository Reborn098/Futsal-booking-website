const db = require("../db");

exports.getVenues = (req, res) => {
  db.query("SELECT * FROM venues", (err, results) => {
    if (err) return res.status(500).json({ message: "DB error", error: err });
    res.json(results);
  });
};

exports.addVenue = (req, res) => {
  const { name, location, courts } = req.body;
  db.query(
    "INSERT INTO venues (name, location, courts) VALUES (?, ?, ?)",
    [name, location, courts],
    err => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Venue added" });
    }
  );
};