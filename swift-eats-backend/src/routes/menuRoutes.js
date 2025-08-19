const express = require('express');
const router = express.Router();
const MenuController = require('../controllers/menuController');

const menuController = new MenuController();

// Route to fetch all menus
router.get('/menus', menuController.getAllMenus.bind(menuController));

// Route to fetch a specific menu by restaurant ID
router.get('/menus/:restaurantId', menuController.getMenuByRestaurantId.bind(menuController));

// Route to update a menu
router.put('/menus/:restaurantId', menuController.updateMenu.bind(menuController));

// Route to create a new menu
router.post('/menus', menuController.createMenu.bind(menuController));

// Route to delete a menu
router.delete('/menus/:restaurantId', menuController.deleteMenu.bind(menuController));

module.exports = router;