const SHORT_DELAY = 200;
const LONG_DELAY = 500;
//console.log(Array.from(document.querySelectorAll('div.infor-iv')).map(el => el.textContent).join('\n'))
//Array.from(document.querySelectorAll('div.PR')).reduce((acc, el) => acc += Number(el.textContent), 0)
const POKEMON_SLOTS = 6;

const FALSE_ATTACK = 'Ложный удар';

const BattleButtons = {
    INVENTORY: 'Инвентарь',
    REPLACE: 'Заменить',
    SURRENDER: 'Сдаться',
    CLOSE: 'Закрыть',
};

const PokemonInfoMenu = {
    MAKE_STARTER: 'Сделать стартовым',
    RENAME: 'Переименовать',
    THROW_AWAY: 'Отпустить',
    WITHOUT_TEAM: 'Без команды'
};

const NURSERY = 'Питомник';
const MY_TEAM = 'Моя команда';
const POKEMON_TEAM = 'Команда покемонов';
const SALESMAN = 'Продавец';
const CASH_REGISTER = 'Касса';

const TIME_PATTERN = /(?:(\d+)\s*ч\.)?\s*(?:(\d+)\s*мин\.)?\s*(?:(\d+)\s*сек\.)?/;

const CONFIRM_BUTTON_SELECTOR = 'button.alertable-ok';
const START_GAME_BUTTON_SELECTOR = 'button#playbtn';
const CHOOSE_CARD_SELECTOR = 'div.choosecard';
const POKEMON_INFO_SELECTOR = 'div.mtp-info';
const POKEMON_IN_TEAM_SELECTOR = 'div.pslot, div.empty-pslot';

const RARE_GIRLS_POKEMON_LIST = ['Абра'];
const RARE_BOYS_POKEMON_LIST = ['Клефейри', 'Вульпикс', 'Ченси', 'Флабебе'];

const RARE_POKEMON_LIST = ['Глайгер', 'Ральтс', 'Риолу', 'Иви', 'Энтей', 'Поригон'];
const STARTER_POKEMON_LIST = [
    'Бульбазавр', 'Чикорита', 'Трикко', 'Тортвиг', 'Снайви', 'Чеспин', 'Роулет', 'Груки', 'Спригатито',
    'Чармандер', 'Синдаквил', 'Торчик', 'Чимчар', 'Тепиг', 'Феннекин', 'Литтен', 'Скорбанни', 'Фуекоко',
    'Сквиртл', 'Тотодайл', 'Мадкип', 'Пиплап', 'Ошавот', 'Фроки', 'Попплио', 'Соббл', 'Кваксли'
];
const QUEST_POKEMON_LIST = ['Вупер'];
const ESCAPED_POKEMON_LIST = [
    'Никит', 'Дарумака', 'Мариани', 'Магби', 'Тирант', 'Крэнидос', 'Хондаур',
    'Дрилбур', 'Кастформ', 'Арктозолт', 'Брамблин', 'Капсакид'
];

const HARD_TO_CATCH_POKEMON_LIST = ['Глайгер', 'Риолу'];

const FALSE_ATTACK_IMMUNE_POKEMON_LIST = ['Гастли', 'Хонтер'];
const TOXIC_ATTACK_IMMUNE_POKEMON_LIST = ['Оддиш'];

const IS_FAIR = false;
const FAIR_LOCATION = 'Ярмарочная площадка';
const FAIR_POKEMON_LIST = [
    'Зигзагун', 'Тэйллоу', 'Гравелер', 'Чатот' , 'Манки', 'Сурскит',
    'Шинкс', 'Люксио', 'Гастродон', 'Венонат', 'Волторб', 'Барбоч', 'Мэджикарп',
    'Скитти', 'Бидрилл',
    'Анноун',
];

const POKEMON_CENTER_NAMES = [
    'Покецентр', 'Больница', FAIR_LOCATION, 'Дикая охота', 'Дорога чемпиона'
];

const SKITTY = {
    name: 'Скитти',
    number: '300',
    attack: 'Двойная пощёчина',
    maxLvl: 15,
    imgName: 'skitty',
}

const BEEDRILL = {
    name: 'Бидрилл',
    number: '015',
    attack: 'Двойное жало',
    imgName: 'beedrill',
}

const SHOOTING_RANGE = {
    name: 'Тир',
    lvl: 36
}

const EVOLVED_POKEMON_NAME = {
    'Пичу': 'Пикачу',
    'Клеффа': 'Клефейри',
    'Игглибафф': 'Джигглипафф',
    'Тогепи': 'Тогэтик',
    'Азурилл': 'Мэрилл',
    'Бадью': 'Розалия',
    'Бунэари': 'Лопанни',
    'Чинглинг': 'Чимечо',
    'Маншлакc': 'Снорлакс',
    'Риолу': 'Лукарио',
    'Вуубат': 'Сваубат',
    'Сваблу': 'Ливанни',
    'Шинкс': 'Люксио' // Для ярмарки
};

const TYPES = {
    Normal: 'Нормальный',
    Fire: 'Огненный',
    Water: 'Водный',
    Electric: 'Электрический',
    Grass: 'Травяной',
    Ice: 'Ледяной',
    Fighting: 'Боевой',
    Poison: 'Ядовитый',
    Ground: 'Земляной',
    Flying: 'Летающий',
    Psychic: 'Психический',
    Bug: 'Насекомый',
    Rock: 'Каменный',
    Ghost: 'Призрачный',
    Dragon: 'Драконий',
    Steel: 'Стальной',
    Dark: 'Тёмный',
    Fairy: 'Волшебный',
}

