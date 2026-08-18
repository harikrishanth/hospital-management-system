import { createCrudService } from "./api.js";

export const inventoryService = {
  assets: createCrudService("inventory/assets"),
  maintenance: createCrudService("inventory/maintenance"),
  consumables: createCrudService("inventory/consumables"),
};
