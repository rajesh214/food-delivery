const request = require('supertest');
const app = require('../../src/app'); // Adjust the path as necessary
const { Order } = require('../../src/models/orderModel'); // Adjust the path as necessary

describe('Order Routes Integration Tests', () => {
    beforeEach(async () => {
        await Order.deleteMany({}); // Clear the orders collection before each test
    });

    it('should create a new order', async () => {
        const orderData = {
            restaurantId: '12345',
            items: [
                { menuItemId: 'abc', quantity: 2 },
                { menuItemId: 'def', quantity: 1 }
            ],
            customerId: '67890',
            totalAmount: 30.00
        };

        const response = await request(app)
            .post('/api/orders')
            .send(orderData)
            .expect(201);

        expect(response.body).toHaveProperty('_id');
        expect(response.body.restaurantId).toBe(orderData.restaurantId);
        expect(response.body.totalAmount).toBe(orderData.totalAmount);
    });

    it('should retrieve an order by ID', async () => {
        const order = new Order({
            restaurantId: '12345',
            items: [
                { menuItemId: 'abc', quantity: 2 },
                { menuItemId: 'def', quantity: 1 }
            ],
            customerId: '67890',
            totalAmount: 30.00
        });
        await order.save();

        const response = await request(app)
            .get(`/api/orders/${order._id}`)
            .expect(200);

        expect(response.body).toHaveProperty('_id', order._id.toString());
        expect(response.body.restaurantId).toBe(order.restaurantId);
    });

    it('should return 404 for a non-existent order', async () => {
        const response = await request(app)
            .get('/api/orders/invalidOrderId')
            .expect(404);

        expect(response.body.message).toBe('Order not found');
    });

    it('should update an existing order', async () => {
        const order = new Order({
            restaurantId: '12345',
            items: [
                { menuItemId: 'abc', quantity: 2 },
                { menuItemId: 'def', quantity: 1 }
            ],
            customerId: '67890',
            totalAmount: 30.00
        });
        await order.save();

        const updatedData = {
            totalAmount: 35.00
        };

        const response = await request(app)
            .put(`/api/orders/${order._id}`)
            .send(updatedData)
            .expect(200);

        expect(response.body.totalAmount).toBe(updatedData.totalAmount);
    });

    it('should delete an order', async () => {
        const order = new Order({
            restaurantId: '12345',
            items: [
                { menuItemId: 'abc', quantity: 2 },
                { menuItemId: 'def', quantity: 1 }
            ],
            customerId: '67890',
            totalAmount: 30.00
        });
        await order.save();

        const response = await request(app)
            .delete(`/api/orders/${order._id}`)
            .expect(204);

        const deletedOrder = await Order.findById(order._id);
        expect(deletedOrder).toBeNull();
    });
});