const TEZOS = [
    {
        'id': 1,
        'name': 'Адемонт',
        'connections': [
            {
                'label': 'Академия Тренеров',
                'targetId': 2
            },
            {
                'label': 'Маршрут 1',
                'targetId': 3
            },
            {
                'label': 'Покецентр',
                'targetId': 53
            },
            {
                'label': 'Покемаркет',
                'targetId': 54
            },
            {
                'label': 'Полицейский участок',
                'targetId': 55
            },
            {
                'label': 'КАНТО',
                'targetId': 0
            }
        ]
    },
    {
        'id': 2,
        'name': 'Академия Тренеров',
        'connections': [
            {
                'label': 'Адемонт',
                'targetId': 1
            },
            {
                'label': 'Тренажёрный зал',
                'targetId': 56
            },
            {
                'label': 'Исследовательская лаборатория',
                'targetId': 57
            }
        ]
    },
    {
        'id': 3,
        'name': 'Маршрут 1',
        'connections': [
            {
                'label': 'Улориа',
                'targetId': 4
            },
            {
                'label': 'Адемонт',
                'targetId': 1
            }
        ]
    },
    {
        'id': 4,
        'name': 'Улориа',
        'connections': [
            {
                'label': 'Маршрут 2',
                'targetId': 5
            },
            {
                'label': 'Цветочная поляна',
                'targetId': 49
            },
            {
                'label': 'Больница',
                'targetId': 50
            },
            {
                'label': 'Покемаркет',
                'targetId': 51
            },
            {
                'label': 'Цветочная лавка «Орхидея»',
                'targetId': 52
            },
            {
                'label': 'Маршрут 1',
                'targetId': 3
            },
            {
                'label': 'Дом коллекционера',
                'targetId': 58
            }
        ]
    },
    {
        'id': 5,
        'name': 'Маршрут 2',
        'connections': [
            {
                'label': 'Маршрут 3',
                'targetId': 6
            },
            {
                'label': 'Улориа',
                'targetId': 4
            }
        ]
    },
    {
        'id': 6,
        'name': 'Маршрут 3',
        'connections': [
            {
                'label': 'Слиндифф',
                'targetId': 7
            },
            {
                'label': 'Маршрут 2',
                'targetId': 5
            }
        ]
    },
    {
        'id': 7,
        'name': 'Слиндифф',
        'connections': [
            {
                'label': 'Маршрут 4',
                'targetId': 8
            },
            {
                'label': 'Озеро Норк',
                'targetId': 45
            },
            {
                'label': 'Покецентр',
                'targetId': 46
            },
            {
                'label': 'Покемаркет',
                'targetId': 47
            },
            {
                'label': 'Мастерская',
                'targetId': 48
            },
            {
                'label': 'Маршрут 3',
                'targetId': 6
            },
            {
                'label': 'Электростанция',
                'targetId': 59
            }
        ]
    },
    {
        'id': 8,
        'name': 'Маршрут 4',
        'connections': [
            {
                'label': 'Долина Бэйт',
                'targetId': 9
            },
            {
                'label': 'Слиндифф',
                'targetId': 7
            }
        ]
    },
    {
        'id': 9,
        'name': 'Долина Бэйт',
        'connections': [
            {
                'label': 'Брувэйл',
                'targetId': 10
            },
            {
                'label': 'Горный склон',
                'targetId': 15
            },
            {
                'label': 'Маршрут 4',
                'targetId': 8
            }
        ]
    },
    {
        'id': 10,
        'name': 'Брувэйл',
        'connections': [
            {
                'label': 'Пещера Брэнси',
                'targetId': 11
            },
            {
                'label': 'Покецентр',
                'targetId': 12
            },
            {
                'label': 'Покемаркет',
                'targetId': 13
            },
            {
                'label': 'Исследовательская лаборатория',
                'targetId': 14
            },
            {
                'label': 'Долина Бэйт',
                'targetId': 9
            },
            {
                'label': 'Пекарня',
                'targetId': 60
            },
            {
                'label': 'Туннель метро',
                'targetId': 61
            }
        ]
    },
    {
        'id': 11,
        'name': 'Пещера Брэнси',
        'connections': [
            {
                'label': 'Брувэйл',
                'targetId': 10
            }
        ]
    },
    {
        'id': 12,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Брувэйл',
                'targetId': 10
            }
        ]
    },
    {
        'id': 13,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Брувэйл',
                'targetId': 10
            }
        ]
    },
    {
        'id': 14,
        'name': 'Исследовательская лаборатория',
        'connections': [
            {
                'label': 'Брувэйл',
                'targetId': 10
            }
        ]
    },
    {
        'id': 15,
        'name': 'Горный склон',
        'connections': [
            {
                'label': 'Гора Зои',
                'targetId': 16
            },
            {
                'label': 'Долина Бэйт',
                'targetId': 9
            }
        ]
    },
    {
        'id': 16,
        'name': 'Гора Зои',
        'connections': [
            {
                'label': 'Горная тропа',
                'targetId': 17
            },
            {
                'label': 'Горный склон',
                'targetId': 15
            }
        ]
    },
    {
        'id': 17,
        'name': 'Горная тропа',
        'connections': [
            {
                'label': 'Слоавэйл',
                'targetId': 18
            },
            {
                'label': 'Гора Зои',
                'targetId': 16
            }
        ]
    },
    {
        'id': 18,
        'name': 'Слоавэйл',
        'connections': [
            {
                'label': 'Мост',
                'targetId': 19
            },
            {
                'label': 'Покецентр',
                'targetId': 43
            },
            {
                'label': 'Мэрия',
                'targetId': 44
            },
            {
                'label': 'Горная тропа',
                'targetId': 17
            },
            {
                'label': 'Торговый квартал',
                'targetId': 62
            },
            {
                'label': 'Призрачный стадион',
                'targetId': 70
            }
        ]
    },
    {
        'id': 19,
        'name': 'Мост',
        'connections': [
            {
                'label': 'Вертон',
                'targetId': 20
            },
            {
                'label': 'Слоавэйл',
                'targetId': 18
            }
        ]
    },
    {
        'id': 20,
        'name': 'Вертон',
        'connections': [
            {
                'label': 'Маршрут 5',
                'targetId': 21
            },
            {
                'label': 'Пляж Хаован',
                'targetId': 39
            },
            {
                'label': 'Покецентр',
                'targetId': 40
            },
            {
                'label': 'Покемаркет',
                'targetId': 41
            },
            {
                'label': 'Парк развлечений «Бао-Бао»',
                'targetId': 42
            },
            {
                'label': 'Мост',
                'targetId': 19
            },
            {
                'label': 'Земляной стадион',
                'targetId': 71
            }
        ]
    },
    {
        'id': 21,
        'name': 'Маршрут 5',
        'connections': [
            {
                'label': 'Маршрут 6',
                'targetId': 22
            },
            {
                'label': 'Вертон',
                'targetId': 20
            }
        ]
    },
    {
        'id': 22,
        'name': 'Маршрут 6',
        'connections': [
            {
                'label': 'Воммар',
                'targetId': 23
            },
            {
                'label': 'Маршрут 7',
                'targetId': 26
            },
            {
                'label': 'Лес Хоуса',
                'targetId': 37
            },
            {
                'label': 'Маршрут 5',
                'targetId': 21
            }
        ]
    },
    {
        'id': 23,
        'name': 'Воммар',
        'connections': [
            {
                'label': 'Покецентр',
                'targetId': 24
            },
            {
                'label': 'Покемаркет',
                'targetId': 25
            },
            {
                'label': 'Маршрут 6',
                'targetId': 22
            },
            {
                'label': 'Аэропорт',
                'targetId': 72
            }
        ]
    },
    {
        'id': 24,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Воммар',
                'targetId': 23
            }
        ]
    },
    {
        'id': 25,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Воммар',
                'targetId': 23
            }
        ]
    },
    {
        'id': 26,
        'name': 'Маршрут 7',
        'connections': [
            {
                'label': 'Маршрут 8',
                'targetId': 27
            },
            {
                'label': 'Извилистая тропа',
                'targetId': 33
            },
            {
                'label': 'Маршрут 6',
                'targetId': 22
            }
        ]
    },
    {
        'id': 27,
        'name': 'Маршрут 8',
        'connections': [
            {
                'label': 'Брилас',
                'targetId': 28
            },
            {
                'label': 'Маршрут 7',
                'targetId': 26
            }
        ]
    },
    {
        'id': 28,
        'name': 'Брилас',
        'connections': [
            {
                'label': 'Покецентр',
                'targetId': 29
            },
            {
                'label': 'Покемаркет',
                'targetId': 30
            },
            {
                'label': 'Причал',
                'targetId': 31
            },
            {
                'label': 'Дом рыбака',
                'targetId': 32
            },
            {
                'label': 'Маршрут 8',
                'targetId': 27
            },
            {
                'label': 'Ядовитый стадион',
                'targetId': 73
            },
            {
                'label': 'Роскошная усадьба',
                'targetId': 74
            }
        ]
    },
    {
        'id': 29,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Брилас',
                'targetId': 28
            }
        ]
    },
    {
        'id': 30,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Брилас',
                'targetId': 28
            }
        ]
    },
    {
        'id': 31,
        'name': 'Причал',
        'connections': [
            {
                'label': 'Брилас',
                'targetId': 28
            }
        ]
    },
    {
        'id': 32,
        'name': 'Дом рыбака',
        'connections': [
            {
                'label': 'Брилас',
                'targetId': 28
            }
        ]
    },
    {
        'id': 33,
        'name': 'Извилистая тропа',
        'connections': [
            {
                'label': 'Залив Бурь',
                'targetId': 34
            },
            {
                'label': 'Маршрут 7',
                'targetId': 26
            }
        ]
    },
    {
        'id': 34,
        'name': 'Залив Бурь',
        'connections': [
            {
                'label': 'Маршрут 9',
                'targetId': 35
            },
            {
                'label': 'Извилистая тропа',
                'targetId': 33
            }
        ]
    },
    {
        'id': 35,
        'name': 'Маршрут 9',
        'connections': [
            {
                'label': 'Горное ущелье',
                'targetId': 36
            },
            {
                'label': 'Залив Бурь',
                'targetId': 34
            }
        ]
    },
    {
        'id': 36,
        'name': 'Горное ущелье',
        'connections': [
            {
                'label': 'Маршрут 9',
                'targetId': 35
            }
        ]
    },
    {
        'id': 37,
        'name': 'Лес Хоуса',
        'connections': [
            {
                'label': 'Побережье Хоуса',
                'targetId': 38
            },
            {
                'label': 'Маршрут 6',
                'targetId': 22
            },
            {
                'label': 'Курган Фей',
                'targetId': 75
            }
        ]
    },
    {
        'id': 38,
        'name': 'Побережье Хоуса',
        'connections': [
            {
                'label': 'Лес Хоуса',
                'targetId': 37
            },
            {
                'label': 'Стальной стадион',
                'targetId': 76
            }
        ]
    },
    {
        'id': 39,
        'name': 'Пляж Хаован',
        'connections': [
            {
                'label': 'Вертон',
                'targetId': 20
            }
        ]
    },
    {
        'id': 40,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Вертон',
                'targetId': 20
            }
        ]
    },
    {
        'id': 41,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Вертон',
                'targetId': 20
            }
        ]
    },
    {
        'id': 42,
        'name': 'Парк развлечений «Бао-Бао»',
        'connections': [
            {
                'label': 'Вертон',
                'targetId': 20
            },
            {
                'label': 'Посетить музей',
                'targetId': 77
            }
        ]
    },
    {
        'id': 43,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Слоавэйл',
                'targetId': 18
            }
        ]
    },
    {
        'id': 44,
        'name': 'Мэрия',
        'connections': [
            {
                'label': 'Слоавэйл',
                'targetId': 18
            }
        ]
    },
    {
        'id': 45,
        'name': 'Озеро Норк',
        'connections': [
            {
                'label': 'Слиндифф',
                'targetId': 7
            }
        ]
    },
    {
        'id': 46,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Слиндифф',
                'targetId': 7
            }
        ]
    },
    {
        'id': 47,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Слиндифф',
                'targetId': 7
            }
        ]
    },
    {
        'id': 48,
        'name': 'Мастерская',
        'connections': [
            {
                'label': 'Слиндифф',
                'targetId': 7
            }
        ]
    },
    {
        'id': 49,
        'name': 'Цветочная поляна',
        'connections': [
            {
                'label': 'Улориа',
                'targetId': 4
            },
            {
                'label': 'Ферма',
            }
        ]
    },
    {
        'id': 50,
        'name': 'Больница',
        'connections': [
            {
                'label': 'Улориа',
                'targetId': 4
            }
        ]
    },
    {
        'id': 51,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Улориа',
                'targetId': 4
            }
        ]
    },
    {
        'id': 52,
        'name': 'Цветочная лавка «Орхидея»',
        'connections': [
            {
                'label': 'Улориа',
                'targetId': 4
            }
        ]
    },
    {
        'id': 53,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Адемонт',
                'targetId': 1
            }
        ]
    },
    {
        'id': 54,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Адемонт',
                'targetId': 1
            }
        ]
    },
    {
        'id': 55,
        'name': 'Полицейский участок',
        'connections': [
            {
                'label': 'Вернуться в  Адемонт',
                'targetId': 1
            }
        ]
    },
    {
        'id': 56,
        'name': 'Тренажёрный зал',
        'connections': [
            {
                'label': 'Академия Тренеров',
                'targetId': 2
            }
        ]
    },
    {
        'id': 57,
        'name': 'Исследовательская лаборатория',
        'connections': [
            {
                'label': 'Академия Тренеров',
                'targetId': 2
            }
        ]
    },
    {
        'id': 58,
        'name': 'Дом коллекционера',
        'connections': [
            {
                'label': 'Улориа',
                'targetId': 4
            }
        ]
    },
    {
        'id': 59,
        'name': 'Электростанция',
        'connections': [
            {
                'label': 'Слиндифф',
                'targetId': 7
            }
        ]
    },
    {
        'id': 60,
        'name': 'Пекарня',
        'connections': [
            {
                'label': 'Брувэйл',
                'targetId': 10
            }
        ]
    },
    {
        'id': 61,
        'name': 'Туннель метро',
        'connections': [
            {
                'label': 'Брувэйл',
                'targetId': 10
            }
        ]
    },
    {
        'id': 62,
        'name': 'Торговый квартал',
        'connections': [
            {
                'label': 'Торговый центр «Карт Кей»',
                'targetId': 63
            },
            {
                'label': 'Магазин сладостей «Хрум»',
                'targetId': 69
            },
            {
                'label': 'Слоавэйл',
                'targetId': 18
            },
            {
                'label': 'Аукционный дом',
                'targetId': 78
            }
        ]
    },
    {
        'id': 63,
        'name': 'Торговый центр «Карт Кей»',
        'connections': [
            {
                'label': 'Лифт',
                'targetId': 64
            },
            {
                'label': 'Второй этаж',
                'targetId': 65
            },
            {
                'label': 'Покемаркет',
                'targetId': 68
            },
            {
                'label': 'Торговый квартал',
                'targetId': 62
            }
        ]
    },
    {
        'id': 64,
        'name': 'Лифт',
        'connections': [
            {
                'label': 'Второй этаж',
                'targetId': 65
            },
            {
                'label': 'Третий этаж',
                'targetId': 66
            },
            {
                'label': 'Четвёртый этаж',
                'targetId': 67
            },
            {
                'label': 'Первый этаж',
                'targetId': 63
            }
        ]
    },
    {
        'id': 65,
        'name': 'Второй этаж',
        'connections': [
            {
                'label': 'Лифт',
                'targetId': 64
            },
            {
                'label': 'Третий этаж',
                'targetId': 66
            },
            {
                'label': 'Первый этаж',
                'targetId': 63
            },
            {
                'label': 'Виталенд',
                'targetId': 79
            }
        ]
    },
    {
        'id': 66,
        'name': 'Третий этаж',
        'connections': [
            {
                'label': 'Лифт',
                'targetId': 64
            },
            {
                'label': 'Четвёртый этаж',
                'targetId': 67
            },
            {
                'label': 'Второй этаж',
                'targetId': 65
            }
        ]
    },
    {
        'id': 67,
        'name': 'Четвёртый этаж',
        'connections': [
            {
                'label': 'Лифт',
                'targetId': 64
            },
            {
                'label': 'Третий этаж',
                'targetId': 66
            }
        ]
    },
    {
        'id': 68,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Первый этаж',
                'targetId': 63
            }
        ]
    },
    {
        'id': 69,
        'name': 'Магазин сладостей «Хрум»',
        'connections': [
            {
                'label': 'Торговый квартал',
                'targetId': 62
            }
        ]
    },
    {
        'id': 70,
        'name': 'Призрачный стадион',
        'connections': [
            {
                'label': 'Слоавэйл',
                'targetId': 18
            }
        ]
    },
    {
        'id': 71,
        'name': 'Земляной стадион',
        'connections': [
            {
                'label': 'Вертон',
                'targetId': 20
            }
        ]
    },
    {
        'id': 72,
        'name': 'Аэропорт',
        'connections': [
            {
                'label': 'Воммар',
                'targetId': 23
            },
            {
                'label': 'Дирижабль',
            }
        ]
    },
    {
        'id': 73,
        'name': 'Ядовитый стадион',
        'connections': [
            {
                'label': 'Брилас',
                'targetId': 28
            }
        ]
    },
    {
        'id': 74,
        'name': 'Ворота Роскошной усадьбы',
        'connections': [
            {
                'label': 'Брилас',
                'targetId': 28
            },
            {
                'label': 'Роскошная усадьба',
                'targetId': 80
            }
        ]
    },
    {
        'id': 75,
        'name': 'Курган Фей',
        'connections': [
            {
                'label': 'Лес Хоуса',
                'targetId': 37
            },
            {
                'label': 'Волшебный стадион',
                'targetId': 81
            }
        ]
    },
    {
        'id': 76,
        'name': 'Стальной стадион',
        'connections': [
            {
                'label': 'Побережье Хоуса',
                'targetId': 38
            }
        ]
    },
    {
        'id': 77,
        'name': 'Музей «Гибели»',
        'connections': [
            {
                'label': 'Выход',
                'targetId': 42
            }
        ]
    },
    {
        'id': 78,
        'name': 'Аукционный дом',
        'connections': [
            {
                'label': 'Торговый квартал',
                'targetId': 62
            }
        ]
    },
    {
        'id': 79,
        'name': 'Виталенд',
        'connections': [
            {
                'label': 'Покинуть',
                'targetId': 65
            }
        ]
    },
    {
        'id': 80,
        'name': 'Роскошная усадьба',
        'connections': [
            {
                'label': 'Брилас',
                'targetId': 28
            }
        ]
    },
    {
        'id': 81,
        'name': 'Волшебный стадион',
        'connections': [
            {
                'label': 'Курган Фей',
                'targetId': 75
            }
        ]
    }
];

