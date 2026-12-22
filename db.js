const mysql = require("mysql2/promise")

async function connectDB(db) {
    db = await mysql.createPool({
        host: "localhost",
        user: "root",
        password: "",
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0
    })

    await db.execute("CREATE DATABASE IF NOT EXISTS retail_store")

    await db.end()

    db = await mysql.createPool({
        host: "localhost",
        user: "root",
        password: "",
        database: "retail_store",
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0
    })

    console.log("DB connected successfully")

    return db
}

module.exports = { connectDB }