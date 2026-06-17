const { DataTypes, Model } = require('sequelize')
const sequelize = require('../config/database')
const { getDefaultPermissions, ROLES } = require('../constants/roles')

class User extends Model {
  toSafeJSON() {
    const permissions =
      this.role === ROLES.MASTER_ADMIN
        ? getDefaultPermissions(ROLES.MASTER_ADMIN)
        : this.permissions || []

    return {
      id: this.id,
      name: this.name,
      email: this.email,
      username: this.username,
      phone: this.phone,
      role: this.role,
      status: this.status,
      permissions,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    }
  }
}

User.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(120),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(160),
      allowNull: false,
      unique: true,
      validate: { isEmail: true },
    },
    username: {
      type: DataTypes.STRING(80),
      allowNull: false,
      unique: true,
    },
    passwordHash: {
      type: DataTypes.STRING(255),
      allowNull: false,
      field: 'password_hash',
    },
    phone: {
      type: DataTypes.STRING(40),
      allowNull: true,
    },
    role: {
      type: DataTypes.ENUM(ROLES.MASTER_ADMIN, ROLES.ADMIN, ROLES.EMPLOYEE),
      allowNull: false,
      defaultValue: ROLES.EMPLOYEE,
    },
    status: {
      type: DataTypes.ENUM('Active', 'Inactive'),
      allowNull: false,
      defaultValue: 'Active',
    },
    permissions: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
  },
  {
    sequelize,
    modelName: 'User',
    tableName: 'users',
    defaultScope: {
      attributes: { exclude: ['passwordHash'] },
    },
    scopes: {
      withPassword: {
        attributes: { include: ['passwordHash'] },
      },
    },
  },
)

module.exports = User