const MILEMI = [
    {
        'id': 1,
        'name': 'Икки',
        'connections': [
            {
                'label': 'Горная тропа',
                'targetId': 2
            },
            {
                'label': 'Дорога 1',
                'targetId': 3
            },
            {
                'label': 'Войти в Покецентр',
                'targetId': 4
            },
            {
                'label': 'Войти в Полицейский участок',
                'targetId': 5
            },
            {
                'label': 'Антикварный магазин',
                'targetId': 6
            },
            {
                'label': 'Нормальный стадион',
                'targetId': 7
            },
            {
                'label': 'Аукционный дом',
                'targetId': 8
            },
            {
                'label': 'Аэропорт',
                'targetId': 9
            },
            {
                'label': 'Вход в Мраморный Дворец',
                'targetId': 10
            }
        ]
    },
    {
        'id': 2,
        'name': 'Горная тропа',
        'connections': [
            {
                'label': 'Икки',
                'targetId': 1
            }
        ]
    },
    {
        'id': 3,
        'name': 'Дорога 1',
        'connections': [
            {
                'label': 'Икки',
                'targetId': 1
            },
            {
                'label': 'Хаоли',
                'targetId': 11
            },
            {
                'label': 'Большой холм',
                'targetId': 19
            }
        ]
    },
    {
        'id': 4,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Выйти в Икки',
                'targetId': 1
            }
        ]
    },
    {
        'id': 5,
        'name': 'Полицейский участок',
        'connections': [
            {
                'label': 'Выйти в Икки',
                'targetId': 1
            }
        ]
    },
    {
        'id': 6,
        'name': 'Антикварный магазин',
        'connections': [
            {
                'label': 'Вернуться в  Икки',
                'targetId': 1
            }
        ]
    },
    {
        'id': 7,
        'name': 'Нормальный стадион',
        'connections': [
            {
                'label': 'Икки',
                'targetId': 1
            }
        ]
    },
    {
        'id': 8,
        'name': 'Аукционный дом',
        'connections': [
            {
                'label': 'Икки',
                'targetId': 1
            }
        ]
    },
    {
        'id': 9,
        'name': 'Аэропорт',
        'connections': [
            {
                'label': 'Икки',
                'targetId': 1
            },
            {
                'label': 'Дирижабль',
            }
        ]
    },
    {
        'id': 10,
        'name': 'Вход в Мраморный Дворец',
        'connections': [
            {
                'label': 'Вернуться в Икки',
                'targetId': 1
            }
        ]
    },
    {
        'id': 11,
        'name': 'Хаоли',
        'connections': [
            {
                'label': 'Дорога 2',
                'targetId': 12
            },
            {
                'label': 'Дорога 1',
                'targetId': 3
            },
            {
                'label': 'Войти в Покецентр',
                'targetId': 20
            },
            {
                'label': 'Войти в Покемаркет',
                'targetId': 21
            },
            {
                'label': 'Порт',
                'targetId': 22
            },
            {
                'label': 'Пляж Хано',
                'targetId': 23
            },
            {
                'label': 'Магазин Элито',
            },
            {
                'label': 'Драконий стадион',
                'targetId': 24
            }
        ]
    },
    {
        'id': 12,
        'name': 'Дорога 2',
        'connections': [
            {
                'label': 'Дорога 3',
                'targetId': 13
            },
            {
                'label': 'Пещера Вердант',
                'targetId': 17
            },
            {
                'label': 'Ягодники',
                'targetId': 18
            },
            {
                'label': 'Хаоли',
                'targetId': 11
            }
        ]
    },
    {
        'id': 13,
        'name': 'Дорога 3',
        'connections': [
            {
                'label': 'Жёлтый луг',
                'targetId': 14
            },
            {
                'label': 'Водная пещера',
                'targetId': 15
            },
            {
                'label': 'Дорога 2',
                'targetId': 12
            }
        ]
    },
    {
        'id': 14,
        'name': 'Жёлтый луг',
        'connections': [
            {
                'label': 'Дорога 3',
                'targetId': 13
            }
        ]
    },
    {
        'id': 15,
        'name': 'Водная пещера',
        'connections': [
            {
                'label': 'Залив',
                'targetId': 16
            },
            {
                'label': 'Дорога 3',
                'targetId': 13
            }
        ]
    },
    {
        'id': 16,
        'name': 'Залив',
        'connections': [
            {
                'label': 'Водная пещера',
                'targetId': 15
            }
        ]
    },
    {
        'id': 17,
        'name': 'Пещера Вердант',
        'connections': [
            {
                'label': 'Выйти на Дорогу 2',
                'targetId': 12
            }
        ]
    },
    {
        'id': 18,
        'name': 'Ягодники',
        'connections': [
            {
                'label': 'Дорога 2',
                'targetId': 12
            },
            {
                'label': 'Заросли',
                'targetId': 25
            }
        ]
    },
    {
        'id': 19,
        'name': 'Большой холм',
        'connections': [
            {
                'label': 'Дорога 1',
                'targetId': 3
            }
        ]
    },
    {
        'id': 20,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Выйти в Хаоли',
                'targetId': 11
            }
        ]
    },
    {
        'id': 21,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Выйти в Хаоли',
                'targetId': 11
            }
        ]
    },
    {
        'id': 22,
        'name': 'Порт',
        'connections': [
            {
                'label': 'Вернуться в  Хаоли',
                'targetId': 11
            },
            {
                'label': 'Катер',
            }
        ]
    },
    {
        'id': 23,
        'name': 'Пляж Хано',
        'connections': [
            {
                'label': 'Хаоли',
                'targetId': 11
            },
            {
                'label': 'Палатка исследователей',
                'targetId': 26
            }
        ]
    },
    {
        'id': 24,
        'name': 'Драконий стадион',
        'connections': [
            {
                'label': 'Хаоли',
                'targetId': 11
            }
        ]
    },
    {
        'id': 25,
        'name': 'Заросли',
        'connections': [
            {
                'label': 'Ягодники',
                'targetId': 18
            }
        ]
    },
    {
        'id': 26,
        'name': 'Палатка исследователей',
        'connections': [
            {
                'label': 'Пляж Хано',
                'targetId': 23
            },
            {
                'label': 'Исследовательский катер',
            }
        ]
    }
];

