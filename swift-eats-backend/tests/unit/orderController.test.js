const request = require('supertest');
const app = require('../../src/app');
const OrderController = require('../../src/controllers/orderController');
const orderService = require('../../src/services/orderService');

jest.mock('../../src/services/orderService');

describe('OrderController', () => {
    let orderController;

    beforeEach(() => {
        orderController = new OrderController(orderService);
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('createOrder', () => {
        it('should create a new order and return it', async () => {
            const mockOrder = { id: 1, item: 'Pizza', quantity: 2 };
            orderService.createOrder.mockResolvedValue(mockOrder);

            const response = await request(app)
                .post('/api/orders')
                .send({ item: 'Pizza', quantity: 2 });

            expect(response.status).toBe(201);
            expect(response.body).toEqual(mockOrder);
            expect(orderService.createOrder).toHaveBeenCalledWith({ item: 'Pizza', quantity: 2 });
        });

        it('should return 400 if order data is invalid', async () => {
            const response = await request(app)
                .post('/api/orders')
                .send({});

            expect(response.status).toBe(400);
            expect(response.body.message).toBe('Invalid order data');
        });
    });

    describe('getOrder', () => {
        it('should return an order by ID', async () => {
            const mockOrder = { id: 1, item: 'Pizza', quantity: 2 };
            orderService.getOrderById.mockResolvedValue(mockOrder);

            const response = await request(app)
                .get('/api/orders/1');

            expect(response.status).toBe(200);
            expect(response.body).toEqual(mockOrder);
            expect(orderService.getOrderById).toHaveBeenCalledWith(1);
        });

        it('should return 404 if order not found', async () => {
            orderService.getOrderById.mockResolvedValue(null);

            const response = await request(app)
                .get('/api/orders/999');

            expect(response.status).toBe(404);
            expect(response.body.message).toBe('Order not found');
        });
    });

    describe('updateOrder', () => {
        it('should update an existing order', async () => {
            const mockOrder = { id: 1, item: 'Pizza', quantity: 3 };
            orderService.updateOrder.mockResolvedValue(mockOrder);

            const response = await request(app)
                .put('/api/orders/1')
                .send({ quantity: 3 });

            expect(response.status).toBe(200);
            expect(response.body).toEqual(mockOrder);
            expect(orderService.updateOrder).toHaveBeenCalledWith(1, { quantity: 3 });
        });

        it('should return 404 if order not found for update', async () => {
            orderService.updateOrder.mockResolvedValue(null);

            const response = await request(app)
                .put('/api/orders/999')
                .send({ quantity: 3 });

            expect(response.status).toBe(404);
            expect(response.body.message).toBe('Order not found');
        });
    });

    describe('deleteOrder', () => {
        it('should delete an existing order', async () => {
            orderService.deleteOrder.mockResolvedValue(true);

            const response = await request(app)
                .delete('/api/orders/1');

            expect(response.status).toBe(204);
            expect(orderService.deleteOrder).toHaveBeenCalledWith(1);
        });

        it('should return 404 if order not found for deletion', async () => {
            orderService.deleteOrder.mockResolvedValue(false);

            const response = await request(app)
                .delete('/api/orders/999');

            expect(response.status).toBe(404);
            expect(response.body.message).toBe('Order not found');
        });
    });
});