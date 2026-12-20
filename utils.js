let regionName = '';
let status = ''

// Общее

const isLoading = () => (
    isDisplay('div#start') ||
    (isDisplay('h1#start-h') && isDisplay('div#welcome')) ||
    isHaveText('div#divBox', 'Загрузка')
)

const isModalLoading = () => (
    !isDisplay('div.modal-body')
)

const waitLoading = async () => {
    await sleep(SHORT_DELAY);
    while (isLoading()) {
        await sleep(SHORT_DELAY);
    }
    while (isModalLoading()) {
        await sleep(SHORT_DELAY);
    }
}

const waitStartGame = async () => {
    await waitLoading();
    await waitForNotVisible(START_GAME_BUTTON_SELECTOR);
    await sleep(LONG_DELAY);
}

const getAlerts = () => (
    Array.from(document.querySelectorAll('div.messg-text'))
)

const cleanAlerts = () => {
    const alerts = getAlerts();
    for (let el of alerts) {
        el.click();
    }
}

const haveAlertWithText = (text) => {
    const alerts = getAlerts();
    return alerts.some(el => el.textContent.includes(text));
}

const getRegionName = async () => {
    document.querySelector('div.user').click();
    await waitForVisible('span.delegation-title');
    const regionName = document.querySelector('span.delegation-title').textContent;

    const modal = findElementByText('div.modal-dialog', getAccountName());
    modal?.querySelector('div.modal-close').click();
    await sleep(SHORT_DELAY);

    return regionName;
}

const startGame = async () => {
    await waitLoading();
    const playBtn = document.querySelector(START_GAME_BUTTON_SELECTOR);
    if (playBtn) {
        playBtn.click();
        await sleep(SHORT_DELAY);
        cleanAlerts();
        document.querySelector('div.modal-close')?.click();
        await sleep(SHORT_DELAY);
    }
    console.log('Game start');
}

const getButton = (name) => (
    findElementByText('button.button', name)
)

const clickButton = async (name) => {
    while (!getButton(name)) {
        await sleep(SHORT_DELAY);
    }
    getButton(name).click();
    console.log('clickButton', name);
}

const getImgByTitle = (title) => (
    document.querySelector(`img[title="${title}"]`)
)

const getNameFromSrc = (src) => (
    src.slice(src.lastIndexOf('/') + 1, src.lastIndexOf('.'))
)

const closeModal = async (title) => {
    const modal = findElementByText('div.modal-header', title);
    modal?.querySelector('div.modal-close').click();
    await sleep(SHORT_DELAY);
}

const isGirl = (pokemon = document) => (
    Boolean(pokemon.querySelector('i.fa-venus'))
)

const isBoy = (pokemon = document) => (
    Boolean(pokemon.querySelector('i.fa-mars'))
)

const isGenderless = (pokemon = document) => (
    Boolean(pokemon.querySelector('i.fa-genderless'))
)

const getSex = (pokemon = document) => (
    isGirl(pokemon) ? 'girl' : isBoy(pokemon) ? 'boy' : isGenderless(pokemon) ? 'genderless' : ''
)

const isPokemonInList = (name, pokemonList) => (
    pokemonList.includes(name)
)

const getAccountName = () => (
    document.querySelector('li.auth-link').querySelector('a').textContent.trim()
)

const getClockText = () => document.querySelector('a#clock').textContent;

const getTooltip = () => (
    Array.from(document.querySelectorAll('.tpd-tooltip')).find(el => el.style?.['display'] !== 'none')
)

const getChooseHeader = () => (
    document.querySelector('div.chooseBoxContent')?.querySelector('h3')?.textContent
)

const getChooses = () => (
    Array.from(document.querySelectorAll(CHOOSE_CARD_SELECTOR))
)

const confirm = async () => {
    await waitForVisible(CONFIRM_BUTTON_SELECTOR);
    document.querySelector(CONFIRM_BUTTON_SELECTOR).click();
    await sleep(SHORT_DELAY);
}

const closePokemonChooses = async () => {
    document.querySelector('div.chooseBoxContent').querySelector('a').click();
    await sleep(SHORT_DELAY);
}

