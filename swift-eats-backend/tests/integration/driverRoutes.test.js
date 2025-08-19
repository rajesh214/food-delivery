const request = require('supertest');
const app = require('../../src/app'); // Adjust the path as necessary
const Driver = require('../../src/models/driverModel'); // Adjust the path as necessary

describe('Driver Routes', () => {
    beforeAll(async () => {
        // Setup database connection or mock database
    });

    afterAll(async () => {
        // Cleanup database or close connections
    });

    describe('GET /drivers/:id', () => {
        it('should return driver details for a valid driver ID', async () => {
            const driverId = 'validDriverId'; // Replace with a valid driver ID
            const response = await request(app).get(`/drivers/${driverId}`);
            expect(response.status).toBe(200);
            expect(response.body).toHaveProperty('id', driverId);
        });

        it('should return 404 for an invalid driver ID', async () => {
            const driverId = 'invalidDriverId';
            const response = await request(app).get(`/drivers/${driverId}`);
            expect(response.status).toBe(404);
        });
    });

    describe('POST /drivers/location', () => {
        it('should update driver location successfully', async () => {
            const driverLocation = {
                id: 'validDriverId', // Replace with a valid driver ID
                latitude: 19.0760,
                longitude: 72.8777
            };
            const response = await request(app).post('/drivers/location').send(driverLocation);
            expect(response.status).toBe(200);
            expect(response.body).toHaveProperty('message', 'Location updated successfully');
        });

        it('should return 400 for missing driver ID', async () => {
            const driverLocation = {
                latitude: 19.0760,
                longitude: 72.8777
            };
            const response = await request(app).post('/drivers/location').send(driverLocation);
            expect(response.status).toBe(400);
        });
    });
});