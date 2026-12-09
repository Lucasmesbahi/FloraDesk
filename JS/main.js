import { addPlant } from "./addplant.js";
import { DATA, saveplant } from "./api.js";
import { renderPlants } from "./render.js";
import { validators } from "./validators.js";
import { updateDashboard } from "./dashboard.js";
import { searchPlants } from "./filter.js";
import "./weather.js";

const form = document.getElementById("plant-form");
const nomplant = document.getElementById("plant-nom");
const prixplant = document.getElementById("plant-prix");
const qtsplant = document.getElementById("plant-qts");
const imgplant = document.getElementById("plant-image");
const categoryplant = document.getElementById("plant-category");
const plantsContainer = document.getElementById("plants-container");
const scientificName = document.getElementById("Sientific");
const expositionplant = document.getElementById("plant-exposition");
const wateringplant = document.getElementById("plant-watering");
const searchInput = document.getElementById("search-plant");
const categoryFilter = document.getElementById("category-filter");
const sortFilter = document.getElementById("sort-filter");

const plants = await DATA();

const category = document.getElementById("plant-category");

const categories = [...new Set(plants.plants.map(plant => plant.category))];

categories.forEach(e => {
    const option = document.createElement("option");
    option.value = e;
    option.textContent = e;
    category.append(option);

    const optionFilter = document.createElement("option");
    optionFilter.value = e;
    optionFilter.textContent = e;
    categoryFilter.append(optionFilter);
});

function displayPlants() {
    const result = searchPlants(
        plants.plants,
        searchInput.value,
        categoryFilter.value
    );

    if (sortFilter.value === "name-asc") {
        result.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sortFilter.value === "name-desc") {
        result.sort((a, b) => b.name.localeCompare(a.name));
    }

    if (sortFilter.value === "price-asc") {
        result.sort((a, b) => Number(a.price) - Number(b.price));
    }

    if (sortFilter.value === "price-desc") {
        result.sort((a, b) => Number(b.price) - Number(a.price));
    }

    renderPlants(result);
}

displayPlants();

searchInput.addEventListener("input", displayPlants);
categoryFilter.addEventListener("change", displayPlants);
sortFilter.addEventListener("change", displayPlants);

let editingId = null;
const submitButton = form.querySelector('button[type="submit"]');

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

    if (editingId !== null) {
        plants.plants = plants.plants.map(plant => {
            if (String(plant.id) === String(editingId)) {
                return {
                    ...plant,
                    name: nomplant.value,
                    scientificName: scientificName.value,
                    category: categoryplant.value,
                    exposition: expositionplant.value,
                    watering: wateringplant.value,
                    price: prixplant.value,
                    quantity: qtsplant.value,
                    image: imgplant.value
                };
                
            }

            return plant;
        });

        saveplant(plants);
        displayPlants();
        updateDashboard(plants);

        editingId = null;
        form.reset();
        submitButton.textContent = "Ajouter";

        return;
    }

    const newplant = {
        id: Date.now(),
        name: nomplant.value,
        scientificName: scientificName.value,
        category: categoryplant.value,
        exposition: expositionplant.value,
        watering: wateringplant.value,
        price: (prixplant.value),
        quantity: (qtsplant.value),
        image: imgplant.value
    };

    addPlant(plants, newplant, form);
    displayPlants();
    updateDashboard(plants);
});

plantsContainer.addEventListener("click", (e) => {

    const deletebutton = e.target.closest('[data-action="delete"]');
    const editButton = e.target.closest('[data-action="edit"]');

    if (editButton) {
        const card = editButton.closest("article");
        const id = card.dataset.id;

        const plantToEdit = plants.plants.find(plant => String(plant.id) === id);

        if (!plantToEdit) return;

        editingId = plantToEdit.id;

        nomplant.value = plantToEdit.name;
        scientificName.value = plantToEdit.scientificName;
        categoryplant.value = plantToEdit.category;
        expositionplant.value = plantToEdit.exposition;
        wateringplant.value = plantToEdit.watering;
        prixplant.value = plantToEdit.price;
        qtsplant.value = plantToEdit.quantity;
        imgplant.value = plantToEdit.image;

        submitButton.textContent = "Modifier";
    }

if (deletebutton) {
    const confirmation = confirm("Voulez-vous vraiment supprimer cette plante ?");

    if (confirmation) {
        const card = deletebutton.closest("article");
        const id = card.dataset.id;

        plants.plants = plants.plants.filter(plant => String(plant.id) !== id);

        saveplant(plants);
        displayPlants();
        updateDashboard(plants);
    }
}
});

updateDashboard(plants);
