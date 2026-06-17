const { DataTypes, Model } = require('sequelize')
const sequelize = require('../config/database')

class VehicleDocument extends Model {}

VehicleDocument.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    vehicleId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'vehicle_id',
    },
    name: {
      type: DataTypes.STRING(80),
      allowNull: false,
    },
    renewedDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      field: 'renewed_date',
    },
    expiryDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      field: 'expiry_date',
    },
  },
  {
    sequelize,
    modelName: 'VehicleDocument',
    tableName: 'vehicle_documents',
  },
)

module.exports = VehicleDocument

