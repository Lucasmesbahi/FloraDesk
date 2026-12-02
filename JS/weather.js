
export function validators(nom, qts, prix, image) {
    const nomRegex = /^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ\s'-]{1,39}$/;
    const qtsRegex = /^[1-9]\d*$/;
    const prixRegex = /^\d+([.,]\d{1,2})?$/;
    const imageRegex = /^https?:\/\/.+\.(jpg|jpeg|png|webp|gif)$/i;

    if (!nomRegex.test(nom)) {
        return {
            nomError: "Le nom doit contenir entre 2 et 40 caractères, commencer par une lettre et accepter uniquement les lettres, espaces, tirets et apostrophes."
        };
    }

    if (!qtsRegex.test(String(qts))) {
        return {
            qtsError: "La quantité doit être un nombre entier supérieur à zéro."
        };
    }

    if (!prixRegex.test(String(prix)) || Number(prix) <= 0) {
        return {
            prixError: "Le prix doit être un nombre positif avec maximum 2 décimales."
        };
    }

    if (!imageRegex.test(image)) {
        return {
            imageError: "Veuillez saisir une URL d'image valide (JPG, JPEG, PNG, WEBP ou GIF)."
        };
    }

    return {};
}