const ULAULA = [
    {
        'id': 1,
        'name': 'Мали',
        'connections': [
            {
                'label': 'Сад',
                'targetId': 2
            },
            {
                'label': 'Дорога 10',
                'targetId': 3
            },
            {
                'label': 'Дорога 11',
                'targetId': 5
            },
            {
                'label': 'Войти в Покецентр',
                'targetId': 6
            },
            {
                'label': 'Войти в Покемаркет',
                'targetId': 7
            },
            {
                'label': 'Аукционный дом',
                'targetId': 8
            },
            {
                'label': 'Электрический стадион',
                'targetId': 9
            }
        ]
    },
    {
        'id': 2,
        'name': 'Сад',
        'connections': [
            {
                'label': 'Мали',
                'targetId': 1
            }
        ]
    },
    {
        'id': 3,
        'name': 'Дорога 10',
        'connections': [
            {
                'label': 'Гора Хокулани',
                'targetId': 4
            },
            {
                'label': 'Мали',
                'targetId': 1
            }
        ]
    },
    {
        'id': 4,
        'name': 'Гора Хокулани',
        'connections': [
            {
                'label': 'Дорога 10',
                'targetId': 3
            }
        ]
    },
    {
        'id': 5,
        'name': 'Дорога 11',
        'connections': [
            {
                'label': 'Мали',
                'targetId': 1
            },
            {
                'label': 'Дорога 12',
                'targetId': 10
            }
        ]
    },
    {
        'id': 6,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Выйти в Мали',
                'targetId': 1
            }
        ]
    },
    {
        'id': 7,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Выйти в Мали',
                'targetId': 1
            }
        ]
    },
    {
        'id': 8,
        'name': 'Аукционный дом',
        'connections': [
            {
                'label': 'Мали',
                'targetId': 1
            }
        ]
    },
    {
        'id': 9,
        'name': 'Электрический стадион',
        'connections': [
            {
                'label': 'Мали',
                'targetId': 1
            }
        ]
    },
    {
        'id': 10,
        'name': 'Дорога 12',
        'connections': [
            {
                'label': 'Румяная гора',
                'targetId': 11
            },
            {
                'label': 'Дорога 11',
                'targetId': 5
            },
            {
                'label': 'Дорога 13',
                'targetId': 12
            },
            {
                'label': 'Уединенный берег',
                'targetId': 14
            }
        ]
    },
    {
        'id': 11,
        'name': 'Румяная гора',
        'connections': [
            {
                'label': 'Дорога 12',
                'targetId': 10
            }
        ]
    },
    {
        'id': 12,
        'name': 'Дорога 13',
        'connections': [
            {
                'label': 'Пустыня',
                'targetId': 13
            },
            {
                'label': 'Дорога 12',
                'targetId': 10
            },
            {
                'label': 'Остатки деревни',
                'targetId': 15
            }
        ]
    },
    {
        'id': 13,
        'name': 'Пустыня',
        'connections': [
            {
                'label': 'Дорога 13',
                'targetId': 12
            }
        ]
    },
    {
        'id': 14,
        'name': 'Уединенный берег',
        'connections': [
            {
                'label': 'Дорога 12',
                'targetId': 10
            },
            {
                'label': 'Катер',
            },
            {
                'label': 'Водный стадион',
                'targetId': 22
            }
        ]
    },
    {
        'id': 15,
        'name': 'Остатки деревни',
        'connections': [
            {
                'label': 'Гора Ланакила',
                'targetId': 16
            },
            {
                'label': 'Дорога 13',
                'targetId': 12
            },
            {
                'label': 'Дорога 14',
                'targetId': 23
            }
        ]
    },
    {
        'id': 16,
        'name': 'Гора Ланакила',
        'connections': [
            {
                'label': 'Дорога 15',
                'targetId': 17
            },
            {
                'label': 'Остатки деревни',
                'targetId': 15
            }
        ]
    },
    {
        'id': 17,
        'name': 'Дорога 15',
        'connections': [
            {
                'label': 'Дорога 16',
                'targetId': 18
            },
            {
                'label': 'Гора Ланакила',
                'targetId': 16
            }
        ]
    },
    {
        'id': 18,
        'name': 'Дорога 16',
        'connections': [
            {
                'label': 'Небольшой луг',
                'targetId': 19
            },
            {
                'label': 'Дорога 15',
                'targetId': 17
            }
        ]
    },
    {
        'id': 19,
        'name': 'Небольшой луг',
        'connections': [
            {
                'label': 'Дорога 17',
                'targetId': 20
            },
            {
                'label': 'Озеро',
                'targetId': 21
            },
            {
                'label': 'Дорога 16',
                'targetId': 18
            }
        ]
    },
    {
        'id': 20,
        'name': 'Дорога 17',
        'connections': [
            {
                'label': 'Небольшой луг',
                'targetId': 19
            }
        ]
    },
    {
        'id': 21,
        'name': 'Озеро',
        'connections': [
            {
                'label': 'Небольшой луг',
                'targetId': 19
            }
        ]
    },
    {
        'id': 22,
        'name': 'Водный стадион',
        'connections': [
            {
                'label': 'Уединенный берег',
                'targetId': 14
            }
        ]
    },
    {
        'id': 23,
        'name': 'Дорога 14',
        'connections': [
            {
                'label': 'Остатки деревни',
                'targetId': 15
            },
            {
                'label': 'Войти в Старый покемаркет',
                'targetId': 24
            }
        ]
    },
    {
        'id': 24,
        'name': 'Старый покемаркет',
        'connections': [
            {
                'label': 'Выйти на Дорогу 14',
                'targetId': 23
            }
        ]
    }
];

