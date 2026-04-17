// Conexión del proyecto con el servicio de docker a la base de datos con un ORM sequelize sequelize.org

const { Sequelize } = requiere('sequelize');

const sequelize = new Sequelize('bd_base_defecto', 'root', 'root', {
  host: 'localhost',
  dialect: 'mysql'
});


async function testConnection(){
    try {
        await sequelize.authenticate();
        console.log('Conexión correcta con la Base de Datos');
    } catch (error) {
        console.error('No se puede establecer conexión con la BD', error);
    }
}