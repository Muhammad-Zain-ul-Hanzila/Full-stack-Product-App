const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Product",
  tableName: "products",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    name: {
      type: "varchar",
    },
    price: {
      type: "int",
    },
    description: {
      type: "varchar",
    },
 category: {
  type: "varchar",
  default: "Other",
 }
  },
});