const KANTO = [
    {
        'id': 1,
        'name': 'Алабастия',
        'connections': [
            {
                'label': 'Лаборатория профессора Оука',
                'targetId': 2
            },
            {
                'label': 'Дом',
                'targetId': 3
            },
            {
                'label': 'Покецентр',
                'targetId': 5
            },
            {
                'label': 'Покемаркет',
                'targetId': 6
            },
            {
                'label': 'Маршрут 1',
                'targetId': 7
            },
            {
                'label': 'Старый причал',
                'targetId': 11
            },
            {
                'label': 'ТЕЗОС',
                'targetId': 0
            }
        ]
    },
    {
        'id': 2,
        'name': 'Лаборатория профессора Оука',
        'connections': [
            {
                'label': 'Алабастия',
                'targetId': 1
            }
        ]
    },
    {
        'id': 3,
        'name': 'Дом',
        'connections': [
            {
                'label': 'Спальня',
                'targetId': 4
            },
            {
                'label': 'Алабастия',
                'targetId': 1
            }
        ]
    },
    {
        'id': 4,
        'name': 'Спальня',
        'connections': [
            {
                'label': 'Спуститься вниз',
                'targetId': 3
            }
        ]
    },
    {
        'id': 5,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Алабастия',
                'targetId': 1
            }
        ]
    },
    {
        'id': 6,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Алабастия',
                'targetId': 1
            }
        ]
    },
    {
        'id': 7,
        'name': 'Маршрут 1',
        'connections': [
            {
                'label': 'Виридиан',
                'targetId': 8
            },
            {
                'label': 'Алабастия',
                'targetId': 1
            }
        ]
    },
    {
        'id': 8,
        'name': 'Виридиан',
        'connections': [
            {
                'label': 'Маршрут 2',
                'targetId': 9
            },
            {
                'label': 'Маршрут 22',
                'targetId': 10
            },
            {
                'label': 'Маршрут 1',
                'targetId': 7
            },
            {
                'label': 'Академия',
                'targetId': 12
            },
            {
                'label': 'Покецентр',
                'targetId': 13
            },
            {
                'label': 'Покемаркет',
                'targetId': 14
            },
            {
                'label': 'Пруд',
                'targetId': 15
            },
            {
                'label': 'Ворота школы',
                'targetId': 68
            }
        ]
    },
    {
        'id': 9,
        'name': 'Маршрут 2',
        'connections': [
            {
                'label': 'Виридиан',
                'targetId': 8
            },
            {
                'label': 'Лесная низина',
                'targetId': 16
            }
        ]
    },
    {
        'id': 10,
        'name': 'Маршрут 22',
        'connections': [
            {
                'label': 'Виридиан',
                'targetId': 8
            },
            {
                'label': 'Пропускной пункт',
                'targetId': 0
            }
        ]
    },
    {
        'id': 11,
        'name': 'Старый причал',
        'connections': [
            {
                'label': 'Алабастия',
                'targetId': 1
            }
        ]
    },
    {
        'id': 12,
        'name': 'Академия',
        'connections': [
            {
                'label': 'Виридиан',
                'targetId': 8
            }
        ]
    },
    {
        'id': 13,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Виридиан',
                'targetId': 8
            }
        ]
    },
    {
        'id': 14,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Виридиан',
                'targetId': 8
            }
        ]
    },
    {
        'id': 15,
        'name': 'Пруд',
        'connections': [
            {
                'label': 'Виридиан',
                'targetId': 8
            }
        ]
    },
    {
        'id': 16,
        'name': 'Лесная низина',
        'connections': [
            {
                'label': 'Маршрут 2',
                'targetId': 9
            },
            {
                'label': 'Заросли',
                'targetId': 17
            },
            {
                'label': 'Благоуханные деревья',
                'targetId': 18
            }
        ]
    },
    {
        'id': 17,
        'name': 'Заросли',
        'connections': [
            {
                'label': 'Лесная низина',
                'targetId': 16
            },
            {
                'label': 'Зелёные уступы',
                'targetId': 19
            }
        ]
    },
    {
        'id': 18,
        'name': 'Благоуханные деревья',
        'connections': [
            {
                'label': 'Лесная низина',
                'targetId': 16
            },
            {
                'label': 'Светлая поляна',
                'targetId': 20
            },
            {
                'label': 'Зелёные уступы',
                'targetId': 21
            }
        ]
    },
    {
        'id': 19,
        'name': 'Зелёный уступ [2]',
        'connections': [
            {
                'label': 'Спуск',
                'targetId': 18
            }
        ]
    },
    {
        'id': 20,
        'name': 'Светлая поляна',
        'connections': [
            {
                'label': 'Благоуханные деревья',
                'targetId': 18
            },
            {
                'label': 'Лесная тропа',
                'targetId': 22
            },
            {
                'label': 'Маршрут 2',
                'targetId': 23
            }
        ]
    },
    {
        'id': 21,
        'name': 'Зелёный уступ [3]',
        'connections': [
            {
                'label': 'Спуск',
                'targetId': 20
            }
        ]
    },
    {
        'id': 22,
        'name': 'Лесная тропа',
        'connections': [
            {
                'label': 'Светлая поляна',
                'targetId': 20
            },
            {
                'label': 'Зелёные уступы',
                'targetId': 21
            },
            {
                'label': 'Гуща леса',
                'targetId': 32
            }
        ]
    },
    {
        'id': 23,
        'name': 'Маршрут 2',
        'connections': [
            {
                'label': 'Пьютер',
                'targetId': 24
            },
            {
                'label': 'Лесная тропа',
                'targetId': 22
            },
            {
                'label': 'Просека',
                'targetId': 67
            }
        ]
    },
    {
        'id': 24,
        'name': 'Пьютер',
        'connections': [
            {
                'label': 'Маршрут 3',
                'targetId': 25
            },
            {
                'label': 'Маршрут 2',
                'targetId': 23
            },
            {
                'label': 'Больница',
                'targetId': 33
            },
            {
                'label': 'Полицейский участок',
                'targetId': 34
            },
            {
                'label': 'Музей истории',
                'targetId': 35
            },
            {
                'label': 'Тренировочная зона',
                'targetId': 36
            }
        ]
    },
    {
        'id': 25,
        'name': 'Маршрут 3',
        'connections': [
            {
                'label': 'Лунная гора',
                'targetId': 26
            },
            {
                'label': 'Пьютер',
                'targetId': 24
            }
        ]
    },
    {
        'id': 26,
        'name': 'Лунная гора',
        'connections': [
            {
                'label': 'Маршрут 4',
                'targetId': 27
            },
            {
                'label': 'Маршрут 3',
                'targetId': 25
            }
        ]
    },
    {
        'id': 27,
        'name': 'Маршрут 4',
        'connections': [
            {
                'label': 'Церулин',
                'targetId': 28
            },
            {
                'label': 'Лунная гора',
                'targetId': 26
            }
        ]
    },
    {
        'id': 28,
        'name': 'Церулин',
        'connections': [
            {
                'label': 'Мост',
                'targetId': 29
            },
            {
                'label': 'Маршрут 4',
                'targetId': 27
            },
            {
                'label': 'Маршрут 9',
                'targetId': 37
            },
            {
                'label': 'Маршрут 5',
                'targetId': 38
            },
            {
                'label': 'Веломагазин',
                'targetId': 39
            },
            {
                'label': 'Общественный бассейн',
                'targetId': 40
            },
            {
                'label': 'Покецентр',
                'targetId': 41
            },
            {
                'label': 'Покемаркет',
                'targetId': 42
            },
            {
                'label': 'Дом 6',
                'targetId': 43
            },
            {
                'label': 'Аукционный дом',
                'targetId': 44
            }
        ]
    },
    {
        'id': 29,
        'name': 'Мост',
        'connections': [
            {
                'label': 'Маршрут 24',
                'targetId': 30
            },
            {
                'label': 'Церулин',
                'targetId': 28
            }
        ]
    },
    {
        'id': 30,
        'name': 'Маршрут 24',
        'connections': [
            {
                'label': 'Маршрут 25',
                'targetId': 31
            },
            {
                'label': 'Мост',
                'targetId': 29
            }
        ]
    },
    {
        'id': 31,
        'name': 'Маршрут 25',
        'connections': [
            {
                'label': 'Маршрут 24',
                'targetId': 30
            },
            {
                'label': 'Дом ветерана',
                'targetId': 45
            }
        ]
    },
    {
        'id': 32,
        'name': 'Гуща леса',
        'connections': [
            {
                'label': 'Лесная низина',
                'targetId': 16
            },
            {
                'label': 'Подземный лаз',
                'targetId': 46
            }
        ]
    },
    {
        'id': 33,
        'name': 'Больница',
        'connections': [
            {
                'label': 'Пьютер',
                'targetId': 24
            }
        ]
    },
    {
        'id': 34,
        'name': 'Полицейский участок',
        'connections': [
            {
                'label': 'Пьютер',
                'targetId': 24
            },
            {
                'label': 'Тюрьма'
            }
        ]
    },
    {
        'id': 35,
        'name': 'Музей истории',
        'connections': [
            {
                'label': 'Пьютер',
                'targetId': 24
            }
        ]
    },
    {
        'id': 36,
        'name': 'Тренировочная зона',
        'connections': [
            {
                'label': 'Пьютер',
                'targetId': 24
            }
        ]
    },
    {
        'id': 37,
        'name': 'Маршрут 9',
        'connections': [
            {
                'label': 'Церулин',
                'targetId': 28
            },
            {
                'label': 'Маршрут 10',
                'targetId': 47
            }
        ]
    },
    {
        'id': 38,
        'name': 'Маршрут 5',
        'connections': [
            {
                'label': 'Церулин',
                'targetId': 28
            },
            {
                'label': 'Саффрон',
                'targetId': 0
            },
            {
                'label': 'Ясли-сад',
                'targetId': 48
            }
        ]
    },
    {
        'id': 39,
        'name': 'Веломагазин',
        'connections': [
            {
                'label': 'Церулин',
                'targetId': 28
            }
        ]
    },
    {
        'id': 40,
        'name': 'Общественный бассейн',
        'connections': [
            {
                'label': 'Церулин',
                'targetId': 28
            }
        ]
    },
    {
        'id': 41,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Церулин',
                'targetId': 28
            }
        ]
    },
    {
        'id': 42,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Церулин',
                'targetId': 28
            }
        ]
    },
    {
        'id': 43,
        'name': 'Дом 6',
        'connections': [
            {
                'label': 'Церулин',
                'targetId': 28
            }
        ]
    },
    {
        'id': 44,
        'name': 'Аукционный дом',
        'connections': [
            {
                'label': 'Церулин',
                'targetId': 28
            }
        ]
    },
    {
        'id': 45,
        'name': 'Дом ветерана',
        'connections': [
            {
                'label': 'Маршрут 25',
                'targetId': 31
            }
        ]
    },
    {
        'id': 46,
        'name': 'Подземный лаз',
        'connections': [
            {
                'label': 'Гуща леса',
                'targetId': 32
            }
        ]
    },
    {
        'id': 47,
        'name': 'Маршрут 10',
        'connections': [
            {
                'label': 'Маршрут 9',
                'targetId': 37
            },
            {
                'label': 'Скальный туннель',
                'targetId': 49
            }
        ]
    },
    {
        'id': 48,
        'name': 'Ясли-сад',
        'connections': [
            {
                'label': 'Маршрут 5',
                'targetId': 38
            }
        ]
    },
    {
        'id': 49,
        'name': 'Скальный туннель',
        'connections': [
            {
                'label': 'Маршрут 10',
                'targetId': 47
            },
            {
                'label': 'Городское кладбище',
                'targetId': 50
            },
            {
                'label': 'Лавендер',
                'targetId': 52
            }
        ]
    },
    {
        'id': 50,
        'name': 'Городское кладбище',
        'connections': [
            {
                'label': 'Заброшенная радиобашня',
                'targetId': 51
            },
            {
                'label': 'Скальный туннель',
                'targetId': 49
            }
        ]
    },
    {
        'id': 51,
        'name': 'Заброшенная радиобашня',
        'connections': [
            {
                'label': 'Городское кладбище',
                'targetId': 50
            }
        ]
    },
    {
        'id': 52,
        'name': 'Лавендер',
        'connections': [
            {
                'label': 'Маршрут 8',
                'targetId': 53
            },
            {
                'label': 'Маршрут 10',
                'targetId': 47
            },
            {
                'label': 'Маршрут 12',
                'targetId': 54
            },
            {
                'label': 'Покецентр',
                'targetId': 55
            },
            {
                'label': 'Покемаркет',
                'targetId': 56
            },
            {
                'label': 'Пекарня',
                'targetId': 70
            },
            {
                'label': 'Полицейский участок',
                'targetId': 57
            }
        ]
    },
    {
        'id': 53,
        'name': 'Маршрут 8',
        'connections': [
            {
                'label': 'Лавендер',
                'targetId': 52
            },
            {
                'label': 'Саффрон',
                'targetId': 0
            }
        ]
    },
    {
        'id': 54,
        'name': 'Маршрут 12',
        'connections': [
            {
                'label': 'Лавендер',
                'targetId': 52
            },
            {
                'label': 'Маршрут 11',
                'targetId': 0
            },
            {
                'label': 'Маршрут 13',
                'targetId': 58
            }
        ]
    },
    {
        'id': 55,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Лавендер',
                'targetId': 52
            }
        ]
    },
    {
        'id': 56,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Лавендер',
                'targetId': 52
            }
        ]
    },
    {
        'id': 57,
        'name': 'Полицейский участок',
        'connections': [
            {
                'label': 'Лавендер',
                'targetId': 52
            }
        ]
    },
    {
        'id': 58,
        'name': 'Маршрут 13',
        'connections': [
            {
                'label': 'Маршрут 12',
                'targetId': 54
            },
            {
                'label': 'Маршрут 14',
                'targetId': 59
            }
        ]
    },
    {
        'id': 59,
        'name': 'Маршрут 14',
        'connections': [
            {
                'label': 'Маршрут 13',
                'targetId': 58
            },
            {
                'label': 'Маршрут 15',
                'targetId': 60
            }
        ]
    },
    {
        'id': 60,
        'name': 'Маршрут 15',
        'connections': [
            {
                'label': 'Маршрут 14',
                'targetId': 59
            },
            {
                'label': 'Фуксия',
                'targetId': 61
            }
        ]
    },
    {
        'id': 61,
        'name': 'Фуксия',
        'connections': [
            {
                'label': 'Маршрут 15',
                'targetId': 60
            },
            {
                'label': 'Маршрут 18',
                'targetId': 62
            },
            {
                'label': 'Маршрут 19',
                'targetId': 63
            },
            {
                'label': 'Заповедник',
                'targetId': 64
            },
            {
                'label': 'Покемаркет',
                'targetId': 65
            },
            {
                'label': 'Покецентр',
                'targetId': 66
            }
        ]
    },
    {
        'id': 62,
        'name': 'Маршрут 18',
        'connections': [
            {
                'label': 'Фуксия',
                'targetId': 61
            },
            {
                'label': 'Велосипедная дорожка',
                'targetId': 0
            }
        ]
    },
    {
        'id': 63,
        'name': 'Маршрут 19',
        'connections': [
            {
                'label': 'Фуксия',
                'targetId': 61
            }
        ]
    },
    {
        'id': 64,
        'name': 'Заповедник',
        'connections': [
            {
                'label': 'Фуксия',
                'targetId': 61
            }
        ]
    },
    {
        'id': 65,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Фуксия',
                'targetId': 61
            }
        ]
    },
    {
        'id': 66,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Фуксия',
                'targetId': 61
            }
        ]
    },
    {
        'id': 67,
        'name': 'Просека',
        'connections': [
            {
                'label': 'В сторону Пьютера',
                'targetId': 23
            },
            {
                'label': 'В сторону Виридиана',
                'targetId': 9
            },
            {
                'label': 'Пещера Диглетов',
                'targetId': 71
            },
            {
                'label': 'Подземный лаз',
                'targetId': 72
            }
        ]
    },
    {
        'id': 68,
        'name': 'Ворота школы',
        'connections': [
            {
                'label': 'Вход в школу',
                'targetId': 69
            },
            {
                'label': 'Виридиан',
                'targetId': 8
            }
        ]
    },
    {
        'id': 69,
        'name': 'Вход в школу',
        'connections': [
            {
                'label': 'Ворота школы',
                'targetId': 68
            },
            {
                'label': 'Главный холл',
                'targetId': 75
            }
        ]
    },
    {
        'id': 70,
        'name': 'Пекарня',
        'connections': [
            {
                'label': 'Лавендер',
                'targetId': 52
            }
        ]
    },
    {
        'id': 71,
        'name': 'Пещера Диглетов',
        'connections': [
            {
                'label': 'Маршрут 2',
                'targetId': 9
            },
            {
                'label': 'Маршрут 11',
                'targetId': 72
            }
        ]
    },
    {
        'id': 72,
        'name': 'Маршрут 11',
        'connections': [
            {
                'label': 'Маршрут 12',
                'targetId': 72
            },
            {
                'label': 'Вермилион',
                'targetId': 73
            },
            {
                'label': 'Пещера Диглетов',
                'targetId': 71
            },
            {
                'label': 'Подземный лаз',
                'targetId': 67
            }
        ]
    },
    {
        'id': 73,
        'name': 'Вермилион',
        'connections': [
            {
                'label': 'Маршрут 6',
                'targetId': 74
            },
            {
                'label': 'Маршрут 11',
                'targetId': 72
            },
            {
                'label': 'Покемаркет',
                'targetId': 76
            },
            {
                'label': 'Покецентр',
                'targetId': 77
            },
            {
                'label': 'Порт',
                'targetId': 78
            }
        ]
    },
    {
        'id': 74,
        'name': 'Маршрут 6',
        'connections': [
            {
                'label': 'Саффрон',
                'targetId': 74
            },
            {
                'label': 'Вермилион',
                'targetId': 73
            }
        ]
    },
    {
        'id': 75,
        'name': 'Главный холл',
        'connections': [
            {
                'label': 'Выход',
                'targetId': 69
            },
            {
                'label': 'Кабинет Директора',
                'targetId': 84
            },
            {
                'label': 'Лаборатория',
                'targetId': 79
            },
            {
                'label': 'Спортзал',
                'targetId': 80
            }
        ]
    },
    {
        'id': 76,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Вермилион',
                'targetId': 73
            }
        ]
    },
    {
        'id': 77,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Вермилион',
                'targetId': 73
            }
        ]
    },
    {
        'id': 78,
        'name': 'Порт',
        'connections': [
            {
                'label': 'Вермилион',
                'targetId': 73
            }
        ]
    },
    {
        'id': 79,
        'name': 'Лаборатория',
        'connections': [
            {
                'label': 'Главный холл',
                'targetId': 75
            }
        ]
    },
    {
        'id': 80,
        'name': 'Спортзал',
        'connections': [
            {
                'label': 'Главный холл',
                'targetId': 75
            },
            {
                'label': 'Выход на улицу',
                'targetId': 81
            }
        ]
    },
    {
        'id': 81,
        'name': 'Выход на улицу',
        'connections': [
            {
                'label': 'Спортзал',
                'targetId': 80
            },
            {
                'label': 'Оранжерея',
                'targetId': 82
            }
        ]
    },
    {
        'id': 82,
        'name': 'Оранжерея',
        'connections': [
            {
                'label': 'Выход на улицу',
                'targetId': 81
            },
            {
                'label': 'Бассейн',
                'targetId': 85
            },
            {
                'label': 'Ботанический сад',
                'targetId': 83
            }
        ]
    },
    {
        'id': 83,
        'name': 'Ботанический сад',
        'connections': [
            {
                'label': 'Оранжерея',
                'targetId': 82
            }
        ]
    },
    {
        'id': 84,
        'name': 'Кабинет Директора',
        'connections': [
            {
                'label': 'Главный холл',
                'targetId': 75
            }
        ]
    },
    {
        'id': 85,
        'name': 'Бассейн',
        'connections': [
            {
                'label': 'Оранжерея',
                'targetId': 82
            }
        ]
    },
];

