// aggiunge il base path di Vite ai percorsi "/images/..." salvati nel database
export default function getImageUrl(image) {
    return `${import.meta.env.BASE_URL}${image.replace(/^\//, "")}`;
}
