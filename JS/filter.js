export function searchPlants(plants, search, category) {
    return plants.filter(plant => {
        const nameMatch = plant.name.toLowerCase().includes(search.toLowerCase());

        const categoryMatch = category === "" || plant.category === category;

        return nameMatch && categoryMatch;
    });
}