const STONE = [
    {
        'id': 1,
        'name': 'Деревня Олос',
        'connections': [
            {
                'label': 'Набережная',
                'targetId': 2
            },
            {
                'label': 'Травянистая тропа',
                'targetId': 3
            },
            {
                'label': 'Покецентр',
                'targetId': 4
            },
            {
                'label': 'Покемаркет',
                'targetId': 5
            },
            {
                'label': 'Тенистая тропа',
                'targetId': 6
            },
            {
                'label': 'Адемонт',
                'targetId': 0
            }
        ]
    },
    {
        'id': 2,
        'name': 'Набережная',
        'connections': [
            {
                'label': 'Деревня Олос',
                'targetId': 1
            },
            {
                'label': 'Хвойный лес',
                'targetId': 7
            }
        ]
    },
    {
        'id': 3,
        'name': 'Травянистая тропа',
        'connections': [
            {
                'label': 'Деревня Олос',
                'targetId': 1
            },
            {
                'label': 'Хвойный лес',
                'targetId': 7
            }
        ]
    },
    {
        'id': 4,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Деревня Олос',
                'targetId': 1
            }
        ]
    },
    {
        'id': 5,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Деревня Олос',
                'targetId': 1
            }
        ]
    },
    {
        'id': 6,
        'name': 'Тенистая тропа',
        'connections': [
            {
                'label': 'Деревня Олос',
                'targetId': 1
            }
        ]
    },
    {
        'id': 7,
        'name': 'Хвойный лес',
        'connections': [
            {
                'label': 'Набережная',
                'targetId': 2
            },
            {
                'label': 'Травянистая тропа',
                'targetId': 3
            },
            {
                'label': 'Вулкан',
                'targetId': 8
            }
        ]
    },
    {
        'id': 8,
        'name': 'Вулкан',
        'connections': [
            {
                'label': 'Хвойный лес',
                'targetId': 7
            },
            {
                'label': 'Магнитная пещера',
                'targetId': 9
            }
        ]
    },
    {
        'id': 9,
        'name': 'Магнитная пещера',
        'connections': [
            {
                'label': 'Вулкан',
                'targetId': 8
            }
        ]
    }
];

