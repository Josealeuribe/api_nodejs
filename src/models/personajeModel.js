const db = require('../config/dbConfig');

class Personaje {

    getAllPersonajes(callback) {
        const sql = 'SELECT id, nombreCompleto, edad, altura, peso from personajesRurouni'
        db.query(sql, callback)
    }

    getAllPersonajesById(id, callback) {
        const sql = 'SELECT id, nombreCompleto, edad, altura, peso from personajesRurouni where id = ?'
        db.query(sql, [id], callback)
    }

    postPersonaje(nombreCompleto, edad, altura, peso, callback){
        const sql = 'INSERT INTO personajesRurouni (nombreCompleto, edad, altura, peso) VALUES (?, ?, ?, ?)';
        db.query(sql, [nombreCompleto, edad, altura, peso], (err, data)=>{
            if (err){
                return callback(err, null);
            }

            callback(null, data.insertId)//devuelve el id del nuevo personaje
        });
    }
    
    putPersonaje(id, nombreCompleto, edad, altura, peso, callback) {
        const sql = 'UPDATE personajesRurouni SET nombreCompleto = ?, edad = ?, altura = ?, peso = ? WHERE id = ?';
        db.query(sql, [nombreCompleto, edad, altura, peso, id], callback);
    }

    deletePersonaje(id, callback){
        const sql = 'DELETE FROM personajesRurouni WHERE id = ?';
        db.query(sql, [id], callback);
    }
}

module.exports = new Personaje();