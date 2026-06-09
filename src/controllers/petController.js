const Pet = require("../models/Pet");
const { clamp, updateWithTime, getPetMood } = require("../utils/petLogic");

const getOrCreatePet = async () => {
  let pet = await Pet.findOne();

  if (!pet) {
    pet = await Pet.create({});
  }

  updateWithTime(pet);
  await pet.save();

  return pet;
};

const showPet = async (req, res) => {
  const pet = await getOrCreatePet();

  res.render("pet", {
    pet,
    mood: getPetMood(pet)
  });
};

const feedPet = async (req, res) => {
  const pet = await getOrCreatePet();

  pet.hunger = clamp(pet.hunger - 5);
  await pet.save();

  res.redirect("/");
};

const petPet = async (req, res) => {
  const pet = await getOrCreatePet();

  pet.happiness = clamp(pet.happiness + 5);
  await pet.save();

  res.redirect("/");
};

const giveCoffee = async (req, res) => {
  const pet = await getOrCreatePet();

  pet.energy = clamp(pet.energy + 10);
  await pet.save();

  res.redirect("/");
};

module.exports = {
  showPet,
  feedPet,
  petPet,
  giveCoffee
};