const FAIR = [
    {
        'id': 1,
        'name': 'Ярмарочная площадка',
        'connections': [
            {
                'label': 'Парк развлечений',
                'targetId': 2
            },
            {
                'label': 'Музей истории',
                'targetId': 3
            },
            {
                'label': 'Игротека',
                'targetId': 1
            },
            {
                'label': 'Бойцовский клуб',
                'targetId': 4
            },
            {
                'label': 'Лаборатория',
                'targetId': 5
            },
            {
                'label': 'Обменный пункт',
                'targetId': 1
            },
            {
                'label': 'Торговая зона',
                'targetId': 1
            }
        ]
    },
    {
        'id': 2,
        'name': 'Парк развлечений',
        'connections': [
            {
                'label': 'Ярмарочная площадка',
                'targetId': 1
            },
            {
                'label': 'Цирк',
                'targetId': 6
            },
            {
                'label': 'Тир',
                'targetId': 7
            }
        ]
    },
    {
        'id': 3,
        'name': 'Музей истории',
        'connections': [
            {
                'label': 'Ярмарочная площадка',
                'targetId': 1
            }
        ]
    },
    {
        'id': 4,
        'name': 'Бойцовский клуб',
        'connections': [
            {
                'label': 'Ярмарочная площадка',
                'targetId': 1
            },
            {
                'label': 'Дикая охота',
                'targetId': 8
            },
            {
                'label': 'Дорога чемпиона',
                'targetId': 9
            }
        ]
    },
    {
        'id': 5,
        'name': 'Лаборатория',
        'connections': [
            {
                'label': 'Ярмарочная площадка',
                'targetId': 1
            }
        ]
    },
    {
        'id': 6,
        'name': 'Цирк',
        'connections': [
            {
                'label': 'Парк развлечений',
                'targetId': 2
            }
        ]
    },
    {
        'id': 7,
        'name': 'Тир',
        'connections': [
            {
                'label': 'Парк развлечений',
                'targetId': 2
            }
        ]
    },
    {
        'id': 8,
        'name': 'Дикая охота',
        'connections': [
            {
                'label': 'Бойцовский клуб',
                'targetId': 4
            },
            {
                'label': 'Склад',
                'targetId': 10
            }
        ]
    },
    {
        'id': 9,
        'name': 'Дорога чемпиона',
        'connections': [
            {
                'label': 'Бойцовский клуб',
                'targetId': 4
            }
        ]
    },
    {
        'id': 10,
        'name': 'Склад',
        'connections': [
            {
                'label': 'Дикая охота',
                'targetId': 8
            },
        ]
    },
];

