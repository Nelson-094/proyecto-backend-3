import { faker } from '@faker-js/faker';

const SPECIES = ['dog', 'cat', 'bird', 'rabbit', 'hamster', 'fish', 'turtle'];

export const generateMockPets = (count = 100) => {
    const pets = [];
    for (let i = 0; i < count; i++) {
        pets.push({
            _id: faker.database.mongodbObjectId(),
            name: faker.animal.petName(),
            specie: SPECIES[Math.floor(Math.random() * SPECIES.length)],
            birthDate: faker.date.past({ years: 10 }),
            adopted: false,
            owner: null,
            image: ''
        });
    }
    return pets;
};
