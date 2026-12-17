const dogs = [
  { breed: "Hound", photos: 12 },
  { breed: "Poodle", photos: 5 },
  { breed: "Boxer", photos: 20 },
];
console.log(dogs.map((dog) => dog.breed));
console.log(dogs.filter((dog) => dog.photos > 10));
const Findbreed = (breed) => dogs.find((dog) => dog.breed === breed);
console.log(Findbreed("Poodle"));
console.log(Findbreed("Hound"));
const label = (dog) => (dog.photos >= 10 ? "popular" : "not popular");
console.log(label(dogs[0]));