const selectPokemonByImgName = async (imgName, canSelectZero, isLast) => {
    const chooses = getChooses();
    const choosesSrc = chooses.map(el => el.querySelector('img').src);
    const index = choosesSrc.findIndex(el => el.includes(imgName));
    const indexLast = choosesSrc.findLastIndex(el => el.includes(imgName));
    console.log('selectPokemonByName', choosesSrc, index, indexLast)
    if (indexLast === -1 || index === -1 || (index === 0 && !canSelectZero)) {
        console.log('Покемон не найден', imgName)
        await closePokemonChooses();
        return;
    }
    if (isLast) {
        chooses[indexLast].click();
        console.log('click on', choosesSrc[indexLast]);
        await sleep(1000);
    } else {
        chooses[index].click()
        console.log('click on', choosesSrc[index]);
        await sleep(1000);
        if (haveAlertWithText('Покемон в ловушке!')) {
            console.log('Покемон в ловушке')
            await closePokemonChooses();
            return;
        }

        if (getChooses().length > 0) {
            await selectPokemonByImgName(imgName, canSelectZero, isLast)
        }
    }
}

const toggleHuntingMode = () => {
    document.querySelector('div.fa-paw').click();
}

const activateHuntingMode = () => {
    if (!document.querySelector('div.fa-paw.active')) {
        toggleHuntingMode();
    }
}

const turnOffHuntingMode = () => {
    if (document.querySelector('div.fa-paw.active')) {
        toggleHuntingMode();
    }
}

const buyInMarket = async (name) => {
    findElementByText('div.market-item', name).click();
    await sleep(SHORT_DELAY);
    document.querySelector('button#BuyI_pm').click();
    await closeModal(SALESMAN);
    await closeModal(CASH_REGISTER);
}

// ~~~~~~~~~~ Навигация ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

const getLocation = () => document.querySelector('div.miName')?.textContent;

const getMoveButtons = () => Array.from(document.querySelectorAll('div.loc-move'));

const isSurfScreen = () => document.querySelector('div.surf-screen');

const getMove = (path) => (
    findElementByText('div.loc-move', path)
)

const moveToPath = (path) => {
    const move =  getMove(path);

    if (move) {
        move.querySelector('div').click();
    } else {
        findElementByText('div.mborder', path).click();
    }
}

const go = async (path, isBackward = false) => {
    const locations = isBackward ? [...path].reverse() : path;

    for (const location of locations) {
        const move =  getMove(location);

        if (!move && getActionsByName('Разрезать')) {
            getActionsByName('Разрезать').click();
            await waitLoading();
        }

        moveToPath(location);
        await waitLoading();
    }

    console.log(path, '->', getLocation());
};

const getMapLoc = () => {
    const currentLocation = getLocation(); // Текущая локация

    const buttonLabels =  getMoveButtons().map(button => button.textContent.trim());

    return {
        name: currentLocation,
        connections: buttonLabels.map(label => ({ label }))
    };
}

const isLocationInMap = (map, location) => (
    map.some(loc => loc.name === location)
);

const findMapLocation = (map, location = getMapLoc()) => (
    map.find(
        mapLocation =>
            mapLocation.name === location.name &&
            mapLocation.connections[0].label === location.connections[0].label
    )
);

const findMapInRegion = (regionData, currentLocation) => {
    if (Array.isArray(regionData)) {
        return currentLocation
            ? isLocationInMap(regionData, currentLocation) ? regionData : null
            : regionData;
    }

    return Object.values(regionData).find(map => {
        return currentLocation
            ? isLocationInMap(map, currentLocation)
            : findMapLocation(map); // Или другая ваша логика по умолчанию
    });
};

const getMap = async (checkRegion = false) => {
    if (!regionName || checkRegion) {
        regionName = await getRegionName();
    }
    if (regionName === '...') {
        const currentLocation = getLocation();

        for (const regionData of Object.values(REGIONS)) {
            const foundMap = findMapInRegion(regionData, currentLocation);
            if (foundMap) {
                return foundMap;
            }
        }
    }

    const region = REGIONS[regionName];
    return findMapInRegion(region);
};

