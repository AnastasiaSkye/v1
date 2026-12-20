const BAKERY_POKEMON_NAME = 'Осушение';
const BAKERY_POKEMON_IMG_NAME = 'wooper';

const completeBakeryQuest = async () => {
    await clickNext();
    await clickYes();
    await clickNext();
    await clickYes();
    await clickNext();
    await clickNext();
};

const bakery = async () => {
    await waitStartGame();
    await stopBattle();

    status = 'bakery';

    try {
        const currentLocation = getLocation();
        await goTo('Покецентр');
        await takeFromNursery({name: BAKERY_POKEMON_NAME, number: 194});

        await goTo('Пекарня');
        await go(['Пекарь']);

        await completeBakeryQuest();

        await goTo('Пекарня');
        await go(['Пекарь']);
        await givePokemon(BAKERY_POKEMON_IMG_NAME);

        await goTo(currentLocation);

        activateHuntingMode();
    } finally {
        status = '';
    }
};