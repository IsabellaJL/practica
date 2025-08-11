//Se encarga de llamar a los load

import {cargarLibrosAlaBaseDeDatos} from './load_libros.js';
import {cargarUsuariosAlaBaseDeDatos} from './load_usuarios.js';
import {cargarPrestamosAlaBaseDeDatos} from './load_prestamos.js';

(async() => {
    try {
        console.log('Iniciando conexión a la base de datos...');
        
        console.log('Iniciando seeders...');

        await cargarLibrosAlaBaseDeDatos()
        await cargarUsuariosAlaBaseDeDatos()
        await cargarPrestamosAlaBaseDeDatos()

        console.log("Todos los seeders ejecutados correctamente.");
        } catch (error){
            console.error("Error ejecutando los seeders: ", error.message);
        }finally{
            process.exit();
        }
    }
)();

