const WOOPER = {
    name: 'Вупер',
    attack: 'Осушение'
}

const SHINX = {
    name: 'Шинкс',
    minLvl: 15
}

const UNOWN = {
    name: 'Анноун',
}

const check = async ({name, isGood, minLvl, girlMaxGen, boyMaxGen}) => {
    let stop = false;
    await openTeam();
    const empty = getEmptySlotsCount();
    await closeModal(MY_TEAM);
    while (!stop) {
        let count = await takeFromNursery({quantity: empty, number: name, minLvl, girlMaxGen, boyMaxGen});
        if (!count || count < empty) {
            stop = true;
        }

        await openTeam();
        count = empty - getEmptySlotsCount();

        let good = 0;

        for (let i = 0; i < count; i++) {
            getPokemonSlots()[POKEMON_SLOTS - empty + good].click();
            await waitForVisible(POKEMON_INFO_SELECTOR);
            good += Number(await isGood());
        }
        await closeModal(POKEMON_TEAM);
        await closeModal(MY_TEAM);

        await putInNursery(good);
    }
}

const checkWooper = async () => {
    const {name, attack} = WOOPER;
    await check({
        name, isGood: async () => {
            if (haveAttack(attack)) {
                await rename(attack);
                return true;
            } else {
                await throwAway();
                return false;
            }
        }
    });
}

const checkSkitty = async () => {
    const {name, attack, maxLvl} = SKITTY;
    await check({
        name, isGood: async () => {
            const lvl = Number(document.querySelector('div.MPT-name').textContent.replace('ур.', ''));
            if ((lvl <= maxLvl && haveNoStatusAttack()) || haveAttack(attack)) {
                await rename(SHOOTING_RANGE.name);
                return true;
            } else {
                await throwAway();
                return false;
            }
        }
    });
}

const checkBeedrill = async () => {
    const {name, attack} = BEEDRILL;
    await check({
        name, isGood: async () => {
            if (haveAttack(attack)) {
                await rename(SHOOTING_RANGE.name);
                return true;
            } else {
                await throwAway();
                return false;
            }
        }
    });
}

const checkShinx = async () => {
    const {name, minLvl} = SHINX;
    await check({
        name, minLvl, isGood: async () => {
            await throwAway();
            return false;
        }
    });
}

const checkUnown = async () => {
    const {name} = UNOWN;
    await check({
        name, isGood: async () => {
            const src = document.querySelector('div.mtmove img').src;
            const newName = getNameFromSrc(src);
            await rename(newName);
            return true;
        }
    });
}

/**
 * !Все покемоны которые остаются в команде во время работы программы должны быть старше чем проверяемые
 * !Во время запуска проверки необходимо быть в покецентре
 * Создает окно с кнопками запускающими сортировку покемонов в питомнике
 * @param {number} rareGen Минимальный ген для редких покемонов
 * @param {number} commonGen Минимальный ген для стандартных покемонов
 * @param {number} fairGen Минимальный ген для покемонов оставшихся после ярмарки
 * @param {string[]} pokemonList Список покемонов сортируются в режиме Стандарт
 * @param {string[]} rareGirlsPokemonList Список покемонов у которых меньше девочек
 * @param {string[]} rareBoysPokemonList Список покемонов у которых меньше мальчиков
 * @param {string[]} fairPokemonList Список покемонов сортируются в режиме Ярмарка
 */
const createCheckWindow = ({ rareGen = 26, commonGen = 28, fairGen = 30, pokemonList = [], rareGirlsPokemonList = [], rareBoysPokemonList = [], rarePokemonList = [], fairPokemonList = [] }) => {
    createWindow({
        buttons: [
            ...pokemonList.map((name) => ({
                label: name,
                onClick: () => {
                    console.log(name);
                    const { girlMinGen, boyMinGen } = getPokemonMinGen({ rareGen, commonGen, name, rarePokemonList, rareGirlsPokemonList, rareBoysPokemonList });

                    check({
                        name, girlMaxGen: girlMinGen, boyMaxGen: boyMinGen, isGood: async () => {
                            await throwAway();
                            return false;
                        }
                    });
                },
            })),
            {
                label: 'Ярмарка',
                onClick: async () => {
                    for (const name of fairPokemonList) {
                        console.log(name);
                        await check({
                            name, girlMaxGen: fairGen, boyMaxGen: fairGen, isGood: async () => {
                                await throwAway();
                                return false;
                            }
                        });
                    }
                },
            },
            {
                label: WOOPER.name,
                onClick: checkWooper,
            },
            {
                label: SKITTY.name,
                onClick: checkSkitty,
            },
            {
                label: BEEDRILL.name,
                onClick: checkBeedrill,
            },
            {
                label: SHINX.name,
                onClick: checkShinx,
            },
            {
                label: UNOWN.name,
                onClick: checkUnown,
            },
        ]
    })
}