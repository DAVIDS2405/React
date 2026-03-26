import { type Hero, heroes, type Owner } from "./data/heroes.data";

const getHeroById = (id: number): Hero => {
	const hero = heroes.find((hero) => {
		return hero.id === id;
	});
	if (!hero) {
		throw new Error(`no existe este heroe`);
	}
	return hero;
};
console.log(getHeroById(1));

export const getHeroByOwner = (owner: Owner): Hero[] => {
	const hero = heroes.filter((hero) => {
		return hero.owner === owner;
	});

	return hero;
};
