export function updateDashboard(plants) {
    const totalReferences = plants.plants.length;
    const reference = document.getElementById("reference");
    const stock = document.getElementById("stock");
    const valeurstock = document.getElementById("valeurstock");
    const totalStock = plants.plants.reduce((total, plant) => {
        return total + Number(plant.quantity);
    }, 0);

    const totalValue = plants.plants.reduce((total, plant) => {
        return total + ((plant.price) * (plant.quantity));
    }, 0);

    reference.textContent = totalReferences;
    stock.textContent = totalStock;
    valeurstock.textContent = totalValue + " DH";
}
