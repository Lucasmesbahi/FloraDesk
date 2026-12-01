export function renderPlants(Plants) {
    const plantsContainer = document.getElementById("plants-container")
    const plantsHTML = Plants.map((plant) =>{
        return ` 
          <article data-id="${plant.id}" class="bg-white rounded-lg border border-gray-200 p-3">

                <img 
                    src="${plant.image}" 
                    alt="${plant.name}"
                    class="w-full h-40  rounded-md"
                >

                <div class="p-2">
                    <h3 class="font-bold text-lg mt-2">
                        ${plant.name}
                    </h3>

                    <p class="text-gray-500 text-sm">
                        ${plant.scientificName}
                    </p>


                    <p class="mt-3">
                        Quantity: ${plant.quantity}
                    </p>

                    <p class="mt-1 font-semibold flex justify-end border border-b-emerald-600 rounded-lg bg-emerald-400 pr-2 ">
                        Prix: ${plant.price} DH
                    </p>
                </div>

            </article>

        `
    })
    plantsContainer.innerHTML = plantsHTML.join("")    
}