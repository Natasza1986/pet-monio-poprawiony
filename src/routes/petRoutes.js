const express = require("express");
const petController = require("../controllers/petController");

const router = express.Router();

router.get("/", petController.showPet);
router.post("/feed", petController.feedPet);
router.post("/pet", petController.petPet);
router.post("/coffee", petController.giveCoffee);

module.exports = router;
