const request = require('supertest');
const app = require('../../src/app');
const MenuController = require('../../src/controllers/menuController');
const MenuModel = require('../../src/models/menuModel');

jest.mock('../../src/models/menuModel');

describe('MenuController', () => {
    let menuController;

    beforeAll(() => {
        menuController = new MenuController();
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('GET /menus/:restaurantId', () => {
        it('should return the menu for a given restaurant', async () => {
            const restaurantId = '123';
            const mockMenu = [{ id: '1', name: 'Pizza', price: 10 }];
            MenuModel.findByRestaurantId.mockResolvedValue(mockMenu);

            const response = await request(app).get(`/menus/${restaurantId}`);

            expect(response.status).toBe(200);
            expect(response.body).toEqual(mockMenu);
            expect(MenuModel.findByRestaurantId).toHaveBeenCalledWith(restaurantId);
        });

        it('should return 404 if no menu found', async () => {
            const restaurantId = '123';
            MenuModel.findByRestaurantId.mockResolvedValue(null);

            const response = await request(app).get(`/menus/${restaurantId}`);

            expect(response.status).toBe(404);
            expect(response.body).toEqual({ message: 'Menu not found' });
        });
    });

    describe('GET /menus', () => {
        it('should return all menus', async () => {
            const mockMenus = [
                { id: '1', name: 'Pizza', price: 10 },
                { id: '2', name: 'Burger', price: 8 },
            ];
            MenuModel.findAll.mockResolvedValue(mockMenus);

            const response = await request(app).get('/menus');

            expect(response.status).toBe(200);
            expect(response.body).toEqual(mockMenus);
            expect(MenuModel.findAll).toHaveBeenCalled();
        });
    });
});