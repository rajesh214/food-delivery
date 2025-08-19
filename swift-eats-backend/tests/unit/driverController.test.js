const request = require('supertest');
const app = require('../../src/app');
const DriverController = require('../../src/controllers/driverController');
const DriverModel = require('../../src/models/driverModel');

jest.mock('../../src/models/driverModel');

describe('DriverController', () => {
    let driverController;

    beforeAll(() => {
        driverController = new DriverController();
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('GET /drivers/:id', () => {
        it('should return driver details for a valid driver ID', async () => {
            const mockDriver = { id: '1', name: 'John Doe', status: 'active' };
            DriverModel.findById.mockResolvedValue(mockDriver);

            const response = await request(app).get('/drivers/1');

            expect(response.status).toBe(200);
            expect(response.body).toEqual(mockDriver);
            expect(DriverModel.findById).toHaveBeenCalledWith('1');
        });

        it('should return 404 for an invalid driver ID', async () => {
            DriverModel.findById.mockResolvedValue(null);

            const response = await request(app).get('/drivers/999');

            expect(response.status).toBe(404);
            expect(response.body).toEqual({ message: 'Driver not found' });
            expect(DriverModel.findById).toHaveBeenCalledWith('999');
        });
    });

    describe('POST /drivers/:id/location', () => {
        it('should update driver location successfully', async () => {
            const mockDriver = { id: '1', name: 'John Doe', status: 'active' };
            DriverModel.findById.mockResolvedValue(mockDriver);
            DriverModel.updateLocation = jest.fn().mockResolvedValue(mockDriver);

            const response = await request(app)
                .post('/drivers/1/location')
                .send({ latitude: 12.34, longitude: 56.78 });

            expect(response.status).toBe(200);
            expect(response.body).toEqual(mockDriver);
            expect(DriverModel.updateLocation).toHaveBeenCalledWith('1', { latitude: 12.34, longitude: 56.78 });
        });

        it('should return 404 if driver not found when updating location', async () => {
            DriverModel.findById.mockResolvedValue(null);

            const response = await request(app)
                .post('/drivers/999/location')
                .send({ latitude: 12.34, longitude: 56.78 });

            expect(response.status).toBe(404);
            expect(response.body).toEqual({ message: 'Driver not found' });
        });
    });
});