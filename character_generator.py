import random

FIRST_NAMES = ["Арагорw", "Леголас", "Гимли", "Гэндальф", "Боромир",
               "Элария", "Кайлэндра", "Торин", "Финвэ", "Дарий"]
LAST_NAMES = ["Яростный", "Молчаливый", "Из клана Ворона", "Дальнобойный",
              "Проклятый", "Светлый", "Пепельный", "Древний"]

RACES = ["Человек", "Эльф", "Гном", "Орк", "Полурослик", "Ти-флинг"]
CLASSES = ["Воин", "Маг", "Плут", "Жрец", "Следопыт", "Бард"]

STAT_NAMES = ["Сила", "Ловкость", "Телосложение", "Интеллект", "Мудрость", "Харизма"]

BEGINNINGS = ["Родом из деревни у гор,",
              "Вырос на улицах большого города,",
              "Был изгнан из родного дома,",
              "Много лет провёл в странствиях,"]
ENDINGS = ["но теперь ищет славы и приключений.",
           "и с тех пор не доверяет незнакомцам.",
           "и поклялся отомстить обидчикам.",
           "и нашёл приют у старого наставника."]


def generate_name():
    return f"{random.choice(FIRST_NAMES)} {random.choice(LAST_NAMES)}"


def roll_dice(sides=6):
    return random.randint(1, sides)


def assign_stats():
    stats = {}
    for stat in STAT_NAMES:
        stats[stat] = roll_dice(6) + roll_dice(6) + roll_dice(6)
    return stats


def generate_race():
    return random.choice(RACES)


def generate_class():
    return random.choice(CLASSES)


def calculate_modifier(stat_value):
    return (stat_value - 10) // 2


def generate_backstory():
    return f"{random.choice(BEGINNINGS)} {random.choice(ENDINGS)}"


def format_character_card(name, race, char_class, stats, backstory):
    lines = []
    lines.append("=" * 40)
    lines.append(f"  ПЕРСОНАЖ: {name}")
    lines.append(f"  Раса: {race}   Класс: {char_class}")
    lines.append("=" * 40)
    for stat, value in stats.items():
        lines.append(f"  {stat:<15} {value:>2}  (модификатор {calculate_modifier(value):+d})")
    lines.append("-" * 40)
    lines.append(f"  История: {backstory}")
    lines.append("=" * 40)
    return "\n".join(lines)


def main():
    name = generate_name()
    race = generate_race()
    char_class = generate_class()
    stats = assign_stats()
    backstory = generate_backstory()
    print(format_character_card(name, race, char_class, stats, backstory))


if __name__ == "__main__":
    main()

