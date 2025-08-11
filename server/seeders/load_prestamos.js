// Se encargara de cargar los prestamos a la base de datos
import fs from 'fs'; //Es la que me permite leer archivos
import path from 'path'; //Este muestra la ruta actual
import csv from 'csv-parser';
import {pool} from '../conexion_db.js';

export async function cargarPrestamosAlaBaseDeDatos() {
    
    const rutaArchivo = path.resolve('server/data/03_prestamos.csv'); //lo que va despues del data es el nombre de la carpeta csv
    const prestamos = []; //el nombre cambia dependiendo de los datos que este manejando, si son prestamos o libros o autores

    return new Promise((resolve, reject) => {
        fs.createReadStream(rutaArchivo)
        .pipe(csv())
        .on("data", (fila) => { // Toma los datos de la bd
            prestamos.push([ //Los nombres de los datos tienen que ser iguales a los del archivo .csv
                fila.id_prestamo,
                fila.id_usuario,
                fila.isbn,
                fila.fecha_prestamo,
                fila.fecha_devolucion,
                fila.estado
            ]);
        })
        .on('end', async () => {
    try {
        let totalInsertados = 0;
        for (const prestamo of prestamos) {
            const sql = 'INSERT INTO prestamos (id_prestamo, id_usuario, isbn, fecha_prestamo, fecha_devolucion, estado) VALUES ($1, $2, $3, $4, $5, $6);';
            await pool.query(sql, prestamo);
            totalInsertados++;
        }
        console.log(`Se insertaron ${totalInsertados} prestamos.`);
        resolve();
    } catch (error) {
        console.error('Error al insertar prestamos: ', error.message);
        reject(error);
    }
})
        .on('error', (err) => {
            console.error("Error al leer el archivo CSV de prestamos: ", err.message);
            reject(err);
        })
    })
}

cargarPrestamosAlaBaseDeDatos();