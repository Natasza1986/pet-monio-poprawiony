const clamp = (value) => Math.max(0, Math.min(100, value));

const updateWithTime = (pet) => {
  const now = new Date();
  const lastUpdate = pet.lastUpdate || now;
  const minutes = Math.floor((now - lastUpdate) / 60000);

  if (minutes <= 0) return;

  pet.hunger = clamp(pet.hunger + 5 * minutes);
  pet.energy = clamp(pet.energy - 10 * minutes);
  pet.happiness = clamp(pet.happiness - 3 * minutes);
  pet.lastUpdate = now;
};

const getPetMood = (pet) => {
  if (pet.energy <= 10) return "tired";
  if (pet.hunger >= 80) return "very_hungry";
  if (pet.hunger >= 60) return "hungry";
  if (pet.happiness <= 20) return "very_sad";
  if (pet.happiness <= 40) return "sad";
  if (pet.happiness >= 80) return "very_happy";
  if (pet.happiness >= 60) return "happy";

  return "neutral";
};

module.exports = {
  clamp,
  updateWithTime,
  getPetMood
};
