// Levanta el back
import express from "express"
import { pool } from "./conexion_db";

const app = express()
app.use(express.json())

app.get("/", async (req, res) => { //Gracias a estos parametros es que la info entra y sale. SIEMPRE deben estar los 2.
    console.log("Iniciaste el sistema");
    res.send("Iniciaste el sistema")
})

/*************/
/* PRESTAMOS */
/*************/

//GET
app.get("/prestamos", async (req,res) =>{
    res.send("Aca vamos a traer todos los prestamos")
    try { //En esta query va todo lo que necesite traer de mi tabla
        const query = `
        SELECT
            prestamos.id_prestamo AS prestamo,
            usuarios.nombre AS usuario,
            usuarios.correso,
            libros.isbn,
            libros.titulo AS libro
        FROM prestamos
        JOIN usuarios ON usuarios.id_usuario = prestamos.id_usuario
        JOIN libros ON libros.isbn = prestamos.isbn;`
    
        const [filas] = await pool.query(query)

        return res.json(filas)
    
    } catch (error) {
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            mensaje:error.message})
    }
})

//POST
//PUT
//DELETE


app.listen(3000,() => { //Se levanta el servidor en la web
    console.log("El servidos ya inicio y esta  corriendo en http://localhost:3000");
    
})