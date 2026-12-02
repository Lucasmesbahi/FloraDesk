import { DATA } from "./api.js";
import { renderPlants } from "./render.js";


const plants = await DATA();

renderPlants(plants.plants);