function findPath(map, start, to) {
    console.log(map, start, to)
    const queue = [
        {
            location: start,
            path: []
        }
    ];

    const visited = new Set([start.id]);

    while (queue.length > 0) {
        const { location, path } = queue.shift();

        if (location.name === to) {
            console.log(path)
            return path;
        }

        for (const connection of location.connections) {
            if (visited.has(connection.targetId)) {
                continue;
            }

            const nextLocation = map.find(
                location => location.id === connection.targetId
            );

            if (!nextLocation) {
                continue;
            }

            visited.add(nextLocation.id);

            queue.push({
                location: nextLocation,
                path: [...path, connection.label]
            });
        }
    }

    return null;
}

const goTo = async (location = 'Адемонт', checkRegion) => {
    console.log('Пытаемся попасть в', location);

    const currentMap = await getMap(checkRegion);
    console.log(currentMap)

    if (isLocationInMap(currentMap, location)) {
        const start = findMapLocation(currentMap);
        await go(findPath(currentMap, start, location));

        return;
    }

    if (currentMap === TEZOS && isLocationInMap(KANTO, location)) {
        await goTo('Адемонт', checkRegion);
        await go(['КАНТО']);
        await goTo(location, true);

        return;
    }

    if (currentMap === KANTO && isLocationInMap(TEZOS, location)) {
        await goTo('Алабастия', checkRegion);
        await go(['ТЕЗОС']);
        await goTo(location, true);

        return;
    }

    if (currentMap === FAIR && !isLocationInMap(FAIR, location)) {
        await goTo(FAIR_LOCATION, checkRegion);
        await go(['Покинуть ярмарку']);
        await goTo(location, true);

        return;
    }

    if (currentMap !== FAIR && isLocationInMap(FAIR, location)) {
        await goTo('Адемонт', checkRegion);
        await go(['Мастер телепортации']);
        await clickNext();
        await clickOn('Ярмарка');
        await goTo(location, true);

        return;
    }

    console.log('Невозможно попасть в', location);
};

const goToPokemonCenter = async () => {
    let min = Infinity;
    let resultPath = [];
    for (let location of POKEMON_CENTER_NAMES) {
        const currentMap = await getMap();
        const start = findMapLocation(currentMap);
        const path = findPath(currentMap, start, location);
        if (path?.length < min) {
            min = path.length;
            resultPath = path;
        }
    }
    await go(resultPath);
}

const goToFair = async () => {
    if (getLocation() !== FAIR_LOCATION) {
        await stopBattle();

        await goTo(FAIR_LOCATION, true);
    }
}

// ~~~~~~~~~~ Команда ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

const openTeam = async () => {
    document.querySelector('div.team').click();
    await waitForVisible(POKEMON_IN_TEAM_SELECTOR);
}

const getEmptySlotsCount = () => (
    document.querySelectorAll('div.empty-pslot').length
)

const getPokemonSlots = () => (
    Array.from(document.querySelector('div.MT-content').querySelectorAll('div.pslot'))
)

const getPokemonSlotByName = (name, lvl) => (
    getPokemonSlots().find(el => isHaveText('strong', name, el) && (!lvl || getLvl(el) === lvl))
)

const closePokemonInfo = async () => {
    document.querySelector('div.fa-chevron-left').click();
    await waitClosePokemonInfo();
}

const waitClosePokemonInfo = async () => {
    await waitForNotVisible(POKEMON_INFO_SELECTOR);
    await waitForVisible(POKEMON_IN_TEAM_SELECTOR);
}

const clickPokemonInfoMenu = async (text) => {
    findElementByText('ul.MPT-menu li', text).click();
    await sleep(SHORT_DELAY);
};

const rename = async (name) => {
    await clickPokemonInfoMenu(PokemonInfoMenu.RENAME);
    await waitForVisible('input#pkm-rename');
    document.querySelector('input#pkm-rename').value = name;
    document.querySelector('input[type="button"]#pkm-name').click();
    await sleep(SHORT_DELAY);
    await closePokemonInfo();
}

const throwAway = async () => {
    await clickPokemonInfoMenu(PokemonInfoMenu.THROW_AWAY);
    await confirm();
    await waitClosePokemonInfo();
}

const setTeam = async (name) => {
    await clickPokemonInfoMenu(PokemonInfoMenu.WITHOUT_TEAM);
    findElementByText('div.sb-tag', name)?.querySelector('span.tname').click();
}

