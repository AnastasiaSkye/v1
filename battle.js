const LEVEL_EXCESS = 0;
const MAX_ATTACKS = 7;
const MAX_POKEBALLS = 1;

const COMMON_TEXT = 'Стандарт';
const UP_TO_LEVEL_TEXT = 'До уровня';
const EVOLVE_TEXT = 'До эволюции';
const SHORT_TEXT = 'Короткий';
const STOP_TEXT = 'Остановить';

const FIRST_ROUND = 'Раунд 1';
const POKEMON_SEND_INTO_BATTLE_PATTERN = /В бой,\s+([^!]+)!/g;
const POKEMON_ATTACKS_TRAINER_PATTERN = /([^!.\s]+)\s+нападает на тренера!/;
const OPPONENT_POKEMON_WIN_MESSAGES = [
    'Агрессивный покемон одерживают победу!',
    'Дикий покемон одерживают победу!'
];
const NO_EFFECT = 'Нет эффекта';

const IS_WIN = 'одерживают победу!';
const IS_LOSE = 'не может продолжать бой!';
const IS_SLEEP = 'уснул';
const IS_WOKE_UP = 'проснулся';
const IS_CATCH = 'пойман';
const IS_POISON = 'отравлен';

const POKEBALL = 'Покебол';
const TECHNOBALL = 'Технобол';
const POTION = 'Зелье';
const HYPERPOTION = 'Гиперзелье';

const TOXIC_ATTACK = 'Яд';
const HYPNOSIS_ATTACK = 'Гипноз';
const HEADBUTT = 'Удар головой';
const HEAL_ATTACKS = ['Желание', 'Фотосинтез'];

const MUSEUM_OPPONENTS = [
    {
        name: 'Гравелер',
        weaknesses: ['Водный', 'Травяной', 'Ледяной', 'Боевой', 'Земляной', 'Стальной'],
        strength: ['Нормальный', 'Огненный', 'Летающий', 'Каменный', 'Ядовитый', 'Электрический']
    },
    {
        name: 'Клойстер',
        weaknesses: ['Травяной', 'Электрический', 'Боевой', 'Каменный'],
        strength: ['Водный', 'Ледяной']
    },
    {
        name: 'Кангасхан',
        weaknesses: ['Боевой'],
        strength: ['Призрачный']
    },
    {
        name: 'Аэродактиль',
        weaknesses: ['Водный', 'Электрический', 'Ледяной', 'Каменный', 'Стальной'],
        strength: ['Нормальный', 'Огненный', 'Ядовитый', 'Летающий', 'Насекомый', 'Земляной']
    },
    {
        name: 'Кробат',
        weaknesses: ['Электрический', 'Ледяной', 'Психический', 'Каменный'],
        strength: ['Ядовитый', 'Волшебный', 'Травяной', 'Боевой', 'Насекомый', 'Земляной']
    },
    {
        name: 'Мисдривус',
        weaknesses: ['Призрачный', 'Тёмный'],
        strength: ['Ядовитый', 'Насекомый', 'Нормальный', 'Боевой']
    },
    {
        name: 'Глайгер',
        weaknesses: ['Ледяной', 'Водный'],
        strength: ['Боевой', 'Ядовитый', 'Насекомый', 'Электрический', 'Земляной']

    },
    {
        name: 'Стиликс',
        weaknesses: ['Огненный', 'Водный', 'Боевой', 'Земляной'],
        strength: ['Нормальный', 'Летающий', 'Психический', 'Насекомый', 'Драконий', 'Стальной', 'Волшебный', 'Каменный', 'Электрический', 'Ядовитый']
    },
]

const STAT_BAR_SELECTOR = 'div.statbar';

const BATTLE_DELAY = 1000;

let prevTime;
let sumTime = 0;
let countBattles = 0;
let countPokemons = {};

const countTime = () => {
    const currentTime = Date.now();

    if (prevTime) {
        sumTime += currentTime - prevTime;
        countBattles++;

        console.log('Время:', sumTime / 60 / 1000, 'минут');
        console.log('Битвы:', countBattles);
        console.log('Покемон нападает каждые:', sumTime / countBattles / 1000, 'секунд');
    }

    prevTime = currentTime;
};

const countPokemon = (opponentName) => {
    if (opponentName in countPokemons) {
        countPokemons[opponentName] += 1;
    } else {
        countPokemons[opponentName] = 1;
    }
    console.log(JSON.stringify(countPokemons, null, 2));
}

