const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Todo = sequelize.define('Todo', {
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    status: {
        type: DataTypes.ENUM('pending', 'Done'),
        defaultValue: 'pending',
    },
    dateAdded: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
    dateCompleted: {
        type: DataTypes.DATE,
        allowNull: true,
    },
    // Foreign key linking each todo to its owner
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
});

module.exports = Todo;