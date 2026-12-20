const PAIRED_POKEMON_INFO = '(+0)';
const MAX_PAIRS = 3;

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
const GENES = ['H', 'A', 'D', 'SA', 'SD', 'S'];

const createPokemonGroups = () =>
    Object.fromEntries(LETTERS.map(letter => [letter, []]));

/**
 * Вычисляет совместимость между минимальными и максимальными генами пары
 */
const getRangeCompatibility = (minA, maxA, minB, maxB) => {
    const baseScore = 0.5 - Math.abs(maxA - maxB) * 0.1;

    const isMinimumsClose = Math.abs(minA - minB) <= 2;
    const isMaximumsClose = Math.abs(maxA - maxB) <= 2;
    const inRange = (minB > minA && minB < maxA) || (minA > minB && minA < maxB)

    return isMinimumsClose || isMaximumsClose || inRange ? baseScore : 0;
};

/**
 * Вычисляет оптимальная ли пара покемонов с данными генами
 * @param {Object} pokemonA — Объект содержащий информацию о гене покемона.
 * @param {Object} pokemonB — Объект содержащий информацию о гене покемона.
 * @returns {number} Возвращает уровень совместимости.
 */
const isPair = (pokemonA, pokemonB) => {
    if (pokemonA.hasAllGenes || pokemonB.hasAllGenes || pokemonA.hasNoGenes || pokemonB.hasNoGenes) {
        return ((pokemonA.hasAllGenes && pokemonB.hasNoGenes) || (pokemonB.hasAllGenes && pokemonA.hasNoGenes)) ? 10 : 0;
    }

    if (hasIntersection(pokemonA.gens, pokemonB.gens)) {
        return 0;
    }

    const score = getRangeCompatibility(pokemonA.min, pokemonA.max, pokemonB.min, pokemonB.max);

    return score ? pokemonA.gens.length + pokemonB.gens.length + score : 0;
};

const getUnpairedAllGenesPokemon = async (name, girlMinGen, boyMinGen) => {
    const result = [];

    await openNursery();
    await searchInNursery(name);

    while (true) {
        const pokemonList = getPokemonListInNursery();

        for (const pokemon of pokemonList) {
            const letter = getLetterInNursery(pokemon);
            const gencode = getGencodeInNursery(pokemon);
            const { hasAllGenes } = getGencodeInfo(gencode, isGirl(pokemon) ? girlMinGen : boyMinGen);
            if (hasAllGenes && getSex(pokemon)) {
                result.push(`${name}. ${gencode} ${letter}`);
            }
        }

        const next = getNext();

        if (!next) {
            break;
        }

        next.click();
        await waitLoading();
    }

    await closeModal(NURSERY);

    if (result.length !== 0) {
        console.log('Неспаренные', name, 'у которых все гены хорошие:');
        console.log(result.join('\n'));
    }
};

const getLetterInChooseInfo = (info) => (
    info.slice(info.indexOf('(') + 1, info.indexOf(')'))
)

const makeEggs = async () => {
    while (true) {
        findElementByText('ul#online-list li', getAccountName()).querySelector('a.dbreed').click();
        await waitLoading();

        const firstChooses = getChooses();

        if (firstChooses.length <= 1) {
            break;
        }

        firstChooses[0].click();

        while (!getChooseHeader()?.includes('(')) {
            await sleep(SHORT_DELAY);
        }
        const header = getChooseHeader(); // 123. Ложный_удар H32A14D12SA16SD8S12(B)
        const letterA = getLetterInChooseInfo(header);

        const secondChooses = getChooses();

        for (const choose of secondChooses) {
            choose.dispatchEvent(new MouseEvent('mouseover', {
                bubbles: true,
                cancelable: true,
                view: window,
            }));
            await waitForVisible('div.breed-ivs');
            const info = document.querySelector('div.breed-ivs').textContent;
            const letterB = getLetterInChooseInfo(info);
            choose.dispatchEvent(new MouseEvent('mouseout', {
                bubbles: true,
                cancelable: true,
                view: window,
            }));
            if (letterA === letterB) {
                choose.click();
                await sleep(SHORT_DELAY);
                break;
            }
        }
    }

    cleanAlerts();
}

const clean = async (girlMinGen, boyMinGen, throwAwayAllGenes, throwAwayShiny) => {
    const empty = getEmptySlotsCount();
    let good = 0;
    for (let i = 0; i < POKEMON_SLOTS - empty; i++) {
        getPokemonSlots()[good].click();
        await waitForVisible(POKEMON_INFO_SELECTOR);
        const gencode = getGencode();
        const { hasAllGenes } = getGencodeInfo(gencode, isGirl() ? girlMinGen : boyMinGen);
        if (hasAllGenes && !throwAwayAllGenes) {
            good++;
            await setTeam('Спар');
            await closePokemonInfo();
        } else if (isShinyInTeam() && !throwAwayShiny) {
            good++;
            await closePokemonInfo();
        } else if (!isHaveText('div.mtp-info', PAIRED_POKEMON_INFO)) {
            console.log('Найден не спаренный покемон')
            good++;
            await closePokemonInfo();
        } else {
            await throwAway();
        }
    }
    return good;
}