const isMobileBattle = () => (
    document.querySelector('div#battle').className.includes('device')
)

const isBattleGoingOn = () => (
    Boolean(document.querySelector('.timerbutton'))
)

const getBattleLog = () => (
    document.querySelector('div.battleLog_inner')?.textContent ?? ''
)

const isBattleStart = () => {
    const battleLog = getBattleLog();

    return battleLog.startsWith(FIRST_ROUND) || battleLog.endsWith(FIRST_ROUND);
};

const isLost = () => (
    OPPONENT_POKEMON_WIN_MESSAGES.some((message) => getBattleLog().includes(message))
)

const isWin = () => (
    getBattleLog().includes(`${getAccountName()} ${IS_WIN}`)
)

const isLose = (name) => (
    getBattleLog().includes(`${name} ${IS_LOSE}`)
)

const isPoison = (name) => (
    getBattleLog().includes(`${name} ${IS_POISON}`) ||
    getBattleLog().includes(`${name} сильно ${IS_POISON}`)
)

const isCatch = () => (
    getBattleLog().includes(IS_CATCH)
)

const isSleep = (name) => {
    const battleLog = getBattleLog();

    if (isMobileBattle()) {
        const sleepIndex = battleLog.indexOf(`${name} ${IS_SLEEP}`);
        const wokeUpIndex = battleLog.indexOf(`${name} ${IS_WOKE_UP}`);

        return sleepIndex < wokeUpIndex;
    }

    const sleepIndex = battleLog.lastIndexOf(`${name} ${IS_SLEEP}`);
    const wokeUpIndex = battleLog.lastIndexOf(`${name} ${IS_WOKE_UP}`);

    return sleepIndex > wokeUpIndex;
};

const getName = () => {
    const battleLog = getBattleLog();

    let match;
    let lastName;

    while ((match = POKEMON_SEND_INTO_BATTLE_PATTERN.exec(battleLog)) !== null) {
        lastName = match[1].trim();

        if (isMobileBattle()) {
            return lastName;
        }
    }

    return lastName;
};

const getOpponentName = () => (
    getBattleLog().match(POKEMON_ATTACKS_TRAINER_PATTERN)?.[1].trim()
)

const getImgName = () => {
    const images = document.querySelector('.innerbattle')?.querySelectorAll('img');

    return getNameFromSrc(images[1]?.src);
};

const findStatBarOfPokemon = (name) => {
    const statBars = document.querySelectorAll(STAT_BAR_SELECTOR);

    return statBars.length > 1
        ? findElementByText(STAT_BAR_SELECTOR, name)
        : null;
};

const isShiny = (name) => Boolean(
    findStatBarOfPokemon(name)?.querySelector('strong em')?.textContent
);

const getLvlInBattle = (name) => Number(
    findStatBarOfPokemon(name)?.querySelector('strong small')?.textContent
        .replace('ур.', '')
);

const getMaxHP = (name) => (
    findStatBarOfPokemon(name)
        ?.querySelector('.hptext')
        ?.textContent
        .split('/')[1]
)

const getStartHP = (name) => (
    findStatBarOfPokemon(name)
        ?.querySelector('.hptext')
        ?.textContent
        .split('/')[0]
)

const getHP = (name) => {
    const max = getMaxHP(name);
    const battleLog = getBattleLog();

    let hp = max;

    for (const line of battleLog.split('!')) {
        const damage = line.match(new RegExp(`^${name} теряет (\\d+) здоровья$`));
        const heal = line.match(new RegExp(`^${name} восстанавливает (\\d+) здоровья$`));

        if (damage) {
            hp -= Number(damage[1]);
        } else if (heal) {
            hp = Math.min(max, hp + Number(heal[1]));
        }
    }

    return hp;
};

const isOneHP = (name) => getHP(name) === 1;

const getNextPoisonDamage = (name) => {
    const damages = [];
    const parts = getBattleLog().split('!');

    for (let i = 1; i < parts.length - 1; i++) {
        if (parts[i].includes(`Отравление наносит урон по ${name}`)) {
            const damage = parts[i - 1].match(new RegExp(`${name} теряет (\\d+) здоровья$`));

            damages.push(Number(damage[1]))
        }
    }

    console.log(damages)
    if (damages.length < 0) {
        return;
    }

    return damages.at(-1) + damages.at(0)
}

