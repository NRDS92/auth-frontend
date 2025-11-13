export function formatDate(dateString) {
    const date = new Date(dateString);
    if(isNaN(date.getTime())){
        return "Invalid Date";
    }
    return date.toLocaleString("en-us", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    });
}