const getAttacksInTeam = () => (
    Array.from(document.querySelectorAll('div.MTP-moves div.mtmove'))
)

const isCurrentAttackDisabled = (attack) => (
    attack.classList.contains('disabled')
)

const isCurrentAttackEnd = (attack) => (
    attack.querySelector('p').textContent.startsWith('0/')
)

const isCurrentAttackStatus = (attack) => (
    attack.querySelector('h5').className.includes('status')
);

const getAttackName = (attack) => (
    attack.querySelector('h5').textContent
);

const isAttackWithName = (attack, name) => (
    getAttackName(attack) === name
);

const getAttackType = (attack) => (
    TYPES[getNameFromSrc(attack.querySelector('img').src)]
);

const getAvailableAttackTypes = () => (
    getAttacksInTeam()
        .filter(el =>
            !isCurrentAttackStatus(el) &&
            !isCurrentAttackEnd(el) &&
            !isAttackWithName(el, FALSE_ATTACK)
        )
        .map(el => getAttackType(el))
);

const getAvailableAttackNames = () => (
    getAttacksInTeam().map(el => getAttackName(el))
);

const haveAttack = (name) => (
    getAttacksInTeam().some(el => isAttackWithName(el,  name))
)

const haveNoStatusAttack = () => (
    getAttacksInTeam().some(el => !isCurrentAttackStatus(el))
)

const selectAttack = async (name) => {
    getAttacksInTeam()[0].click();
    await waitForVisible('div.sb-over div.mtmove');

    findElementByText('div.sb-over div.mtmove', name).click();
    await confirm();
}

const isShinyInTeam = () => (
    document.querySelector('div.MPT-nm').classList.contains('shiny')
)

const getGencode = () => {
    const text = document.querySelector('div.mtp-info').textContent;
    return text.slice(text.indexOf('H'), text.indexOf('('));
}

const getSlotsInfo = async () => {
    const slotsInfo = [];

    await openTeam();

    const slots = getPokemonSlots();
    const empty = getEmptySlotsCount();

    for (let i = 0; i < POKEMON_SLOTS - empty; i++) {
        const slot = slots[i];
        const imgName = getNameFromSrc(slot.style['background-image']);
        const name = slot.querySelector('strong').textContent;

        slot.click();
        await waitForVisible(POKEMON_INFO_SELECTOR);

        const attackTypes = getAvailableAttackTypes();
        const attacks = getAvailableAttackNames();
        const hp = slot.querySelector('.bar-hp').title;

        slotsInfo.push({
            imgName,
            name,
            canSelect: !hp.startsWith('0 /') && attackTypes.length > 0,
            attackTypes,
            attacks
        });

        await closePokemonInfo();
    }

    await closeModal(MY_TEAM);
    await closeModal(POKEMON_TEAM);

    return slotsInfo;
};

const getLvl = (pokemon) => (
    Number(pokemon.querySelector('span.lvl').textContent)
)

// ~~~~~~~~~~ Питомник ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

const openNursery = async () => {
    findElementByText('div.npc-ql', NURSERY).click();
    await waitLoading();
    await waitForVisible('div.modal-dialog');
    await waitForVisible('div.teamIn');
}

const getNext = () => {
    const next = document.querySelector('div.pnr');
    if (!next.className.includes('none')) {
        return next;
    }
}

const getPokemonFromTeamInNursery = () => (
    Array.from(document.querySelector('div.teamIn').querySelectorAll('div.pc-badge'))
)

const getNameInNursery = (pokemon) => (
    pokemon.querySelector('strong').textContent.split('. ')[1]
)

const getGencodeInNursery = (pokemon) => {
    const text = pokemon.querySelector('div.infor-iv').textContent;
    return text.slice(text.indexOf('H'), text.indexOf('('));
}

const getLetterInNursery = (pokemon) => (
    pokemon.querySelector('div.infor').textContent
)

const isShinyInNursery = (pokemon) => (
    pokemon.querySelector('strong').classList.contains('shiny')
)

const searchInNursery = async (value) => {
    const input = document.querySelector('input#pcSearch');
    input.value = value;
    await sleep(SHORT_DELAY);
    input.dispatchEvent(new KeyboardEvent('keypress', {
        key: 'Enter',
        code: 'Enter',
        keyCode: 13,
        which: 13,
        bubbles: true
    }));
    await waitLoading();
}