const isFailByPoisonOnNextRound = (name) => {
    if (!isPoison(name)) {
        return false;
    }

    const currentHP = getHP(name);
    const nextPoisonDamage = getNextPoisonDamage(name);
    console.log('isFailByPoisonOnNextRound', currentHP, nextPoisonDamage)

    return currentHP <= nextPoisonDamage;
}

const isStartHalfHP = (name) => getStartHP(name) <= (getMaxHP(name) / 2);

const isLVL = (lvl, name) => (
    getLvlInBattle(name) === lvl
)

const getAttacks = () => (
    Array.from(document.querySelectorAll('div.bp-movelist div.mtmove'))
)

const isCanAttack = () => (
    isBattleGoingOn() && getAttacks().some(attack => !isCurrentAttackDisabled(attack))
)

const isAllAttackStatus = () => (
    getAttacks().every(attack => isCurrentAttackStatus(attack) || isAttackWithName(attack, FALSE_ATTACK))
);

const isAttackEnd = (name) => {
    const attack = getAttacks().find(attack => isAttackWithName(attack, name));

    if (!attack) {
        console.log('Не найдена атака', name);
        return false;
    }

    return isCurrentAttackEnd(attack);
}

const isNotEffectiveAttack = (attack) => {
    const name = attack.querySelector('h5').textContent;

    const parts = getBattleLog().split('!');
    if (isMobileBattle()) {
        for (const part of parts) {
            if (part.includes(NO_EFFECT) && part.includes(`использует ${name}`)) {
                return true;
            }
        }
        return false;
    }

    //Сбор использует Иссушающий разряд!Нет эффекта против Джеодуд... Джеодуд использует Защитная стойка!"
    for (let i = 0; i < parts.length - 1; i++) {
        if (parts[i].includes(`использует ${name}`) && parts[i + 1].includes(NO_EFFECT)) {
            return true;
        }
    }
    return false;

}

const getAvailableAttacks = () => (
    getAttacks()
        .filter(attack =>
            !isCurrentAttackDisabled(attack) &&
            !isNotEffectiveAttack(attack)
        )
);

const canUseAttack = (attack, selectedAttack) => {
    const isStatus = Boolean(isCurrentAttackStatus(attack));
    const isFalseAttack = isAttackWithName(attack, FALSE_ATTACK);
    const isSelected = isAttackWithName(attack, selectedAttack);

    return (
        (isSelected || !selectedAttack) &&
        (!isStatus || selectedAttack) &&
        (!isFalseAttack || selectedAttack)
    );
};

const useAttack = (attack, logName = '') => {
    attack.click();
    console.log('Атаковали', logName || getAttackName(attack));

    return true;
};

const tryAttack = (name) => {
    for (const attack of getAvailableAttacks()) {
        if (!canUseAttack(attack, name)) {
            continue;
        }

        return useAttack(attack, name);
    }

    console.log('Нет доступных атак', name);
    console.log(JSON.stringify(getAvailableAttacks().map(el => getAttackName(el))));

    return false;
};

const tryAttacks = (opponentInfo, unableResisted) => {
    const attack = getAvailableAttacks()
        .filter(attack => unableResisted || isAttackNotResisted(getAttackType(attack), opponentInfo))
        .map(attack => ({
            attack,
            isGood: isAttackEffective(getAttackType(attack), opponentInfo),
        }))
        .sort((a, b) => Number(b.isGood) - Number(a.isGood))
        .find(({attack}) => canUseAttack(attack));

    if (!attack) {
        console.log('Нет доступных атак');
        console.log(JSON.stringify(getAvailableAttacks().map(el => getAttackName(el))), JSON.stringify(opponentInfo));

        return false;
    }

    return useAttack(attack.attack);
};

const tryHeal = () => {
    const attackNames = getAvailableAttacks().map(el => getAttackName(el));
    const name = attackNames.find(name => HEAL_ATTACKS.includes(name));
    if (name) {
        return tryAttack(name);
    }

    return false;
};

const tryStatusAttack = () => {
    const name = getAttackName(getAvailableAttacks().find(el => isCurrentAttackStatus(el)));
    if (name) {
        return tryAttack(name);
    }

    return false;
};

const getOpponentInfo = () => (
    MUSEUM_OPPONENTS.find(({name}) => name === getOpponentName()) ?? {
        weaknesses: [],
        strength: [],
    }
);

