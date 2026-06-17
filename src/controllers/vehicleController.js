const { Op, UniqueConstraintError } = require('sequelize')
const { sequelize, Vehicle, VehicleDocument } = require('../models')
const {
  buildDocumentsFromVehicle,
  DOCUMENT_RENEWAL_FIELDS,
  nearestDocument,
} = require('../services/vehicleDocuments')
const ApiError = require('../utils/apiError')
const asyncHandler = require('../utils/asyncHandler')

const includeDocuments = [{ model: VehicleDocument, as: 'documents' }]
const DEFAULT_PAGE = 1
const DEFAULT_LIMIT = 20

const dateValue = (body, currentValue, key) =>
  Object.prototype.hasOwnProperty.call(body, key) ? body[key] || null : currentValue

const rethrowVehicleWriteError = (error) => {
  if (error instanceof UniqueConstraintError) {
    throw new ApiError(409, 'Vehicle number already exists')
  }
  throw error
}

const normalizeVehicle = (vehicle) => {
  const json = vehicle.toJSON()
  const documents = json.documents || []
  const nearest = nearestDocument(documents)
  const renewalDates = DOCUMENT_RENEWAL_FIELDS.reduce((result, { name, renewedKey, expiryKey }) => {
    const document = documents.find((item) => item.name === name)
    return {
      ...result,
      [renewedKey]: document?.renewedDate || null,
      [expiryKey]: document?.expiryDate || json[expiryKey] || null,
    }
  }, {})
  const { documents: _documents, ...vehicleData } = json

  return {
    ...vehicleData,
    ...renewalDates,
    idValue: Number(json.idValue || 0),
    nextRenewalType: nearest?.name || null,
    nextRenewalDate: nearest?.expiryDate || null,
  }
}

const syncDocuments = async (vehicle, payload, transaction) => {
  const submittedDocuments = buildDocumentsFromVehicle({ ...vehicle.toJSON(), ...payload })

  await VehicleDocument.destroy({ where: { vehicleId: vehicle.id }, transaction })
  if (!submittedDocuments.length) {
    await vehicle.update(
      {
        nextRenewalType: null,
        nextRenewalDate: null,
      },
      { transaction },
    )
    return []
  }

  const documents = await VehicleDocument.bulkCreate(
    submittedDocuments.map((document) => ({
      vehicleId: vehicle.id,
      name: document.name,
      renewedDate: document.renewedDate,
      expiryDate: document.expiryDate,
    })),
    { transaction },
  )

  const nearest = nearestDocument(documents.map((document) => document.toJSON()))
  if (nearest) {
    await vehicle.update(
      {
        nextRenewalType: nearest.name,
        nextRenewalDate: nearest.expiryDate,
      },
      { transaction },
    )
  }

  return documents
}

const listVehicles = asyncHandler(async (req, res) => {
  const { q, status, type, owner } = req.query
  const page = Number.parseInt(req.query.page, 10) || DEFAULT_PAGE
  const limit = Number.parseInt(req.query.limit, 10) || DEFAULT_LIMIT
  const offset = (page - 1) * limit
  const where = {}
  if (status) where.status = status
  if (type) where.vehicleType = type
  if (owner) where.owner = owner
  if (q) {
    where[Op.or] = [
      { vehicleNumber: { [Op.like]: `%${q}%` } },
      { vehicleType: { [Op.like]: `%${q}%` } },
      { owner: { [Op.like]: `%${q}%` } },
      { driver: { [Op.like]: `%${q}%` } },
      { location: { [Op.like]: `%${q}%` } },
      { model: { [Op.like]: `%${q}%` } },
    ]
  }

  const { count, rows } = await Vehicle.findAndCountAll({
    where,
    include: includeDocuments,
    distinct: true,
    limit,
    offset,
    order: [['createdAt', 'DESC']],
  })
  res.json({
    vehicles: rows.map(normalizeVehicle),
    pagination: {
      page,
      limit,
      total: count,
      totalPages: Math.ceil(count / limit) || 1,
    },
  })
})

const getVehicle = asyncHandler(async (req, res) => {
  const vehicle = await Vehicle.findByPk(req.params.id, { include: includeDocuments })
  if (!vehicle) throw new ApiError(404, 'Vehicle not found')
  res.json({ vehicle: normalizeVehicle(vehicle) })
})

const createVehicle = asyncHandler(async (req, res) => {
  const result = await sequelize.transaction(async (transaction) => {
    try {
      const vehicle = await Vehicle.create(
        {
          vehicleNumber: req.body.vehicleNumber,
          vehicleType: req.body.vehicleType,
          owner: req.body.owner,
          wheels: req.body.wheels,
          model: req.body.model || null,
          idValue: req.body.idValue || 0,
          status: req.body.status || 'Active',
          location: req.body.location || null,
          driver: req.body.driver || null,
          nextRenewalType: null,
          nextRenewalDate: null,
          insuranceDate: req.body.insuranceDate || null,
          fcDate: req.body.fcDate || null,
          roadTaxDate: req.body.roadTaxDate || null,
          emissionDate: req.body.emissionDate || null,
          permitDate: req.body.permitDate || null,
        },
        { transaction },
      )
      await syncDocuments(vehicle, req.body, transaction)
      return Vehicle.findByPk(vehicle.id, { include: includeDocuments, transaction })
    } catch (error) {
      rethrowVehicleWriteError(error)
      return null
    }
  })

  res.status(201).json({ message: 'Vehicle added successfully', vehicle: normalizeVehicle(result) })
})

const updateVehicle = asyncHandler(async (req, res) => {
  const vehicle = await Vehicle.findByPk(req.params.id, { include: includeDocuments })
  if (!vehicle) throw new ApiError(404, 'Vehicle not found')

  const result = await sequelize.transaction(async (transaction) => {
    try {
      await vehicle.update(
        {
          vehicleNumber: req.body.vehicleNumber ?? vehicle.vehicleNumber,
          vehicleType: req.body.vehicleType ?? vehicle.vehicleType,
          owner: req.body.owner ?? vehicle.owner,
          wheels: req.body.wheels ?? vehicle.wheels,
          model: req.body.model ?? vehicle.model,
          idValue: req.body.idValue ?? vehicle.idValue,
          status: req.body.status ?? vehicle.status,
          location: req.body.location ?? vehicle.location,
          driver: req.body.driver ?? vehicle.driver,
          insuranceDate: dateValue(req.body, vehicle.insuranceDate, 'insuranceDate'),
          fcDate: dateValue(req.body, vehicle.fcDate, 'fcDate'),
          roadTaxDate: dateValue(req.body, vehicle.roadTaxDate, 'roadTaxDate'),
          emissionDate: dateValue(req.body, vehicle.emissionDate, 'emissionDate'),
          permitDate: dateValue(req.body, vehicle.permitDate, 'permitDate'),
        },
        { transaction },
      )
      await syncDocuments(vehicle, req.body, transaction)
      return Vehicle.findByPk(vehicle.id, { include: includeDocuments, transaction })
    } catch (error) {
      rethrowVehicleWriteError(error)
      return null
    }
  })

  res.json({ message: 'Vehicle updated successfully', vehicle: normalizeVehicle(result) })
})

const deleteVehicle = asyncHandler(async (req, res) => {
  const vehicle = await Vehicle.findByPk(req.params.id)
  if (!vehicle) throw new ApiError(404, 'Vehicle not found')
  await vehicle.destroy()
  res.json({ message: 'Vehicle deleted successfully' })
})

module.exports = {
  createVehicle,
  deleteVehicle,
  getVehicle,
  listVehicles,
  updateVehicle,
}
