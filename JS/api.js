const API = "./data/data.json"

export let splant = []

export function saveplant(splant) {
    localStorage.setItem("splant", JSON.stringify(splant))
}

export async function DATA() {
    const lsdata = localStorage.getItem("splant")

    if (lsdata !== null) {
        splant = JSON.parse(lsdata)
        return splant
    }
    else {
        try {
            const response = await fetch(API)

            if (!response.ok) {
                throw new Error("There is a problem while fetching data !!")
            }

            splant = await response.json()

            saveplant(splant)

            return splant
        }
        catch (error) {
            console.error(error)
            throw error
        }
    }
}