const isAttackEffective = (attackType, opponentInfo) => (
    opponentInfo.weaknesses.includes(attackType)
);

const isAttackNotResisted = (attackType, opponentInfo) => (
    !opponentInfo.strength.includes(attackType)
);

const findBestPokemon = (slotsInfo, opponentInfo) => (
    slotsInfo.find(({canSelect, attackTypes}) =>
        canSelect &&
        attackTypes.some(type => isAttackEffective(type, opponentInfo))
    ) ?? slotsInfo.find(({canSelect, attackTypes}) =>
        canSelect &&
        attackTypes.some(type => isAttackNotResisted(type, opponentInfo))
    )
);

const findPokemonByOpponentInfo = async (opponentInfo) => {
    const slotsInfo = await getSlotsInfo();
    console.log('replacePokemon', JSON.stringify(slotsInfo, null, 2));

    const bestPokemon = findBestPokemon(slotsInfo, opponentInfo);
    console.log('findBestPokemon', bestPokemon)

    if (!bestPokemon) {
        const pokemon = slotsInfo.find(({canSelect}) => canSelect);
        console.log('findPokemon', pokemon)
        return {pokemon}
    }

    return {bestPokemon};
};

const completeExcavations = async () => {
    console.log('Проиграли');
    playErrorAlert();
    await stopBattle(true);
    await go['Завершить раскопки'];
    //await confirm();
};

const replace = async (imgName, canSelectZero) => {
    console.log('replace', imgName)
    await clickButton(BattleButtons.REPLACE);
    while (getChooses().length === 0) {
        await sleep(SHORT_DELAY);
    }
    await selectPokemonByImgName(imgName, canSelectZero);
}

const finishBattle = async (callback) => {
    console.log('finishBattle')
    await stopBattle(true);

    await withPokemonCenter(callback);
};

const isLostOrLoseBlock = async (name) => {
    if (isLost() || isLose(name)) {
        console.log('Проиграли')
        await finishBattle();
        return true;
    }
    return false;
}

const tryUsePokeball = async (pokeballName) => {
    if (!getButton(BattleButtons.INVENTORY)) {
        return false;
    }

    getButton(BattleButtons.INVENTORY).click();
    await waitForVisible(CHOOSE_CARD_SELECTOR);

    const pokeball = getImgByTitle(pokeballName)
        ?? getImgByTitle(POKEBALL);

    if (!pokeball) {
        console.error('Нет покеболов');
        return false;
    }

    pokeball.click();
    console.log(pokeballName);

    return true;
}


const selectPotion = (potionName) => {
    const potion = getImgByTitle(potionName)
        ?? getImgByTitle(POTION);

    if (!potion) {
        console.error('Нет зелий');
        return false;
    }

    potion.click();
    console.log(potionName);

    return true;
};

const standartBattle = async () => {
    while (true) {
        const name = getName();

        if (isCanAttack() && !tryAttack()) {
            await finishBattle();
            break;
        }

        if (await isLostOrLoseBlock(name) || isWin() || !isBattleGoingOn()) {
            break;
        }

        await sleep(BATTLE_DELAY);
    }
}

const prepareOpponent = async () => {
    console.log('prepareOpponent', getOpponentName());

    while (true) {
        console.log('prepareOpponent цикл');

        const name = getName();
        const opponentName = getOpponentName();

        if (await isLostOrLoseBlock(name) || isWin()) {
            break;
        }

        if (isFailByPoisonOnNextRound(opponentName)) {
            console.log('prepareOpponent конец цикла - успех');
            return true;
        }

        if (isCanAttack() && !isPoison(opponentName)) {
            if (!tryAttack(TOXIC_ATTACK)){
                await finishBattle();
                break;
            }
        } else if (isCanAttack() && isPoison(opponentName)) {
            if (!tryStatusAttack()) {
                await finishBattle();
                break;
            }
        }

        await sleep(BATTLE_DELAY);
    }

    console.log('prepareOpponent конец цикла - провал');
    return false;
};

const startLeveling = async (pickUpPokemonImgName, toxicPokemonImgName) => {
    console.log('startLeveling', getName());
    status = 'isStartLeveling';

    const imgName = getImgName();

    if (isAllAttackStatus() && TOXIC_ATTACK_IMMUNE_POKEMON_LIST.includes(getOpponentName())) {
        await replace(pickUpPokemonImgName ?? toxicPokemonImgName);
        await standartBattle();

        status = '';
        return;
    }

    await replace(toxicPokemonImgName);

    if (await prepareOpponent()) {
        turnOffHuntingMode();

        await replace(imgName);
        await standartBattle();

        activateHuntingMode();
    }

    status = '';
    console.log('startLeveling конец');
};

