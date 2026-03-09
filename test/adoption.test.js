import mongoose from 'mongoose';
import supertest from 'supertest';
import chai from 'chai';
import app from '../src/app.js';

const expect = chai.expect;
const requester = supertest(app);

describe('Testing Adoption Router', function () {
    this.timeout(15000);

    let testUser;
    let testPet;
    let testAdoptionId;

    // Crear un usuario y una mascota de prueba antes de los tests
    before(async function () {
        // Esperar a que la DB se conecte
        await new Promise(resolve => setTimeout(resolve, 3000));

        // Crear usuario de prueba
        const userRes = await requester.post('/api/users').send({
            first_name: 'Test',
            last_name: 'Adoption',
            email: `testadoption_${Date.now()}@test.com`,
            password: 'test123',
            role: 'user'
        });
        testUser = userRes.body.payload;

        // Crear mascota de prueba
        const petRes = await requester.post('/api/pets').send({
            name: 'TestPet',
            specie: 'dog',
            birthDate: '2020-01-01'
        });
        testPet = petRes.body.payload;
    });

    // Limpiar datos de prueba después de los tests
    after(async function () {
        try {
            if (testUser?._id) {
                await requester.delete(`/api/users/${testUser._id}`);
            }
            if (testPet?._id) {
                await requester.delete(`/api/pets/${testPet._id}`);
            }
            if (testAdoptionId) {
                // Limpiar la adopción directamente de la DB
                await mongoose.connection.collection('Adoptions').deleteOne({ _id: new mongoose.Types.ObjectId(testAdoptionId) });
            }
        } catch (error) {
            console.log('Error en cleanup:', error.message);
        }
    });

    describe('GET /api/adoptions', () => {
        it('Debe obtener todas las adopciones', async () => {
            const res = await requester.get('/api/adoptions');
            expect(res.status).to.equal(200);
            expect(res.body.status).to.equal('success');
            expect(res.body.payload).to.be.an('array');
        });
    });

    describe('GET /api/adoptions/:aid', () => {
        it('Debe devolver 404 para un ID de adopción inexistente', async () => {
            const fakeId = new mongoose.Types.ObjectId();
            const res = await requester.get(`/api/adoptions/${fakeId}`);
            expect(res.status).to.equal(404);
            expect(res.body.status).to.equal('error');
            expect(res.body.error).to.equal('Adoption not found');
        });
    });

    describe('POST /api/adoptions/:uid/:pid', () => {
        it('Debe devolver 404 si el usuario no existe', async () => {
            const fakeUserId = new mongoose.Types.ObjectId();
            const res = await requester.post(`/api/adoptions/${fakeUserId}/${testPet._id}`);
            expect(res.status).to.equal(404);
            expect(res.body.status).to.equal('error');
            expect(res.body.error).to.equal('user Not found');
        });

        it('Debe devolver 404 si la mascota no existe', async () => {
            const fakePetId = new mongoose.Types.ObjectId();
            const res = await requester.post(`/api/adoptions/${testUser._id}/${fakePetId}`);
            expect(res.status).to.equal(404);
            expect(res.body.status).to.equal('error');
            expect(res.body.error).to.equal('Pet not found');
        });

        it('Debe crear una adopción exitosamente', async () => {
            const res = await requester.post(`/api/adoptions/${testUser._id}/${testPet._id}`);
            expect(res.status).to.equal(200);
            expect(res.body.status).to.equal('success');
            expect(res.body.message).to.equal('Pet adopted');

            // Guardar el ID de la adopción para limpieza y tests posteriores
            const adoptions = await requester.get('/api/adoptions');
            const found = adoptions.body.payload.find(
                a => a.owner === testUser._id && a.pet === testPet._id
            );
            if (found) testAdoptionId = found._id;
        });

        it('Debe devolver 400 si la mascota ya fue adoptada', async () => {
            const res = await requester.post(`/api/adoptions/${testUser._id}/${testPet._id}`);
            expect(res.status).to.equal(400);
            expect(res.body.status).to.equal('error');
            expect(res.body.error).to.equal('Pet is already adopted');
        });
    });

    describe('GET /api/adoptions/:aid (con adopción existente)', () => {
        it('Debe obtener una adopción por su ID', async () => {
            if (!testAdoptionId) {
                return this.skip();
            }
            const res = await requester.get(`/api/adoptions/${testAdoptionId}`);
            expect(res.status).to.equal(200);
            expect(res.body.status).to.equal('success');
            expect(res.body.payload).to.have.property('owner');
            expect(res.body.payload).to.have.property('pet');
        });
    });
});
