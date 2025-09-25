const {DataTypes} = require('sequelize')
const sequelize = require('../config/db')
const { type } = require('os')

const Category = sequelize.define('category',{
    cName : {
        type : DataTypes.STRING,
        allowNull : false
    }
})

module.exports = Category