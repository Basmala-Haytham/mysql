const { connectDB } = require("./db.js")

async function bootstrap(app, express) {
    let db = undefined

    db = await connectDB(db)
    await db.execute(`
    CREATE TABLE IF NOT EXISTS Suppliers (
        SupplierID INT PRIMARY KEY AUTO_INCREMENT,
        SupplierName VARCHAR(100),
        ContactNumber VARCHAR(20)
    )
`)

    await db.execute(`
    CREATE TABLE IF NOT EXISTS Products (
        ProductID INT PRIMARY KEY AUTO_INCREMENT,
        ProductName VARCHAR(100),
        Price DECIMAL(10,2),
        StockQuantity INT,
        SupplierID INT,
        FOREIGN KEY (SupplierID) REFERENCES Suppliers(SupplierID)
    )
`)

    await db.execute(`
    CREATE TABLE IF NOT EXISTS Sales (
        SaleID INT PRIMARY KEY AUTO_INCREMENT,
        ProductID INT,
        QuantitySold INT,
        SaleDate DATE,
        FOREIGN KEY (ProductID) REFERENCES Products(ProductID)
    )
`)

    app.use(express.json())

    app.get("/", (req, res) => {
        res.json({
            success: true,
            message: "Retail Store API"
        })
    })

    //2
    app.post("/products", async (req, res) => {
        const { ProductName, Price, StockQuantity, SupplierID } = req.body

        const [result] = await db.execute(
            "INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)",
            [ProductName, Price, StockQuantity, SupplierID]
        )

        res.status(201).json({
            success: true,
            message: "Product added successfully",
            data: result
        })
    })
    app.get("/products", async (req, res) => {
        const [result] = await db.execute("SELECT * FROM Products")

        if (result.length == 0) {
            return res.status(404).json({
                success: false,
                message: "No products found"
            })
        }

        res.json({
            success: true,
            message: "Products found",
            data: result
        })
    })
    app.get("/products/:id", async (req, res) => {
        const { id } = req.params

        const [result] = await db.execute(
            "SELECT * FROM Products WHERE ProductID = ?",
            [id]
        )

        if (result.length == 0) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            })
        }

        res.json({
            success: true,
            message: "Product found",
            data: result[0]
        })
    })

    app.put("/products/:id", async (req, res) => {
        const { id } = req.params
        const { ProductName, Price, StockQuantity, SupplierID } = req.body

        const [result] = await db.execute(
            "UPDATE Products SET ProductName = ?, Price = ?, StockQuantity = ?, SupplierID = ? WHERE ProductID = ?",
            [ProductName, Price, StockQuantity, SupplierID, id]
        )

        if (result.affectedRows == 0) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            })
        }

        res.json({
            success: true,
            message: "Product updated successfully"
        })
    })
    app.delete("/products/:id", async (req, res) => {
        const { id } = req.params

        const [result] = await db.execute(
            "DELETE FROM Products WHERE ProductID = ?",
            [id]
        )

        if (result.affectedRows == 0) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            })
        }

        res.json({
            success: true,
            message: "Product deleted successfully"
        })
    })

    //3
        app.post("/suppliers", async (req, res) => {
        const { SupplierName, ContactNumber } = req.body

        const [result] = await db.execute(
            "INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)",
            [SupplierName, ContactNumber]
        )

        res.status(201).json({
            success: true,
            message: "Supplier added successfully",
            data: result
        })
    })
        app.get("/suppliers", async (req, res) => {
        const [result] = await db.execute("SELECT * FROM Suppliers")

        if (result.length == 0) {
            return res.status(404).json({
                success: false,
                message: "No suppliers found"
            })
        }

        res.json({
            success: true,
            message: "Suppliers found",
            data: result
        })
    })
        app.put("/suppliers/:id", async (req, res) => {
        const { id } = req.params
        const { SupplierName, ContactNumber } = req.body

        const [result] = await db.execute(
            "UPDATE Suppliers SET SupplierName = ?, ContactNumber = ? WHERE SupplierID = ?",
            [SupplierName, ContactNumber, id]
        )

        if (result.affectedRows == 0) {
            return res.status(404).json({
                success: false,
                message: "Supplier not found"
            })
        }

        res.json({
            success: true,
            message: "Supplier updated successfully"
        })
    })
        app.delete("/suppliers/:id", async (req, res) => {
        const { id } = req.params

        const [result] = await db.execute(
            "DELETE FROM Suppliers WHERE SupplierID = ?",
            [id]
        )

        if (result.affectedRows == 0) {
            return res.status(404).json({
                success: false,
                message: "Supplier not found"
            })
        }

        res.json({
            success: true,
            message: "Supplier deleted successfully"
        })
    })

    //4
        app.post("/sales", async (req, res) => {
        const { ProductID, QuantitySold, SaleDate } = req.body

        const [result] = await db.execute(
            "INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)",
            [ProductID, QuantitySold, SaleDate]
        )

        res.status(201).json({
            success: true,
            message: "Sale recorded successfully",
            data: result
        })
    })
        app.get("/sales", async (req, res) => {
        const [result] = await db.execute("SELECT * FROM Sales")

        if (result.length == 0) {
            return res.status(404).json({
                success: false,
                message: "No sales found"
            })
        }

        res.json({
            success: true,
            message: "Sales found",
            data: result
        })
    })
        app.get("/sales/product/:productId", async (req, res) => {
        const { productId } = req.params

        const [result] = await db.execute(
            "SELECT * FROM Sales WHERE ProductID = ?",
            [productId]
        )

        if (result.length == 0) {
            return res.status(404).json({
                success: false,
                message: "No sales found for this product"
            })
        }

        res.json({
            success: true,
            message: "Sales found for this product",
            data: result
        })
    })


    //5
        app.post("/products/add-category", async (req, res) => {
        await db.execute(
            "ALTER TABLE Products ADD COLUMN Category VARCHAR(100)"
        )

        res.json({
            success: true,
            message: "Category column added successfully"
        })
    })
        app.delete("/products/remove-category", async (req, res) => {
        await db.execute(
            "ALTER TABLE Products DROP COLUMN Category"
        )

        res.json({
            success: true,
            message: "Category column removed successfully"
        })
    })
        app.put("/suppliers/change-contact-number", async (req, res) => {
        await db.execute(
            "ALTER TABLE Suppliers MODIFY COLUMN ContactNumber VARCHAR(15)"
        )

        res.json({
            success: true,
            message: "ContactNumber changed to VARCHAR(15) successfully"
        })
    })
        app.put("/products/require-product-name", async (req, res) => {
        await db.execute(
            "ALTER TABLE Products MODIFY COLUMN ProductName VARCHAR(100) NOT NULL"
        )

        res.json({
            success: true,
            message: "ProductName changed to NOT NULL successfully"
        })
    })


     //6
        app.post("/initialize-data", async (req, res) => {

        const [supplier] = await db.execute(
            "INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)",
            ["FreshFoods", "01001234567"]
        )

        const supplierID = supplier.insertId

        const [milk] = await db.execute(
            "INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)",
            ["Milk", 15.00, 50, supplierID]
        )

        await db.execute(
            "INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)",
            ["Bread", 10.00, 30, supplierID]
        )

        await db.execute(
            "INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)",
            ["Eggs", 20.00, 40, supplierID]
        )

        await db.execute(
            "INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)",
            [milk.insertId, 2, "2025-05-20"]
        )

        res.status(201).json({
            success: true,
            message: "Initial data inserted successfully"
        })
    })


     //7
        app.put("/products/update-bread-price", async (req, res) => {

        const [result] = await db.execute(
            "UPDATE Products SET Price = ? WHERE ProductName = ?",
            [25.00, "Bread"]
        )

        if (result.affectedRows == 0) {
            return res.status(404).json({
                success: false,
                message: "Bread not found"
            })
        }

        res.json({
            success: true,
            message: "Bread price updated successfully"
        })
    })

     //8
        app.delete("/products/delete-eggs", async (req, res) => {

        const [result] = await db.execute(
            "DELETE FROM Products WHERE ProductName = ?",
            ["Eggs"]
        )

        if (result.affectedRows == 0) {
            return res.status(404).json({
                success: false,
                message: "Eggs not found"
            })
        }

        res.json({
            success: true,
            message: "Eggs deleted successfully"
        })
    })

     //9
        app.get("/reports/total-sales", async (req, res) => {

        const [result] = await db.execute(`
            SELECT Products.ProductName, SUM(Sales.QuantitySold) AS TotalQuantitySold
            FROM Products
            INNER JOIN Sales ON Products.ProductID = Sales.ProductID
            GROUP BY Products.ProductID, Products.ProductName
        `)

        res.json({
            success: true,
            message: "Total quantity sold per product",
            data: result
        })
    })

     //10
        app.get("/reports/highest-stock", async (req, res) => {

        const [result] = await db.execute(`
            SELECT * FROM Products
            ORDER BY StockQuantity DESC
            LIMIT 1
        `)

        if (result.length == 0) {
            return res.status(404).json({
                success: false,
                message: "No products found"
            })
        }

        res.json({
            success: true,
            message: "Product with highest stock quantity",
            data: result[0]
        })
    })
     
     //11
        app.get("/reports/suppliers-start-with-f", async (req, res) => {

        const [result] = await db.execute(`
            SELECT * FROM Suppliers
            WHERE SupplierName LIKE 'F%'
        `)

        if (result.length == 0) {
            return res.status(404).json({
                success: false,
                message: "No suppliers found"
            })
        }

        res.json({
            success: true,
            message: "Suppliers starting with F",
            data: result
        })
    })

     //12
        app.get("/reports/never-sold", async (req, res) => {

        const [result] = await db.execute(`
            SELECT Products.*
            FROM Products
            LEFT JOIN Sales ON Products.ProductID = Sales.ProductID
            WHERE Sales.SaleID IS NULL
        `)

        if (result.length == 0) {
            return res.status(404).json({
                success: false,
                message: "All products have been sold"
            })
        }

        res.json({
            success: true,
            message: "Products that have never been sold",
            data: result
        })
    })

     //13
        app.get("/reports/sales-details", async (req, res) => {

        const [result] = await db.execute(`
            SELECT Products.ProductName, Sales.QuantitySold, Sales.SaleDate
            FROM Sales
            INNER JOIN Products ON Sales.ProductID = Products.ProductID
        `)

        if (result.length == 0) {
            return res.status(404).json({
                success: false,
                message: "No sales found"
            })
        }

        res.json({
            success: true,
            message: "Sales details retrieved successfully",
            data: result
        })
    })
}

module.exports = bootstrap