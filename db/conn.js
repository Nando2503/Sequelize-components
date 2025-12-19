const {Sequelize} = require("sequelize");

const sequelize = new Sequelize('nodeSequelize', 'root','86193763', {
    host: 'localhost',
    dialect: "mysql"
})

//try{

    //sequelize.authenticate()
    //console.log('banco conectado com o sequelize');

//}catch(err){
   // console.log(err)
//}

module.exports = sequelize
