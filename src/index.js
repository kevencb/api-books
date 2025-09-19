import express from "express";
import cors from "cors"; // Nos permite realizar peticiones cruzadas, entre IP y otra IP
import dotenv from "dotenv"; // Nos permite hacer uso de las variables de entorno.
import booksRoutes from "./routes/books.js";
import connectDB from "./config/db.js";

dotenv.config();

const app = express();// Creamos una instancia para poder acceder a todos los métodos de Express

app.use(express.json())// Configuración de middlewar que nos permite intercambiar datos en formato json()

app.use(cors()) // Configuración de cors para peticiones cruzadas.

connectDB();

// Routes
app.get("/", (req, res) => {
    res.send("Bienvenido a la API BOOKS")
})

// Creamos middleware para traer el grupo de rutas
app.use("/books", booksRoutes)


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Servidor ejecutandose en http://localhost:${PORT}/`)
})