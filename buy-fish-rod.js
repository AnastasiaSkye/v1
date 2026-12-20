const FISHING_LOCATION_NAMES = ['Озеро Норк', 'Пляж Хаован'];

const BROKEN_FISHING_ROD = '[0/25]';

const FISHING_ROD_RESTOCK_DELAY = 30 * 60 * 1000;
const FISHING_DELAY = 5 * 60 * 1000;

const openBag = async () => {
    document.querySelector('div.inventory').click();
    await waitForVisible('div.inventory-flex');
}

const getItemsInBag = () => (
    Array.from(document.querySelectorAll('div.inventory-items div.item-box'))
        .filter(el => el.style['display'] !== 'none')
)

const findItemInBag = (name) => (
    getItemsInBag().find(el => (
        el.getAttribute('ui-bag-name')?.includes(name)
    ))
);

const buyFishingRod = async () => {
    const currentLocation = getLocation();
    await goTo('Слиндифф');
    await go(['Покемаркет', 'Продавец удочек']);

    await sleep(SHORT_DELAY);
    await buyInMarket('Деревянная удочка');

    await goTo(currentLocation);
};

const dropItemFromBag = async () => {
    document.querySelector('.inventory-drop').click();
    await sleep(LONG_DELAY);

    const input = document.querySelector('#ppr-int-count');
    input.value = 1;

    await sleep(LONG_DELAY);

    document.querySelector('#ppr-int-btn').click();
    await sleep(LONG_DELAY);
};

const restockFishingRod = async () => {
    await buyFishingRod();

    activateHuntingMode();
    await sleep(FISHING_ROD_RESTOCK_DELAY);

    await byFishRod();
};

const byFishRod = async () => {
    await waitStartGame();
    await stopBattle();

    status = 'byFishRod';

    try {
        await openBag();

        document.querySelector('a.bagnav.key').click();
        await sleep(SHORT_DELAY);

        const fishingRod = findItemInBag('Деревянная удочка');

        if (!fishingRod) {
            await closeModal('');
            await restockFishingRod();
            return;
        }

        fishingRod.click();
        await sleep(SHORT_DELAY);

        if (isHaveText('.inventory-page-title', BROKEN_FISHING_ROD)) {
            await dropItemFromBag();
            await closeModal('');
            await restockFishingRod();
            return;
        }

        await closeModal('');
        activateHuntingMode();

        if (FISHING_LOCATION_NAMES.includes(getLocation())) {
            await sleep(FISHING_DELAY);
            await byFishRod();
        }
    } finally {
        status = '';
    }
};
