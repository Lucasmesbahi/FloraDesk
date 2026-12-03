
import { DATA } from "./api.js";
import { renderPlants } from "./render.js";
import { validators } from "./validators.js";

const form = document.getElementById("plant-form");
const nomplant = document.getElementById("plant-nom");
const prixplant = document.getElementById("plant-prix");
const qtsplant = document.getElementById("plant-qts");
const imgplant = document.getElementById("plant-image");

const plants = await DATA();

renderPlants(plants.plants);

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

    console.log("Formulaire valide !");
});