/**
 * Добавляет в pokemonGroupsByGender информацию о покемонах
 * @param {string} name Имя покемона
 * @param {number} girlMinGen Минимальный ген для девочек.
 * @param {number} boyMinGen Минимальный ген для мальчиков.
 * @param {boolean} allowedShiny Признак того будут ли использоваться шайни при разведении
 */
const addPokemonToGroups = async (name, girlMinGen, boyMinGen, allowedShiny) => {
    const pokemonGroupsByGender = {
        girl: createPokemonGroups(),
        boy: createPokemonGroups(),
        genderless: createPokemonGroups(),
    };

    let pokemonId = 0;

    await searchInNursery(name);

    while (true) {
        const pokemonList = getPokemonListInNursery();
        for (let pokemon of pokemonList) {
            if (isShinyInNursery(pokemon) && !allowedShiny) {
                continue;
            }

            const sex = getSex(pokemon);

            if (!sex) {
                continue;
            }

            const letter = getLetterInNursery(pokemon);
            const gencode = getGencodeInNursery(pokemon);
            const gencodeInfo = getGencodeInfo(gencode, isGirl(pokemon) ? girlMinGen : boyMinGen);

            pokemonGroupsByGender[sex][letter].push({
                id: pokemonId++,
                gencode,
                name,
                ...gencodeInfo,
            });
        }
        const next = getNext();

        if (!next) {
            break;
        }

        next.click();
        await waitLoading();
    }

    return pokemonGroupsByGender;
};

/**
 * Формирует список пар покемонов
 * @param {Record<string, Object[]>} girlGroups — Объект содержащий массивы информации о девочках, сгруппированные по буквам.
 * @param {Record<string, Object[]>} boyGroups — Объект содержащий массивы информации о мальчиках, сгруппированные по буквам.
 * @returns {{ girl: Object, boy: Object, letter: string, len: number }[]}
 * Возвращает массив с информацией о паре покемонов.
 */
const getPairs = (girlGroups, boyGroups) => {
    const pairs = [];

    for (const letter of LETTERS) {
        for (const girl of girlGroups[letter]) {
            for (const boy of boyGroups[letter]) {
                const len = isPair(girl, boy);

                if (len >= 3) {
                    pairs.push({
                        girl,
                        boy,
                        letter,
                        len
                    });
                }
            }
        }
    }

    return pairs;
};

const getResultGencode = (gencode1, gencode2) => {
    let result = '';

    const values1 = gencode1.split(/[A-Z]/).filter(Boolean);
    const values2 = gencode2.split(/[A-Z]/).filter(Boolean);
    for (let i = 0; i < values1.length; i++) {
        const current1 = Number(values1[i]);
        const current2 = Number(values2[i]);
        const max = Math.max(current1, current2);

        result += GENES[i] + max;
    }

    return result;
}

/**
 * Формирует список подходящих пар из групп девушек и юношей,
 * сгруппированных по буквам.
 * @param {{ girl: Object, boy: Object, letter: string, len: number }[]} pairs — группы девочек, сгруппированные по буквам.
 * @returns {{ girl: Object, boy: Object, letter: string, len: number }[][]}
 * Массив подходящих пар с информацией о девушке, юноше, букве и длине пары.
 */
const getPairPlan = (pairs) => {
    const usedPokemon = new Set();
    const plan = [];

    while (true) {
        const usedLetters = new Set();
        const cycle = [];

        for (const pair of pairs) {
            if (
                usedLetters.has(pair.letter) ||
                usedPokemon.has(pair.girl.id) ||
                usedPokemon.has(pair.boy.id)
            ) {
                continue;
            }

            cycle.push(pair);
            const result = getResultGencode(pair.girl.gencode, pair.boy.gencode);
            console.log(`girl ${pair.girl.gencode} boy ${pair.boy.gencode} ${pair.letter} result ${result}`,);

            usedLetters.add(pair.letter);
            usedPokemon.add(pair.girl.id);
            usedPokemon.add(pair.boy.id);

            if (cycle.length >= MAX_PAIRS) {
                break;
            }
        }

        if (!cycle.length) {
            break;
        }

        plan.push(cycle);
    }

    return plan;
};