const startLevelingBlock = async (pickUpPokemonImgName, toxicPokemonImgName) => {
    if (!isBattleGoingOn()) {
        return;
    }

    const name = getName();
    const opponentName = getOpponentName();
    const levelDifference = getLvlInBattle(name) - getLvlInBattle(opponentName);

    if (levelDifference <= LEVEL_EXCESS || (isCanAttack() && isAllAttackStatus())) {
        await startLeveling(pickUpPokemonImgName, toxicPokemonImgName);
        return true;
    }
};

const catchPokemon = async (falseAttackPokemonImgName, hypnosisPokemonImgName, pokeballName = POKEBALL) => {
    console.log('catchPokemon', getOpponentName());
    status = 'isCatch';

    countPokemon(getOpponentName());

    let count = 0;

    turnOffHuntingMode();

    if (!FALSE_ATTACK_IMMUNE_POKEMON_LIST.includes(getOpponentName())) {
        await replace(falseAttackPokemonImgName);

        while (count < MAX_ATTACKS) {
            console.log('catchPokemon цикл 1', count);
            const name = getName();
            const opponentName = getOpponentName();

            if (isOneHP(opponentName) || (isCanAttack() && isAttackEnd(FALSE_ATTACK))) {
                break;
            }

            if (isWin()) {
                console.log('catchPokemon конец цикл 1 - противник самоуничтожился', count);
                status = '';
                return;
            }

            if (isCanAttack()) {
                count++;
                tryAttack(FALSE_ATTACK);
            }

            if (isLose(name)) {
                console.log('Проиграли');
                break;
            }

            await sleep(BATTLE_DELAY);
        }
        console.log('catchPokemon конец цикл 1');
    }

    if (falseAttackPokemonImgName !== hypnosisPokemonImgName) {
        await replace(hypnosisPokemonImgName, true);
    }

    let count2 = 0;
    let countPokeball = 0;

    while (true) {
        console.log('catchPokemon цикл 2')
        const name = getName();
        const opponentName = getOpponentName();

        if (!isOneHP(opponentName) && pokeballName !== POKEBALL) {
            await catchPokemon(falseAttackPokemonImgName, hypnosisPokemonImgName, pokeballName);
            break;
        }

        if (isCanAttack() && !isSleep(opponentName) && count2 < MAX_ATTACKS) {
            count2++;
            tryAttack(HYPNOSIS_ATTACK);
        } else if (getButton(BattleButtons.INVENTORY)) {
            const currentPokeballName =
                isPokemonInList(opponentName, HARD_TO_CATCH_POKEMON_LIST) &&
                countPokeball < MAX_POKEBALLS ?
                    POKEBALL :
                    pokeballName;
            if (await tryUsePokeball(currentPokeballName)) {
                countPokeball++;
            }
        }

        if (isCatch()) {
            await finishBattle(async () => {
                await putInNursery(1);
            });
            break;
        }

        if (await isLostOrLoseBlock(name) || isWin()) {
            break;
        }

        await sleep(BATTLE_DELAY);
    }

    status = '';
}

const catchBlock = async (rarePokemonList, rareGirlPokemonList, rareBoyPokemonList, catchPokemonList, fairPokemonList, falseAttackPokemonImgName, hypnosisPokemonImgName) => {
    const opponentName = getOpponentName();
    const girl = isGirl(findStatBarOfPokemon(opponentName) ?? undefined);
    const boy = isBoy(findStatBarOfPokemon(opponentName) ?? undefined);

    if (
        isPokemonInList(opponentName, rarePokemonList) ||
        (isShiny(opponentName) && isPokemonInList(opponentName, [...catchPokemonList, ...rareGirlPokemonList, ...rareBoyPokemonList])) ||
        (girl && isPokemonInList(opponentName, rareGirlPokemonList)) ||
        (boy && isPokemonInList(opponentName, rareBoyPokemonList))
    ) {
        await catchPokemon(falseAttackPokemonImgName, hypnosisPokemonImgName, TECHNOBALL);
        return true;
    }
    if (
        isPokemonInList(opponentName, catchPokemonList) ||
        isShiny(opponentName) ||
        (boy && isPokemonInList(opponentName, rareGirlPokemonList)) ||
        (girl && isPokemonInList(opponentName, rareBoyPokemonList)) ||
        (IS_FAIR && isPokemonInList(opponentName, fairPokemonList))
    ) {
        await catchPokemon(falseAttackPokemonImgName, hypnosisPokemonImgName);
        return true;
    }
}

