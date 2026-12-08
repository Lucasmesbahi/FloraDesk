export function searchPlants(plants, search) {
    return plants.filter(plant => {
        return plant.name.toLowerCase().includes(search.toLowerCase());
    });
}
