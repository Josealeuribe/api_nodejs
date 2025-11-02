const personajeModel = require('../models/personajeModel');

module.exports = {

    getAllPersonajes: (req, res) => {
        personajeModel.getAllPersonajes((err, data) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.status(200).json({ result: data });
        });
    },

    getAllPersonajesById: (req, res) => {
        const { id } = req.params;
        personajeModel.getAllPersonajesById(id, (err, data) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            if (data.length === 0) {
                res.status(404).json({ message: 'Personaje no encontrado' });
                return;
            }
            res.status(200).json({ result: data });
        });
    },

    postPersoanaje: (req, res) => {
        const { nombreCompleto, edad, altura, peso } = req.body;

        personajeModel.postPersonaje(nombreCompleto, edad, altura, peso, (err, data) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }

            res.status(201).json({
                message: 'Personaje creado con exito',
                data: { idInsertado: data }
            });
        });
    },

    putPersonaje: (req, res) => {
        const { id } = req.params;
        const { nombreCompleto, edad, altura, peso } = req.body;

        personajeModel.putPersonaje(id, nombreCompleto, edad, altura, peso, (err, data) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }

            if (data.affectedRows === 0) {
                res.status(404).json({ message: 'Personaje no encontrado' });
                return;
            }

            res.status(200).json({ message: 'Personaje actualizado con exito' });
        });
    },

    deletePersonaje: (req, res) => {
        const { id } = req.params;
        personajeModel.deletePersonaje(id, (err, data) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }

            if (data.affectedRows === 0) {
                res.status(404).json({ message: 'Personaje no encontrado' });
                return;
            }

            res.status(200).json({ message: 'Personaje eliminado con exito' });
        });
    }
};