const battleChampionRoad = async () => {
    while (getLocation() === 'Дорога чемпиона') {
        await sleep(BATTLE_DELAY);
    }
}

const battleMuseum = async () => {
    status = 'isMuseum';

    let unableResisted = false;

    while (getLocation() === 'Раскопки') {
        const name = getName();
        const opponentInfo = getOpponentInfo();

        if (isStartHalfHP(name) && isCanAttack() && tryHeal()) {
            await sleep(BATTLE_DELAY);
            continue;
        }

        if ((isCanAttack() && !tryAttacks(opponentInfo, unableResisted)) || isLose(name)) {
            const {bestPokemon, pokemon} = await findPokemonByOpponentInfo(opponentInfo);
            const newPokemon = bestPokemon ?? pokemon;

            if (!bestPokemon) {
                unableResisted = true;
            }

            if (!newPokemon) {
                await completeExcavations();
                break;
            }

            if (newPokemon.name !== name) {
                await replace(newPokemon.imgName, isLose(name));
                await makePokemonStarter(newPokemon.name);
            }
        } else if (isLost()) {
            await completeExcavations();
            break;
        }

        await sleep(BATTLE_DELAY);
    }

    status = '';
};

const battle = async ({
                          label = COMMON_TEXT,
                          breakLvl,
                          nameTakenPokemon,
                          isUpToLvl = false,
                          isEvolve = false,
                          isShort = false,
                          rarePokemonList = [],
                          rareGirlPokemonList = [],
                          rareBoyPokemonList = [],
                          catchPokemonList = [],
                          fairPokemonList = [],
                          falseAttackPokemonImgName,
                          hypnosisPokemonImgName,
                          toxicPokemonImgName,
                          pickUpPokemonImgName,
                          isWithAction = false,
                      }) => {
    let stop = false;

    await waitStartGame();

    createWindow({
        buttons: [{label}],
        closeButton: STOP_TEXT,
        onClose: () => {
            stop = true;
        },
    });

    while (!stop) {
        try {
            if (getLocation() === 'Дорога чемпиона') {
                await battleChampionRoad();
                continue;
            }

            if (getLocation() === 'Раскопки') {
                await battleMuseum();
                continue;
            }

            const name = getName();
            const battleStarted = isBattleStart();

            if (battleStarted) {
                countTime(); // сбор статистики
            }

            if (isWithAction && !isBattleGoingOn() && getActionsByName(HEADBUTT)) {
                if (isActionOut(HEADBUTT)) {
                    await finishBattle();
                }
                getActionsByName(HEADBUTT).click();
                console.log(HEADBUTT);
            }

            if (!isShort && await catchBlock(rarePokemonList, rareGirlPokemonList, rareBoyPokemonList, catchPokemonList, fairPokemonList, falseAttackPokemonImgName, hypnosisPokemonImgName)) {
                continue;
            }

            if (isEvolve || isUpToLvl) {
                const shouldStop =
                    isEvolve
                        ? isPokemonInList(name, Object.values(EVOLVED_POKEMON_NAME))
                        : isLVL(breakLvl, name);

                if (shouldStop) {
                    await finishBattle(async () => {
                        await putAndTakePokemonFromNursery(nameTakenPokemon, breakLvl);
                    });
                    continue;
                }
            }

            if ((isEvolve || isUpToLvl) && await startLevelingBlock(pickUpPokemonImgName, toxicPokemonImgName)) {
                continue;
            }

            if (isBattleGoingOn()) {
                await standartBattle();
            }

            await sleep(BATTLE_DELAY);
        } catch (error) {
            playErrorAlert();
            console.error(error);

            activateHuntingMode();
            await sleep(BATTLE_DELAY);
        }
    }
    console.log('stop', stop)
};

