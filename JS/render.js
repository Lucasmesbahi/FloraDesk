function checkStock(quantity) {
    if (quantity < 6) {
        return `<p class="text-red-600 font-bold mt-2">Stock critique !</p>`;
    }
    else {
        return "";
    }
}

export function renderPlants(Plants) {
    const plantsContainer = document.getElementById("plants-container")
    const plantsHTML = Plants.map((plant) =>{
        return ` 
          <article data-id="${plant.id}" class="bg-white rounded-lg border border-gray-200 p-3">

                <img 
                    src="${plant.image}" 
                    alt="${plant.name}"
                    class="w-full h-40"
                >

                <div class="p-2">
                    <h3 class="font-bold text-lg mt-2">
                        ${plant.name}
                    </h3>

                    <p class="text-gray-500 text-sm">
                        ${plant.category}
                    </p>
                    <p class="text-gray-700 text-sm">
                        Nom scientifique : ${plant.scientificName}
                    </p>

                    <p class="text-gray-700 text-sm">
                        Arrosage : ${plant.watering}
                    </p>

                    <p class="text-gray-700 text-sm">
                        Exposition : ${plant.exposition}
                    </p>

                    <p class="mt-3">
                        Quantity: ${plant.quantity}
                    </p>

                    ${checkStock(plant.quantity)}

                    <p class="mt-1 font-semibold flex justify-end border border-b-emerald-600 rounded-lg bg-emerald-400 pr-2">
                        Prix: ${plant.price} DH
                    </p>
                    <div class="buttons mt-3">
                    <button data-action="edit" class="bg-[#09cd1d] border rounded-lg p-2"> Modifier </button> <button data-action="delete" class="bg-[#e30000] border rounded-lg p-2"> Supprimer </button>
                    </div>
                </div>

            </article>

        `
    })
    plantsContainer.innerHTML = plantsHTML.join("")    
}