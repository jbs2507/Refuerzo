const mongoose = require('mongoose');

const dbConnection = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('📦 MongoDB conectado');
    } catch (error) {
        console.log(error);
        throw new Error('Error al conectarse a la base de datos');
    }
};

module.exports = {
    dbConnection
};