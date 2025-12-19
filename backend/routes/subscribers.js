const router = require("express").Router();
const Subscriber = require("../models/Subscriber");

router.post("/", async (req, res) => {
  res.json(await Subscriber.create(req.body));
});

router.get("/", async (req, res) => {
  res.json(await Subscriber.find());
});

module.exports = router;
