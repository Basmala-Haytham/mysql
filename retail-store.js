const express = require("express")
const bootstrap = require("./bootstrap.js")

const app = express()

bootstrap(app, express)

app.listen(3000, () => {
    console.log("Server is running on port 3000")
})