const FIRST_NAMES = ["Арагорн", "Леголас", "Гимли", "Гэндальф", "Боромир",
                     "Элария", "Кайлэндра", "Торин", "Финвэ", "Дарий"];
const LAST_NAMES = ["Яростный", "Молчаливый", "Из клана Ворона", "Дальнобойный",
                    "Проклятый", "Светлый", "Пепельный", "Древний"];
const RACES = ["Человек", "Эльф", "Гном", "Орк", "Полурослик", "Ти-флинг"];
const CLASSES = ["Воин", "Маг", "Плут", "Жрец", "Следопыт", "Бард"];
const STAT_NAMES = ["Сила", "Ловкость", "Телосложение", "Интеллект", "Мудрость", "Харизма"];
const BEGINNINGS = ["Родом из деревни у гор,", "Вырос на улицах большого города,",
                    "Был изгнан из родного дома,", "Много лет провёл в странствиях,"];
const ENDINGS = ["но теперь ищет славы и приключений.", "и с тех пор не доверяет незнакомцам.",
                 "и поклялся отомстить обидчикам.", "и нашёл приют у старого наставника."];

function choice(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function generateName() {
    return choice(FIRST_NAMES) + " " + choice(LAST_NAMES);
}

function rollDice(sides) {
    return Math.floor(Math.random() * sides) + 1;
}

function assignStats() {
    const stats = {};
    for (const stat of STAT_NAMES) {
        stats[stat] = rollDice(6) + rollDice(6) + rollDice(6);
    }
    return stats;
}

function calculateModifier(value) {
    return Math.floor((value - 10) / 2);
}

function generateBackstory() {
    return choice(BEGINNINGS) + " " + choice(ENDINGS);
}

function formatCharacterCard(name, race, charClass, stats, backstory) {
    let lines = [];
    lines.push("=".repeat(40));
    lines.push("  ПЕРСОНАЖ: " + name);
    lines.push("  Раса: " + race + "   Класс: " + charClass);
    lines.push("=".repeat(40));
    for (const [stat, value] of Object.entries(stats)) {
        const mod = calculateModifier(value) >= 0 ? "+" + calculateModifier(value) : calculateModifier(value);
        lines.push("  " + stat.padEnd(15) + String(value).padStart(2) + "  (модификатор " + mod + ")");
    }
    lines.push("-".repeat(40));
    lines.push("  История: " + backstory);
    lines.push("=".repeat(40));
    return lines.join("\n");
}

document.getElementById("generate-btn").addEventListener("click", function () {
    const name = generateName();
    const race = choice(RACES);
    const charClass = choice(CLASSES);
    const stats = assignStats();
    const backstory = generateBackstory();
    const card = document.getElementById("card");
    card.textContent = formatCharacterCard(name, race, charClass, stats, backstory);
    card.style.display = "block";
});
