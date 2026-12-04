import { addPlant } from "./addplant.js";
import { DATA , saveplant } from "./api.js";
import { renderPlants } from "./render.js";
import { validators } from "./validators.js";

const form = document.getElementById("plant-form");
const nomplant = document.getElementById("plant-nom");
const prixplant = document.getElementById("plant-prix");
const qtsplant = document.getElementById("plant-qts");
const imgplant = document.getElementById("plant-image");
const categoryplant = document.getElementById("plant-category");
const plantsContainer = document.getElementById("plants-container");
const reference = document.getElementById("reference");
const stock = document.getElementById("stock");
const valeurstock = document.getElementById("valeurstock");

const plants = await DATA();

renderPlants(plants.plants);
const category = document.getElementById("plant-category");

const categories = [...new Set(plants.plants.map(plant => plant.category))];

categories.forEach(categ => {
    const option = document.createElement("option");
    option.value = categ;
    option.textContent = categ;
    category.append(option);
});

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const errors = validators(
        nomplant.value,
        qtsplant.value,
        prixplant.value,
        imgplant.value
    );
    document.getElementById("nomerror").textContent = errors.nomError || "";
    document.getElementById("qtserror").textContent = errors.qtsError || "";
    document.getElementById("prixerror").textContent = errors.prixError || "";
    document.getElementById("imageerror").textContent = errors.imageError || "";

    if (Object.keys(errors).length > 0) {
        return;
    }

    const newplant = {
        id: Date.now(),
        name: nomplant.value,
        category: categoryplant.value,
        price: Number(prixplant.value),
        quantity: Number(qtsplant.value),
        image: imgplant.value
    };

    addPlant(plants, newplant, form);
});

plantsContainer.addEventListener("click", (e) => {

    const button = e.target.closest('[data-action="delete"]');

    if (button) {
        const card = button.closest("article");
        const id = card.dataset.id ;

        plants.plants = plants.plants.filter(plant => plant.id !== id);
        console.log("Clicked ID:", id);

        saveplant(plants);
        renderPlants(plants.plants);
    }
});
