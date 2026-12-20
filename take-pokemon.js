const takePokemons = async (pokemon) => {
    await waitStartGame();

    await goToPokemonCenter();
    await openNursery();

    const length = getPokemonFromTeamInNursery().length;
    for (let i = 0; i < length - 1; i++) {
        const pokemon = getPokemonFromTeamInNursery();
        pokemon[pokemon.length - 1].click();
        await waitLoading();
    }

    const lastPokemon = getPokemonFromTeamInNursery()[0];
    const lastPokemonName =  lastPokemon.querySelector('strong').textContent;

    await takeFromNursery({
        name: pokemon[0],
        allowedShiny: true
    });

    await putInNurseryByName(lastPokemonName)

    for (let i = 1; i < pokemon.length; i++) {
        await takeFromNursery({
            name: pokemon[i],
            allowedShiny: true
        });
    }

    await closeModal(NURSERY);
    await makePokemonStarter(pokemon[0]);
}