const sec = 1000;
const min = 60 * sec;
const hour = 60 * min;

const CLAN_LIST_MODAL = 'Список кланов';
const CLAN_NAME = 'Незнающие побед';
const SELECTED_QUEST = 'Одолеть 200 диких покемонов';

const CLAN_BUTTON_SELECTOR = 'div.clist';
const CLAN_ROW_SELECTOR = 'tr.mini-clan';
const CLAN_MODAL_SELECTOR = 'div#clanMain';
const CURRENT_QUEST_SELECTOR = 'div.contract-choice';
const TIME_SELECTOR = '#cc-contract tt';
const QUEST_BUTTON_SELECTOR = 'a.contract-button';

const TIME_PATTERN = /(?:(\d+)\s*ч\.)?\s*(?:(\d+)\s*мин\.)?\s*(?:(\d+)\s*сек\.)?/;

const getDelay = () => {
    const [, hours = 0, minutes = 0, seconds = 0] =
        document.querySelector(TIME_SELECTOR).textContent.match(TIME_PATTERN);

    return hours * hour + minutes * min + seconds * sec;
};

/**
 * Запускает выбор квеста, когда срок предыдущего квеста оканчивается, запускается повторно
 * @param {string} selectedQuest Квест который будет выбран в клане
 * @param {string} clanName Имя клана
 */
const getClanQuest = async (selectedQuest = SELECTED_QUEST, clanName = CLAN_NAME) => {
    await waitStartGame();

    while (true) {
        document.querySelector(CLAN_BUTTON_SELECTOR).click();

        await waitForVisible(CLAN_ROW_SELECTOR);

        findElementByText(CLAN_ROW_SELECTOR, clanName)
            .querySelector('a')
            .click();

        await waitForVisible(CLAN_MODAL_SELECTOR);

        const currentQuest = document.querySelector(CURRENT_QUEST_SELECTOR);

        if (currentQuest) {
            const delay = getDelay();

            await closeModal(clanName);
            await closeModal(CLAN_LIST_MODAL);

            await sleep(delay + 1000);
            continue;
        }

        document.querySelector(QUEST_BUTTON_SELECTOR).click();

        await waitForVisible(CURRENT_QUEST_SELECTOR);

        findElementByText(CURRENT_QUEST_SELECTOR, selectedQuest).click();
        await confirm();

        while (!findElementByText('div.modal-header', clanName)) {
            await sleep(SHORT_DELAY);
        }
        await closeModal(clanName);
        await closeModal(CLAN_LIST_MODAL);

        await sleep(7 * hour + 1000);
    }
};

/*
const SHORT_DELAY = 200;

const sleep = ms => new Promise(r => setTimeout(r, ms));

const findElementByText = (selector, text, el = document) => {
    return Array.from(el.querySelectorAll(selector))
        .find(el => el.textContent.includes(text));
}

const waitForVisible = async (selector) => {
    while (!Boolean(document.querySelector(selector))) {
        await sleep(SHORT_DELAY);
    }
};

const waitForNotVisible = async (selector) => {
    while (Boolean(document.querySelector(selector))) {
        await sleep(SHORT_DELAY);
    }
};

const getPokemonSlots = () => (
    Array.from(document.querySelector('div.MT-content').querySelectorAll('div.pslot'))
)

const clickPokemonInfoMenu = async (text) => {
    findElementByText('ul.MPT-menu li', text).click();
    await sleep(SHORT_DELAY);
};

const confirm = async () => {
    await waitForVisible('button.alertable-ok');
    document.querySelector('button.alertable-ok').click();
    await sleep(SHORT_DELAY);
}

const waitClosePokemonInfo = async () => {
    await waitForNotVisible('div.mtp-info');
    await waitForVisible('div.pslot, div.empty-pslot');
}

const throwAway = async () => {
    await clickPokemonInfoMenu('Отпустить');
    await confirm();
    await waitClosePokemonInfo();
}

const clean = async () => {
    for (let i = 0; i < 6; i++) {
        getPokemonSlots()[0].click();
        await waitForVisible('div.mtp-info');
        await throwAway();
    }
}
*/