const getPokemonListInNursery = () => (
    Array.from(document.querySelectorAll('div#pc-box div.pc-badge'))
)

const getPokemonMinGen = ({ rareGen, commonGen, name, rarePokemonList, rareGirlsPokemonList, rareBoysPokemonList }) => {
    if (isPokemonInList(name, rarePokemonList)) {
        return { girlMinGen: rareGen, boyMinGen: rareGen };
    }

    const girlMinGen = isPokemonInList(name, rareGirlsPokemonList) ? rareGen : commonGen;
    const boyMinGen = isPokemonInList(name, rareBoysPokemonList) ? rareGen : commonGen;

    return { girlMinGen, boyMinGen };
}

const getGencodeInfo = (gencode, minGen) => {
    const gens = [];
    let min = Infinity;
    let max = -Infinity;

    const values = gencode.split(/[A-Z]/).filter(Boolean);
    for (let i = 0; i < values.length; i++) {
        const current = Number(values[i]);
        if (current >= minGen) {
            gens.push(GENES[i]);
            min = Math.min(min, current);
            max = Math.max(max, current);
        }
    }

    return {
        gens,
        min,
        max,
        hasAllGenes: gens.length === GENES.length,
        hasNoGenes: gens.length === 0,
    };
};

const takePokemon = async ({gencode, name = '',  minLvl = 1, maxLvl = 101, ability, sex, letter, girlMaxGen = 100, boyMaxGen = 100, allowedShiny}) => {
    while (true) {
        const pokemonList = getPokemonListInNursery();
        for (let el of pokemonList) {
            const isGencode = !gencode || getGencodeInNursery(el) === gencode;
            const isName = getNameInNursery(el).includes(name);
            const isLvlGreater = getLvl(el) >= minLvl;
            const isLvlLess = getLvl(el) < maxLvl;
            const isGenLess = getGencodeInfo(getGencodeInNursery(el), 0).max < (isGirl(el) ? girlMaxGen : boyMaxGen);
            const isSex = !sex || getSex(el) === sex;
            const isLetter = !letter || getLetterInNursery(el) === letter;
            const isShiny = isShinyInNursery(el);
            if (isGencode && isName && isLvlGreater && isLvlLess && isSex && isLetter && isGenLess && (!isShiny || allowedShiny)) {
                el.click();
                while (!isDisplay('div.previewpc')) {
                    await sleep(SHORT_DELAY);
                }
                if (!ability || document.querySelector('span.ability-text').textContent === ability) {
                    document.querySelector('div.pc-take').click();
                    await waitLoading();
                    return true;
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

    return false;
}

const takeFromNursery = async ({quantity = 1, gencode, name, number, minLvl, maxLvl, ability, sex, letter, girlMaxGen, boyMaxGen, allowedShiny}) => {
    await openNursery();

    const search = `${number ?? name} ${sex === 'girl' ? 'д' : sex === 'boy' ? 'м' : ''}${Boolean(sex) ? letter : ''}`

    await searchInNursery(search);

    let count = 0;
    for (let i = 0; i < quantity; i++) {
        if (await takePokemon({gencode, name, minLvl, maxLvl, ability, sex, letter, girlMaxGen, boyMaxGen, allowedShiny})) {
            count++
        } else {
            break;
        }
    }

    await closeModal(NURSERY);

    return count;
}

const putInNursery = async (count) => {
    await openNursery();

    for (let i = 0; i < count; i++) {
        const pokemon = getPokemonFromTeamInNursery();
        pokemon[pokemon.length - 1].click();
        await waitLoading();
    }

    await closeModal(NURSERY);
}

const putInNurseryByName = async (name) => {
    await openNursery();

    const pokemon = getPokemonFromTeamInNursery();
    pokemon.find(el => isHaveText('strong', name, el)).click();
    await waitLoading();
    await closeModal(NURSERY);
}

const healPokemon = async () => {
    findElementByText('div.npc-ql', 'Лечение').click();
    await waitLoading();

    findElementByText('div.sb-v', 'Вылечить всех')?.click();
    await waitLoading();
};

const putPokemonInNursery = async (name) => {
    if (name in EVOLVED_POKEMON_NAME) {
        await putInNurseryByName(EVOLVED_POKEMON_NAME[name]);
    } else {
        await putInNurseryByName(name);
    }
};

const makePokemonStarter = async (name) => {
    await openTeam();

    getPokemonSlotByName(name)?.click();

    await waitForVisible(POKEMON_INFO_SELECTOR);
    await clickPokemonInfoMenu(PokemonInfoMenu.MAKE_STARTER);
    await closePokemonInfo();

    await closeModal(POKEMON_TEAM);
    await closeModal(MY_TEAM);
};

const putAndTakePokemonFromNursery = async (name, maxLvl) => {
    await putPokemonInNursery(name);
    await takeFromNursery({name, maxLvl});
    await makePokemonStarter(name);
};

const withPokemonCenter = async (callback = () => {}) => {
    console.log('withPokemonCenter');

    const returnLocation = getLocation();

    status = 'isPokemonCenter';

    if (getLocation() === 'Склад') {
        await goTo('Дикая охота');
    } else {
        await goToPokemonCenter();
    }
    await healPokemon();

    await callback();

    await goTo(returnLocation);

    activateHuntingMode();
    status = '';
};

const getActionsByName = (name) => (
    Array.from(document.querySelectorAll('div.map-useable > div'))
        .find(el => el.textContent.includes(name))
)

const isActionOut = (name) => (
    getActionsByName(name).querySelector('p').textContent.startsWith('0/')
)

const close = async () => {
    await clickButton(BattleButtons.CLOSE);
}

const surrender = async () => {
    await clickButton(BattleButtons.SURRENDER);
    await sleep(SHORT_DELAY);
    await confirm();
    await close();
}

const isAggressivePokemon = () => (
    document.querySelector('div.location-wild').textContent.includes('Агрессивные покемоны')
)

const tryStopBattle = async () => {
    if (getButton(BattleButtons.CLOSE)) {
        await close();
    } else if (getButton(BattleButtons.SURRENDER)) {
        await surrender();
    }
}

const stopBattle = async (isStatus) => {
    while (status && !isStatus) {
        console.log('Wait stop battle', status);
        await sleep(SHORT_DELAY);
    }
    turnOffHuntingMode();
    await tryStopBattle();
    if (isAggressivePokemon()) {
        while (getButton(BattleButtons.SURRENDER)) {
            await tryStopBattle();
        }
    }
}

// ~~~~~~~~~~ Диалог ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

const getDialog = () => (
    document.querySelector('div#divMapDialog')
)

const clickNext = async () => {
    getDialog().querySelector('div.next-btn')?.click();
    await waitLoading();
}

const clickYes = async () => {
    getDialog().querySelector('i.fa-external-link-square')?.click();
    await waitLoading();
}

const clickOn = async (text) => {
    findElementByText('span.vxt', text, getDialog())?.click();
    await waitLoading();
};

const isQuestOnCoolDown = () => getDialog().textContent.includes('через');

const isQuestInProgress = () => getDialog().textContent.includes('осталось');

const getWaitingTime = () => {
    const text = getDialog().textContent;
    return Number(text.slice(text.indexOf('через') + 5, text.indexOf('мин')).trim()) * 60 * 1000;
}

const getProgressingTime = () => {
    const text = getDialog().textContent;
    return Number(text.slice(text.indexOf('осталось') + 8, text.indexOf('мин')).trim());
}

const givePokemon = async (name) => {
    await clickNext();
    await clickYes();
    while (getChooses().length === 0) {
        await sleep(SHORT_DELAY);
    }
    await selectPokemonByImgName(name, true);
}
// ~~~~~~~~~~ Чат ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

const openChat = async (name) => {
    findElementByText('.tips-right', name).click();
    while (!Boolean(document.querySelector('span#chatName')?.textContent.includes(name))) {
        await sleep(SHORT_DELAY);
    }
}

const getClanChat = () => (
    Array.from(document.querySelectorAll('div#clanChat .c-msg'))
        .reverse()
        .filter(el => el.querySelector('strong').textContent !== getAccountName())
        .map(el => {
            const players = el.querySelectorAll('strong')
            return {
                id: el.id,
                message: el.querySelector('span').textContent.toLowerCase().split(' '),
                isToMe: players.length === 2 && players[1].textContent === getAccountName()
            }
        })
)

const HI_MESSAGES = ['привет', 'ку', 'салам', 'добрый', 'доброе', 'кря', 'ведьма', 'ведьмы', 'ведьме', 'ведьму', 'спокойной']

const handleMessage = async () => {
    await waitStartGame();

    await openChat('Клан');

    const notifiedMessages = new Set();

    while (true) {
        const chat = getClanChat();

        for (const { id, message, isToMe } of chat) {
            if (!notifiedMessages.has(id) &&
                (HI_MESSAGES.some(msg => message.includes(msg)) || isToMe)) {
                notifiedMessages.add(id);
                playNewMessageAlert();
                break;
            }
        }

        await sleep(1000);
    }
}

// ~~~~~~~~~~ Окно ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

const createWindow = ({
    text,
    width = 220,
    buttons = [],
    closeButton = 'Закрыть',
    onClose = () => {}
}) => {
    let top = 80;
    let left = 110;
    if (getComputedStyle(document.querySelector('ul.logo-margin')).display === 'none') {
        top = 350;
        left = 22;
    }
    const style = document.createElement('style');
    style.textContent = `
      .fw-window {
        position: fixed;
        top: ${top}px;
        left: ${left}px;
        width: ${width}px;
        font-family: sans-serif;
        z-index: 999999;
        user-select: none;
        height: calc(100% - 150px);
      }

      .fw-body {
        padding: 16px;
        display: flex;
        flex-direction: column;
        flex-wrap: wrap;
        max-height: 100%;
        column-gap: 8px;
      }

      .fw-body button, .fw-text {
        color: #535353;
        font-weight: bold;
        background: #f1f0ec;
        border-radius: 5px;
        border: none;
        display: block;
        width: 100%;
        margin-bottom: 8px;
        padding: 6px;
        cursor: pointer;
        box-sizing: border-box;
      }
    `;

    document.head.appendChild(style);

    let startX, startY, startLeft, startTop;

    const onMouseMove = (e) => {
        win.style.left = startLeft + e.clientX - startX + 'px';
        win.style.top = startTop + e.clientY - startY + 'px';
    }

    const onMouseUp = () => {
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
    }

    const cleanup = () => {
        onClose();
        win.remove();
        style.remove();
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
    }

    const win = document.createElement('div');
    win.className = 'fw-window';

    const body = document.createElement('div');
    body.className = 'fw-body';

    if (text) {
        const textElem = document.createElement('div');
        textElem.className = 'fw-text';
        textElem.textContent = text;
        body.appendChild(textElem);
    }

    buttons.forEach(({label, onClick = () => {}}) => {
        const btn = document.createElement('button');
        btn.textContent = label;
        btn.onclick = onClick;
        body.appendChild(btn);
    });

    const closeBtn = document.createElement('button');
    closeBtn.textContent = closeButton;
    closeBtn.onclick = cleanup;
    body.appendChild(closeBtn);

    win.appendChild(body);
    document.body.appendChild(win);

    win.addEventListener('mousedown', (e) => {
        startX = e.clientX;
        startY = e.clientY;
        startLeft = win.offsetLeft;
        startTop = win.offsetTop;

        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
    });
};

const createHeaderButtons = ({buttons = []}) => {
    if (getComputedStyle(document.querySelector('ul.logo-margin')).display === 'none') {
        const nav = document.querySelector('div.nav-main');
        buttons.forEach(({label, onClick}) => {
            const div = document.createElement('div');
            div.className = 'tips menu';
            div.title = label;
            div.setAttribute('data-alter', label);
            div.onclick = onClick;
            nav.prepend(div);
        });
    }

    findElementByText('a', 'Поддержка').remove();
    findElementByText('a', 'Стратегии').remove();
    const nav = document.querySelector('ul.logo-margin');

    buttons.forEach(({label, onClick}) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        const em = document.createElement('em');
        em.textContent = label;
        a.onclick = onClick;
        a.appendChild(em);
        li.appendChild(a);
        nav.appendChild(li);
    });
};