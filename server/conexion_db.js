import pkg from 'pg';
const { Pool } = pkg;

export const pool = new Pool({
    host: 'localhost',
    port: 5432,
    user: 'isa',       // O el usuario que uses, no 'root'
    password: 'isa123',    // Tu contraseña real
    database: 'library',
    max: 10,                // Máximo número de conexiones (como connectionLimit)
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
});

/* async function probarConexionConLaBaseDeDatos() {
    try {
        const client = await pool.connect();
        console.log('✅ Conexión exitosa a PostgreSQL');
        client.release();
    } catch (error) {
        console.error('❌ Error de conexión:', error.message);
    }
}

probarConexionConLaBaseDeDatos(); */
