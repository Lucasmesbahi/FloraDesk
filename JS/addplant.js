import { saveplant } from "./api.js";
import { renderPlants } from "./render.js";

export function addPlant(plants, newplant, form) {
    plants.plants.push(newplant);

    saveplant(plants);

    renderPlants(plants.plants);

    form.reset();
}