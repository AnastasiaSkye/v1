const HEADBUTT_LOCATIONS = [
    'Алабастия',
    'Маршрут 1',
    'Виридиан',
    'Маршрут 22',
    'Маршрут 2',
    'Лесная низина',
    'Благоуханные деревья',
    'Светлая поляна',
    'Лесная тропа',
    'Гуща леса',
    'Просека',
    'Маршрут 11',
    'Вермилион',
    'Пьютер',
    'Маршрут 3',
    'Маршрут 4',
    'Церулин',
    'Городское кладбище',
    'Лавендер',
    'Маршрут 13',
    'Маршрут 14',
    'Маршрут 15',
    'Фуксия',
];

const goHeadButt = async () => {
    await waitStartGame();

    for (const location of HEADBUTT_LOCATIONS) {
        while (getLocation() !== location) {
            await goTo(location);
        }
        while (getActionsByName(HEADBUTT) || getLocation() !== location) {
            await sleep(SHORT_DELAY);
        }
        while (getButton(BattleButtons.SURRENDER) || status) {
            await sleep(SHORT_DELAY);
        }
        if (getButton(BattleButtons.CLOSE)) {
            await close();
            await sleep(SHORT_DELAY);
        }
        turnOffHuntingMode();
    }
};