// {Record<string, Object[] | Record<string, Object[]>>}
const REGIONS = {
    'Ярмарка': FAIR,
    'Канто': KANTO,
    'Алола': {
        ULAULA,
        MILEMI,
    },
    'Тезос': TEZOS,
    'о. Стоунхейм': STONE,
};

// Исцелитель - 1 Купон
// Сверхзелье - 3 Купон
// Йод - 20 Купон
// Протеин - 20 Купон
// Железо - 20 Купон
// Углеводы - 20 Купон
// Цинк - 20 Купон
// Кальций - 20 Купон
// Технобол - 5 Купон
// Влажный камень - 20 Купон
// Горячий камень - 20 Купон
// Пористый камень - 20 Купон
// Холодный камень - 20 Купон
// Очки выбора - 25 Купон
// Повязка выбора - 25 Купон
// Шарф выбора - 25 Купон
// Очки мудрости - 10 Купон
// Повязка терпения - 15 Купон
// Повязка удачи - 10 Купон
// Пояс мышц - 10 Купон
// Полис промаха - 20 Купон
// Страховка уязвимости - 20 Купон
// Раковина - 15 Купон
// Скрывающий плащ - 15 Купон
// Спрей для горла - 15 Купон
// Сфера Жизни - 20 Купон
// Сфера Огня - 15 Купон
// Сфера Яда - 15 Купон
// Колючка - 10 Купон
// Кольцевая мишень - 10 Купон
// Кнопка катапультирования - 10 Купон
// Комплект катапультирования - 10 Купон
// Красная карточка - 10 Купон
// Распространитель местности - 10 Купон
// Волочащийся хвост - 15 Купон
// Волшебный самоцвет - 15 Купон
// Дымный Шар - 25 Купон
// Железный шарик - 15 Купон
// Звенящая ракушка - 15 Купон
// Лук-порей - 15 Купон
// Нить судьбы - 10 Купон
// Обслуживание номера - 10 Купон
// Роса души - 15 Купон
// Травяное семя - 10 Купон
// Туманное семя - 10 Купон
// Толстая дубинка - 15 Купон
// Хвать-коготь - 15 Купон
// Expert Belt - 25 Купон
// Звенящая ракушка - 10 Купон
// Эвиолит - 20 Купон
// ТМ020 - Первопроходец - 300 Купон
// ТМ029 - Сглаз - 150 Купон
// ТМ046 - Снежная лавина - 150 Купон
// ТМ076 - Обломок скалы - 200 Купон
// ТМ089 - Давление телом - 200 Купон
// ТМ098 - Обмен навыками - 200 Купон
// ТМ099 - Железная голова - 250 Купон
// ТМ110 - Ликвидация - 250 Купон
// ТМ132 - Эстафета - 250 Купон
// ТМ167 - Ближний бой - 250 Купон
// ТМ207 - Вспышка темперамента - 200 Купон
// ТМ215 - Палящие пески - 300 Купон
// УТМ34 - Грязевая волна - 250 Купон
// УТМ44 - Отдых - 300 Купон
// УТМ52 - Сфокусированный взрыв - 200 Купон
// ТЗ: Первое впечатление - 600 Купон
// ТЗ: Психическое лезвие - 200 Купон
// ТЗ: Ошарашивание - 200 Купон
// ТЗ: Сброс панциря - 500

