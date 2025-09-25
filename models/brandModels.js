const {DataTypes} = require('sequelize')
const sequelize = require('../config/db')
const { type } = require('os')

const Brand = sequelize.define('brand',{
    bName : {
        type : DataTypes.STRING,
        allowNull : false
    }
})

module.exports = Brand