/**
 * Создает окно с кнопками запускающими автобой, есть режим Стандарт, До уровня, До эволюции, Короткий(без ловли покемонов)
 * Для ловли покемонов и подготовки противника (До эволюции) необходимо,
 * чтобы в команде был 123. Сайтер с атакой Ложный удар
 * @param {number} breakLvl Уровень при котором происходит замена покемона (До уровня)
 * @param {string} upToLvlPokemon Имя покемона на которого будет заменён текущий когда он либо достигнет необходимого уровня (До уровня)
 * @param {string} evolvePokemon Имя покемона на которого будет заменён текущий когда он либо достигнет необходимой эволюции (До эволюции)
 * @param {string[]} rarePokemonList Список покемонов которые ловятся технобол
 * @param {string[]} rareGirlPokemonList Список покемонов девочек которые ловятся технобол
 * @param {string[]} rareBoyPokemonList Список покемонов мальчиков которые ловятся технобол
 * @param {string[]} catchPokemonList Список покемонов которые ловятся покеболом
 * @param {string[]} fairPokemonList Список покемонов которые ловятся для ярмарки
 * @param {string} falseAttackPokemonImgName Имя изображения покемона с атакой Ложный удар
 * @param {string} hypnosisPokemonImgName Имя изображения покемона с атакой Гипноз
 * @param {string} toxicPokemonImgName Имя изображения покемона с атакой Яд который используется при подготовке покемона
 * @param {string} pickUpPokemonImgName Имя изображения покемона со способностью Сбор предметов который используется при подготовке покемона, если Яд неэффективен
 * @param {boolean} isWithAction Разрешить взаимодействовать с миром используя атаки
 */
const createBattleWindow = ({
                                breakLvl,
                                upToLvlPokemon,
                                evolvePokemon,
                                rarePokemonList = [],
                                rareGirlPokemonList = [],
                                rareBoyPokemonList = [],
                                catchPokemonList = [],
                                fairPokemonList = [],
                                falseAttackPokemonImgName,
                                hypnosisPokemonImgName,
                                toxicPokemonImgName,
                                pickUpPokemonImgName,
                                isWithAction,
                            }) => {
    createWindow({
        buttons: [
            {
                label: COMMON_TEXT,
                onClick: () => battle({
                    rarePokemonList,
                    rareGirlPokemonList,
                    rareBoyPokemonList,
                    catchPokemonList,
                    fairPokemonList,
                    falseAttackPokemonImgName,
                    hypnosisPokemonImgName,
                    isWithAction
                }),
            },
            {
                label: UP_TO_LEVEL_TEXT,
                onClick: () => battle({
                    label: UP_TO_LEVEL_TEXT,
                    breakLvl,
                    nameTakenPokemon: upToLvlPokemon,
                    isUpToLvl: true,
                    rarePokemonList,
                    rareGirlPokemonList,
                    rareBoyPokemonList,
                    catchPokemonList,
                    fairPokemonList,
                    falseAttackPokemonImgName,
                    hypnosisPokemonImgName,
                    toxicPokemonImgName,
                    pickUpPokemonImgName,
                    isWithAction,
                }),
            },
            {
                label: EVOLVE_TEXT,
                onClick: () => battle({
                    label: EVOLVE_TEXT,
                    nameTakenPokemon: evolvePokemon,
                    isEvolve: true,
                    rarePokemonList,
                    rareGirlPokemonList,
                    rareBoyPokemonList,
                    catchPokemonList,
                    fairPokemonList,
                    falseAttackPokemonImgName,
                    hypnosisPokemonImgName,
                    toxicPokemonImgName,
                    pickUpPokemonImgName,
                    isWithAction,
                }),
            },
            {
                label: SHORT_TEXT,
                onClick: () => battle({
                    label: SHORT_TEXT,
                    isShort: true,
                }),
            },
        ],
    });
};


/*
// ==UserScript==
// @name         start-game
// @namespace    http://tampermonkey.net/
// @version      2025-12-19
// @description  try to take over the world!
// @author       You
// @match        https://www.orthrusonline.ru/play/
// @icon         https://www.google.com/s2/favicons?sz=64&domain=orthrusonline.ru
// @grant        none
// @run-at       document-end
// @require      https://mega-orel.ru/utils.js
// @require      https://mega-orel.ru/constants.js
// @require      https://mega-orel.ru/common.js
// @require      https://mega-orel.ru/battle.js
// ==/UserScript==

(function() {
    startGame();

    createHeaderButtons({
        buttons: [
            { label: 'Автобой', onClick: () => createBattleWindow({}) },
        ]
    })
})();
 */

