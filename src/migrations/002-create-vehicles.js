const { DataTypes } = require('sequelize')

module.exports = {
  async up(queryInterface) {
    await queryInterface.createTable('vehicles', {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        allowNull: false,
      },
      vehicle_number: {
        type: DataTypes.STRING(40),
        allowNull: false,
        unique: true,
      },
      vehicle_type: {
        type: DataTypes.STRING(80),
        allowNull: false,
      },
      owner: {
        type: DataTypes.STRING(120),
        allowNull: false,
      },
      wheels: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      model: {
        type: DataTypes.STRING(80),
        allowNull: true,
      },
      id_value: {
        type: DataTypes.DECIMAL(14, 2),
        allowNull: false,
        defaultValue: 0,
      },
      status: {
        type: DataTypes.ENUM('Active', 'Maintenance', 'Inactive'),
        allowNull: false,
        defaultValue: 'Active',
      },
      location: {
        type: DataTypes.STRING(120),
        allowNull: true,
      },
      driver: {
        type: DataTypes.STRING(120),
        allowNull: true,
      },
      next_renewal_type: {
        type: DataTypes.STRING(80),
        allowNull: true,
      },
      next_renewal_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      insurance_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      fc_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      road_tax_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      emission_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      permit_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
    })
  },
  async down(queryInterface) {
    await queryInterface.dropTable('vehicles')
  },
}

