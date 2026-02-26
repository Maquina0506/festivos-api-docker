function getEasterSunday(year) {
    const a = year % 19;
    const b = year % 4;
    const c = year % 7;
    const d = (19 * a + 24) % 30;
    const dias = d + (2 * b + 4 * c + 6 * d + 5) % 7;

    const date = new Date(year, 2, 15);
    date.setDate(date.getDate() + dias + 7);

    return date;
}

function nextMonday(date) {
    const day = date.getDay();
    const result = new Date(date);
    if (day === 1) return result;

    const diff = (day === 0) ? 1 : (8 - day);
    result.setDate(result.getDate() + diff);
    return result;
}

module.exports = {
    getEasterSunday,
    nextMonday
};
