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

const isHaveText = (selector, text, el = document) => (
    el.querySelector(selector)?.textContent?.includes(text)
)

const isDisplay = (selector, el = document) => (
    el.querySelector(selector)?.style?.['display'] !== 'none'
)

const hasIntersection = (a, b) => {
    const setB = new Set(b);
    return a.some(item => setB.has(item));
};

const playErrorAlert = () => {
    new Audio('https://cdn.freesound.org/previews/770/770227_6998976-lq.mp3').play();
}

const playNewMessageAlert = () => {
    new Audio('https://cdn.freesound.org/previews/201/201159_3659362-lq.mp3').play();
}