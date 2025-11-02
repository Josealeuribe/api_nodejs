const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'tutoriales',
    port: 3306
});

db.connect((err) => {
    if (err) {
        throw err;
    }
    console.log('Conexion a MySQL Existosa.');
});

module.exports = db;