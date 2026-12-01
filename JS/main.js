import { DATA } from "./api.js";
import { renderPlants } from "./render.js";

const plants = await DATA();

console.log(plants);

renderPlants(plants.plants);