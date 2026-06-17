const sequelize = require('../config/database')
const User = require('./User')
const Vehicle = require('./Vehicle')
const VehicleDocument = require('./VehicleDocument')
const RefreshToken = require('./RefreshToken')

Vehicle.hasMany(VehicleDocument, {
  as: 'documents',
  foreignKey: 'vehicleId',
  onDelete: 'CASCADE',
})
VehicleDocument.belongsTo(Vehicle, {
  as: 'vehicle',
  foreignKey: 'vehicleId',
})

User.hasMany(RefreshToken, {
  as: 'refreshTokens',
  foreignKey: 'userId',
  onDelete: 'CASCADE',
})
RefreshToken.belongsTo(User, {
  as: 'user',
  foreignKey: 'userId',
})

module.exports = {
  RefreshToken,
  sequelize,
  User,
  Vehicle,
  VehicleDocument,
}

