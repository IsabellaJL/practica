// Se encargara de cargar los usuarios a la base de datos
import fs from 'fs'; //Es la que me permite leer archivos
import path from 'path'; //Este muestra la ruta actual
import csv from 'csv-parser';
import { pool } from '../conexion_db.js';

export async function cargarUsuariosAlaBaseDeDatos() {

    const rutaArchivo = path.resolve('server/data/01_usuarios.csv'); //lo que va despues del data es el nombre de la carpeta csv
    const usuarios = []; //el nombre cambia dependiendo de los datos que este manejando, si son usuarios o libros o autores

    return new Promise((resolve, reject) => {
        fs.createReadStream(rutaArchivo)
            .pipe(csv())
            .on("data", (fila) => { // Toma los datos de la bd
                usuarios.push([ //Los nombres de los datos tienen que ser iguales a los del archivo .csv
                    fila.id_usuario,
                    fila.nombre_completo.trim(),
                    fila.identificacion,
                    fila.correo,
                    fila.telefono
                ]);
            })
            // .on('end', async () => {
            //     try{
            //         const sql = 'INSERT INTO usuarios (id_usuario,nombre_completo,identificacion,correo,telefono) VALUES ($1);';
            //         const  [result]  = await pool.query(sql,[usuarios]);

            //         console.log('Se insertaron ${result.affectedRows} autores.');
            //         resolve();
            //     }catch (error){
            //         console.error('Error al insertar usuarios: ',error.message);
            //         reject(error);
            //     }
            // })
            .on('end', async () => {
                try {
                    let totalInsertados = 0;
                    for (const usuario of usuarios) {
                        const sql = 'INSERT INTO usuarios (id_usuario, nombre_completo, identificacion, correo, telefono) VALUES ($1, $2, $3, $4, $5);';
                        await pool.query(sql, usuario);
                        totalInsertados++;
                    }
                    console.log(`Se insertaron ${totalInsertados} usuarios.`);
                    resolve();
                } catch (error) {
                    console.error('Error al insertar usuarios: ', error.message);
                    reject(error);
                }
            })
            .on('error', (err) => {
                console.error("Error al leer el archivo CSV de usuarios: ", err.message);
                reject(err);
            })
    })
}

cargarUsuariosAlaBaseDeDatos();