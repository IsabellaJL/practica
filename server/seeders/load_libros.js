// Se encargara de cargar los Libros a la base de datos
import fs from 'fs'; //Es la que me permite leer archivos
import path from 'path'; //Este muestra la ruta actual
import csv from 'csv-parser';
import {pool} from '../conexion_db.js';

export async function cargarLibrosAlaBaseDeDatos() {
    
    const rutaArchivo = path.resolve('server/data/02_libros.csv'); //lo que va despues del data es el nombre de la carpeta csv
    const Libros = []; //el nombre cambia dependiendo de los datos que este manejando, si son Libros o Libros o autores

    return new Promise((resolve, reject) => {
        fs.createReadStream(rutaArchivo)
        .pipe(csv())
        .on("data", (fila) => { // Toma los datos de la bd
            Libros.push([ //Los nombres de los datos tienen que ser iguales a los del archivo .csv
                fila.isbn,
                fila.titulo.trim(),
                fila.anio_de_publicacion,
                fila.autor
            ]);
        })
            .on('end', async () => {
                try {
                    let totalInsertados = 0;
                    for (const libro of Libros) {
                        const sql = 'INSERT INTO libros (isbn, titulo, anio_de_publicacion, autor) VALUES ($1, $2, $3, $4);';
                        await pool.query(sql, libro);
                        totalInsertados++;
                    }
                    console.log(`Se insertaron ${totalInsertados} libros.`);
                    resolve();
                } catch (error) {
                    console.error('Error al insertar Libros: ', error.message);
                    reject(error);
                }
            })
        .on('error', (err) => {
            console.error("Error al leer el archivo CSV de Libros: ", err.message);
            reject(err);
        })
    })
}

cargarLibrosAlaBaseDeDatos();