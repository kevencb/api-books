import express from "express";
import Book from "../models/Book.js";

const router = express.Router();

// Crear un nuevo libro
router.post("/new", async (req, res) => {
    const book = new Book({
        title: req.body.title,
        author: req.body.author
    });

    try {
        await book.save();
        res.json(book);
    } catch (error) {
        res.status(500).send("Error al guardar el libro.")
    }
})

// Consultar el listado de libros
router.get("/", async (req, res) => {
    try {
        const books = await Book.find();
        res.json(books)
    } catch (error) {
        res.status(500).send("Error al cargar los libros.")
    }
})

// Consultar libro por id
router.get("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const book = await Book.findById(id);
        if (book) {
            res.json(book)
        } else {
            res.status(404).send("Libro no encontrado.")
        }
    } catch (error) {
        res.status(500).send("Error al buscar el libro.")
    }
})

// Consultar libro por autor
router.get("/search/author/:author", async (req, res) => {
    try {
        const author = req.params.author;
        const books = await Book.find({ author });
        if (books.length > 0) {
            res.json(books)
        } else {
            res.status(404).send("Autor no encontrado.")
        }
    } catch (error) {
        res.status(500).send("Error al buscar el autor.")
    }
})

// Consultar libro por titulo
router.get("/search/title/:title", async (req, res) => {
    try {
        const title = req.params.title;
        const books = await Book.find({ title });
        if (books.length > 0) {
            res.json(books)
        } else {
            res.status(404).send("Libro no encontrado.")
        }
    } catch (error) {
        res.status(500).send("Error al buscar el libro.")
    }
})

// Actualizar libro por id
router.put("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const updateData = {
            title: req.body.title,
            author: req.body.author,
        }
        const book = await Book.findByIdAndUpdate(id, updateData, { new: true });
        if (book) {
            res.json(book)
        } else {
            res.status(404).send("Libro no actualizado.")
        }
    } catch (error) {
        res.status(500).send("Error al actualziar el libro.")
    }
})

// Eliminar libro por id
router.delete("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const book = await Book.findByIdAndDelete(id);
        if (book) {
            res.send("Libro eliminado")
        } else {
            es.status(404).send("Libro no encontrado.")
        }
    } catch (error) {
        res.status(500).send("Error al buscar el libro.")
    }
})


export default router