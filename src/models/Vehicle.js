const { DataTypes, Model } = require('sequelize')
const sequelize = require('../config/database')

class Vehicle extends Model {}

Vehicle.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    vehicleNumber: {
      type: DataTypes.STRING(40),
      allowNull: false,
      unique: true,
      field: 'vehicle_number',
    },
    vehicleType: {
      type: DataTypes.STRING(80),
      allowNull: false,
      field: 'vehicle_type',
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
    idValue: {
      type: DataTypes.DECIMAL(14, 2),
      allowNull: false,
      defaultValue: 0,
      field: 'id_value',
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
    nextRenewalType: {
      type: DataTypes.STRING(80),
      allowNull: true,
      field: 'next_renewal_type',
    },
    nextRenewalDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
      field: 'next_renewal_date',
    },
    insuranceDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
      field: 'insurance_date',
    },
    fcDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
      field: 'fc_date',
    },
    roadTaxDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
      field: 'road_tax_date',
    },
    emissionDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
      field: 'emission_date',
    },
    permitDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
      field: 'permit_date',
    },
  },
  {
    sequelize,
    modelName: 'Vehicle',
    tableName: 'vehicles',
  },
)

module.exports = Vehicle

