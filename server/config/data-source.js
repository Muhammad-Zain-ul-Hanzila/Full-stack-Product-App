const { DataSource } = require("typeorm");
const Product = require("../entities/Product");

module.exports = new DataSource({
  type: "postgres",
  host: "localhost",
  port: 5432,
  username: "postgres",
  password: "zain8543",
  database: "lab12_db",
  synchronize: true,
  entities: [Product],
});