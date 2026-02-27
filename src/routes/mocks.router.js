import { Router } from 'express';
import { generateMockPets } from '../mocks/mockingPets.js';
import { generateMockUsers } from '../mocks/mockingUsers.js';
import { usersService, petsService } from '../services/index.js';

const router = Router();

// GET /api/mocks/mockingpets — genera mascotas mock
router.get('/mockingpets', (req, res) => {
    try {
        const count = parseInt(req.query.count) || 100;
        const pets = generateMockPets(count);
        res.send({ status: 'success', payload: pets });
    } catch (error) {
        res.status(500).send({ status: 'error', error: error.message });
    }
});

// GET /api/mocks/mockingusers — genera 50 usuarios mock
router.get('/mockingusers', async (req, res) => {
    try {
        const count = parseInt(req.query.count) || 50;
        const users = await generateMockUsers(count);
        res.send({ status: 'success', payload: users });
    } catch (error) {
        res.status(500).send({ status: 'error', error: error.message });
    }
});

// POST /api/mocks/generateData — genera e inserta usuarios y mascotas en la DB
router.post('/generateData', async (req, res) => {
    try {
        const { users: usersCount, pets: petsCount } = req.body;
        if (!usersCount || !petsCount) {
            return res.status(400).send({ status: 'error', error: 'Se requieren los parámetros "users" y "pets"' });
        }

        // Generar datos mock
        const mockUsers = await generateMockUsers(parseInt(usersCount));
        const mockPets = generateMockPets(parseInt(petsCount));

        // Insertar usuarios en la DB (sin el _id falso, dejamos que Mongo lo genere)
        const usersToInsert = mockUsers.map(({ _id, ...user }) => user);
        const petsToInsert = mockPets.map(({ _id, ...pet }) => pet);

        const insertedUsers = [];
        for (const user of usersToInsert) {
            const result = await usersService.create(user);
            insertedUsers.push(result);
        }

        const insertedPets = [];
        for (const pet of petsToInsert) {
            const result = await petsService.create(pet);
            insertedPets.push(result);
        }

        res.send({
            status: 'success',
            message: `${insertedUsers.length} usuarios y ${insertedPets.length} mascotas generados e insertados correctamente`,
            payload: {
                users: insertedUsers.length,
                pets: insertedPets.length
            }
        });
    } catch (error) {
        res.status(500).send({ status: 'error', error: error.message });
    }
});

export default router;
