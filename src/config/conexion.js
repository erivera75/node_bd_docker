// Conexión del proyecto con el servicio de docker a la base de datos con un ORM sequelize sequelize.org

const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('bd_base_defecto', 'root', 'root', {
  host: 'base_datos_mysql',
  port: 3306,
  dialect: 'mysql'
});


async function testConnection(){
    try {
        await sequelize.authenticate();
        console.log('Conexión correcta con la Base de Datos');
    } catch (error) {
        console.error('No se puede establecer conexión con la Base de Datos:', error);
    }
}

testConnection();

module.exports = sequelize;