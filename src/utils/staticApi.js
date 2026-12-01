import consoles from "../../backend/database/console.json";
import videogames from "../../backend/database/videogame.json";

// sostituisce le API del backend quando non sono disponibili (es. su GitHub Pages)
const database = { console: consoles, videogame: videogames };

// equivalente di GET /{type}s?category=...
export function getStaticList(type, query = "") {
    const category = new URLSearchParams(query).get("category")?.toLowerCase();
    return database[type].filter(item => !category || item.category.toLowerCase() === category);
}

// equivalente di GET /{type}s/:id
export function getStaticProduct(type, id) {
    const product = database[type]?.find(item => item.id === parseInt(id));
    if (!product) throw new Error(`${type} with id '${id}' not found.`);
    return product;
}