const getPair = async (name, girlMinGen, boyMinGen, allowedShiny, isMakeEggs) => {
    await openNursery();

    const pokemon = getPokemonFromTeamInNursery();

    if (isMakeEggs && pokemon.length > 1) {
        console.error('Нужно оставить только одного покемона в команде');
        await closeModal(NURSERY);
        return;
    }

    const pokemonGroupsByGender = await addPokemonToGroups(name, girlMinGen, boyMinGen, allowedShiny)

    await closeModal(NURSERY);

    const pairs = getPairs(pokemonGroupsByGender.girl, pokemonGroupsByGender.boy)
        .sort((a, b) => b.len - a.len);

    const pairPlan = getPairPlan(pairs);

    if (!isMakeEggs) {
        return;
    }

    const oldPokemonName = pokemon[0].querySelector('strong').textContent.split('. ')[1];

    let pairCount = 0;

    for (const pairs of pairPlan) {
        await openNursery();
        let pokemonInTeamLength = getPokemonFromTeamInNursery().length;
        await closeModal(NURSERY);

        for (const pair of pairs) {
            await takeFromNursery({
                gencode: pair.girl.gencode,
                number: pair.girl.name,
                sex: 'girl',
                letter: pair.letter,
                allowedShiny
            });

            await takeFromNursery({
                gencode: pair.boy.gencode,
                number: pair.boy.name,
                sex: 'boy',
                letter: pair.letter,
                allowedShiny
            });

            pairCount++;

            if (pokemonInTeamLength) {
                await openNursery();
                getPokemonFromTeamInNursery()[0].click();
                await waitLoading();
                await closeModal(NURSERY);

                pokemonInTeamLength = 0;
            }
        }

        await makeEggs();

        await openTeam();
        const good = await clean(girlMinGen, boyMinGen);
        await closeModal(POKEMON_TEAM);
        await closeModal(MY_TEAM);

        for (let i = 1; i <= good; i++) {
            if (i === good) {
                await takeFromNursery({ name: oldPokemonName });
            }

            await putInNursery(1);
        }
    }

    return pairCount;
}

/**
 * !Перед началом работы программы нужно оставить только одного покемона в команде, он быть старше спариваемые
 * !Во время запуска проверки необходимо быть в покецентре
 * Создает окно с кнопками запускающими спаривание покемонов из питомника
 * @param {number} rareGen Минимальный ген для редких покемонов
 * @param {number} commonGen Минимальный ген для стандартных покемонов
 * @param {number} fairGen Минимальный ген для покемонов оставшихся после ярмарки
 * @param {string[]} pokemonList Список покемонов
 * @param {string[]} rareGirlsPokemonList Список покемонов у которых меньше девочек
 * @param {string[]} rareBoysPokemonList Список покемонов у которых меньше мальчиков
 * @param {string[]} rarePokemonList Список редких покемонов
 * @param {string[]} fairPokemonList Список покемонов ярмарки, которые будут спариваться в режиме Ярмарка
 * @param {boolean} allowedShiny Признак того будут ли использоваться шайни при разведении
 * @param {boolean} isMakeEggs Разрешает спаривать вычисленные пары
*/
const createGetPairWindow = ({rareGen = 26, commonGen = 28, fairGen = 30, pokemonList = [], rareGirlsPokemonList = [], rareBoysPokemonList = [], fairPokemonList = [], rarePokemonList = [], allowedShiny, isMakeEggs = true }) => {
    createWindow({
        buttons: [
            ...pokemonList.map((name) => ({
                label: name,
                onClick: async () => {
                    const  { girlMinGen, boyMinGen } = getPokemonMinGen({ rareGen, commonGen, name, rarePokemonList, rareGirlsPokemonList, rareBoysPokemonList });

                    const pairCount = await getPair(name, girlMinGen, boyMinGen, allowedShiny, isMakeEggs);
                    console.log(name, pairCount)
                },
            })),
            {
                label: 'Ярмарка',
                onClick: async () => {
                    for (let name of fairPokemonList) {
                        await getPair(name, fairGen, fairGen, allowedShiny, isMakeEggs);
                    }
                },
            },
            {
                label: 'Получить неспаренные',
                onClick: async () => {
                    for (let name of pokemonList) {
                        const  { girlMinGen, boyMinGen } = getPokemonMinGen({ rareGen, commonGen, name, rarePokemonList, rareGirlsPokemonList, rareBoysPokemonList });

                        await getUnpairedAllGenesPokemon(name, girlMinGen, boyMinGen);
                    }
                },
            },
        ]
    })
}

const getPokemonId = async () => {
    const result = [];
    while (true) {
        const pokemonList = getPokemonListInNursery();
        for (let pokemon of pokemonList) {
            const gencode = getGencodeInNursery(pokemon);
            const { hasNoGenes } = getGencodeInfo(gencode, 26);

            if (!hasNoGenes) {
                pokemon.click();
                while (!isDisplay('div.previewpc')) {
                    await sleep(SHORT_DELAY);
                }
                const text = document.querySelector('.pc-card-body').textContent;
                result.push(text.slice(text.indexOf('ID: ') + 4, text.indexOf('Забрать')));
                document.querySelector('div.pc-cancel').click();
                while (isDisplay('div.previewpc')) {
                    await sleep(SHORT_DELAY);
                }
            }
        }
        const next = getNext();

        if (!next) {
            break;
        }

        next.click();
        await waitLoading();
    }

    console.log(JSON.stringify(result))
}
