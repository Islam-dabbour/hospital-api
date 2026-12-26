import pg from "pg";

const { Pool } = pg;

const db = new Pool({
    user: "postgres",
    password: "1234",
    host: "localhost",
    port: 5432,
    database: "hospital",
});

export default db;

