const request = require('supertest');
const app = require('../../src/app');
const MenuModel = require('../../src/models/menuModel');

describe('Menu Routes Integration Tests', () => {
    beforeAll(async () => {
        // Setup database connection and any necessary seed data
    });

    afterAll(async () => {
        // Cleanup database and close connections
    });

    describe('GET /menus/:restaurantId', () => {
        it('should return the menu for a given restaurant', async () => {
            const restaurantId = '12345'; // Example restaurant ID
            const response = await request(app).get(`/menus/${restaurantId}`);
            expect(response.status).toBe(200);
            expect(response.body).toHaveProperty('menu');
            expect(response.body.menu).toBeInstanceOf(Array);
        });

        it('should return 404 if restaurant does not exist', async () => {
            const restaurantId = 'nonexistent'; // Non-existent restaurant ID
            const response = await request(app).get(`/menus/${restaurantId}`);
            expect(response.status).toBe(404);
            expect(response.body).toHaveProperty('error', 'Restaurant not found');
        });
    });

    describe('POST /menus', () => {
        it('should create a new menu for a restaurant', async () => {
            const newMenu = {
                restaurantId: '12345',
                items: [
                    { name: 'Pizza', price: 10.99 },
                    { name: 'Burger', price: 8.99 },
                ],
            };
            const response = await request(app).post('/menus').send(newMenu);
            expect(response.status).toBe(201);
            expect(response.body).toHaveProperty('message', 'Menu created successfully');
        });

        it('should return 400 if menu data is invalid', async () => {
            const invalidMenu = {
                restaurantId: '12345',
                items: [], // Empty items array
            };
            const response = await request(app).post('/menus').send(invalidMenu);
            expect(response.status).toBe(400);
            expect(response.body).toHaveProperty('error', 'Menu items are required');
        });
    });
});