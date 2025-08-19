class MenuController {
  constructor(menuService) {
    this.menuService = menuService;
  }

  async getMenu(req, res) {
    try {
      const restaurantId = req.params.id;
      const menu = await this.menuService.fetchMenu(restaurantId);
      if (!menu) {
        return res.status(404).json({ message: "Menu not found" });
      }
      return res.status(200).json(menu);
    } catch (error) {
      return res
        .status(500)
        .json({ message: "Error fetching menu", error: error.message });
    }
  }

  async updateMenu(req, res) {
    try {
      const restaurantId = req.params.id;
      const menuData = req.body;
      const updatedMenu = await this.menuService.updateMenu(
        restaurantId,
        menuData
      );
      return res.status(200).json(updatedMenu);
    } catch (error) {
      return res
        .status(500)
        .json({ message: "Error updating menu", error: error.message });
    }
  }

  async getAllMenus(req, res) {
    try {
      const menus = await this.menuService.fetchAllMenus();
      return res.status(200).json(menus);
    } catch (error) {
      return res
        .status(500)
        .json({ message: "Error fetching menus", error: error.message });
    }
  }

  async getMenuByRestaurantId(req, res) {
    try {
      const restaurantId = req.params.restaurantId;
      const menu = await this.menuService.fetchMenu(restaurantId);
      if (!menu) {
        return res.status(404).json({ message: "Menu not found" });
      }
      return res.status(200).json(menu);
    } catch (error) {
      return res
        .status(500)
        .json({ message: "Error fetching menu", error: error.message });
    }
  }

  async createMenu(req, res) {
    try {
      const menuData = req.body;
      const newMenu = await this.menuService.createMenu(menuData);
      return res.status(201).json(newMenu);
    } catch (error) {
      return res
        .status(500)
        .json({ message: "Error creating menu", error: error.message });
    }
  }

  async deleteMenu(req, res) {
    try {
      const restaurantId = req.params.restaurantId;
      const deletedMenu = await this.menuService.deleteMenu(restaurantId);
      if (!deletedMenu) {
        return res.status(404).json({ message: "Menu not found" });
      }
      return res.status(204).send();
    } catch (error) {
      return res
        .status(500)
        .json({ message: "Error deleting menu", error: error.message });
    }
  }
}

module.exports = MenuController;
