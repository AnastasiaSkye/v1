// ==UserScript==
// @name         start-game
// @namespace    http://tampermonkey.net/
// @version      2025-12-19
// @description  try to take over the world!
// @author       You
// @match        https://www.orthrusonline.com/play/
// @icon         https://www.google.com/s2/favicons?sz=64&domain=orthrusonline.ru
// @grant        none
// @run-at       document-end
// @require      https://raw.githubusercontent.com/AnastasiaSkye/v1/master/utils.js
// @require      https://raw.githubusercontent.com/AnastasiaSkye/v1/master/constants.js
// @require      https://raw.githubusercontent.com/AnastasiaSkye/v1/master/common.js
// @require      https://raw.githubusercontent.com/AnastasiaSkye/v1/master/clan.js
// @require      https://raw.githubusercontent.com/AnastasiaSkye/v1/master/battle.js
// @require      https://raw.githubusercontent.com/AnastasiaSkye/v1/master/buy-fish-rod.js
// @require      https://raw.githubusercontent.com/AnastasiaSkye/v1/master/bakery.js
// @require      https://raw.githubusercontent.com/AnastasiaSkye/v1/master/headbutt.js
// ==/UserScript==

(function() {
    const locations = [
        'Покецентр',
        'Адемонт',
        'Цветочная поляна',
        'Долина Бэйт',
        'Курган Фей',
        'Залив Бурь',
        'Алабастия',
        'Виридиан',
        'Пьютер',
        'Церулин',
        'Лавендер',
        'Фуксия',
        'Главный холл',
        'Бассейн',
    ];

    const COMMON_POKEMON_LIST = [
        'Клефейри', 'Вульпикс', 'Ченси', 'Розалия', 'Банири', 'Котони', 'Фриллиш',
        'Флабебе', 'Фомантис', 'Эплин',
    ];

    startGame();

    getClanQuest();

    createHeaderButtons({
        buttons: [
            { label: 'Удочка', onClick: () => byFishRod() },
            { label: 'Пекарня', onClick: () => bakery() },
            { label: 'Выгрузить', onClick: () => getPokemonId() },
            { label: 'Локация', onClick: () => createWindow({
                    buttons: locations.map(loc => ({
                        label: loc,
                        onClick: () => goTo(loc, true),
                    }))
                }) },
            { label: 'Автобой', onClick: () => createBattleWindow({
                    breakLvl: 75,
                    upToLvlPokemon: 'Тир',
                    evolvePokemon: 'Бадью',
                    rarePokemonList: RARE_POKEMON_LIST,
                    rareGirlPokemonList: [],
                    catchPokemonList: [...COMMON_POKEMON_LIST, ...QUEST_POKEMON_LIST, ...ESCAPED_POKEMON_LIST, ...STARTER_POKEMON_LIST],
                    fairPokemonList: FAIR_POKEMON_LIST,
                    falseAttackPokemonImgName: 'scyther',
                    hypnosisPokemonImgName: 'gardevoir',
                    toxicPokemonImgName: 'quagsire',
                    pickUpPokemonImgName: '',
                    isWithAction: true
                }) },
        ]
    })
})();