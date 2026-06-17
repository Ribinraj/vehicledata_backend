const { Vehicle, VehicleDocument } = require('../models')
const { daysUntil } = require('../utils/dateUtils')
const asyncHandler = require('../utils/asyncHandler')

const getRenewalReport = asyncHandler(async (_req, res) => {
  const vehicles = await Vehicle.findAll({
    include: [{ model: VehicleDocument, as: 'documents' }],
  })

  const rows = vehicles
    .flatMap((vehicle) =>
      vehicle.documents.map((document) => ({
        id: document.id,
        vehicleId: vehicle.id,
        vehicleNumber: vehicle.vehicleNumber,
        vehicleType: vehicle.vehicleType,
        owner: vehicle.owner,
        nextRenewalType: document.name,
        nextRenewalDate: document.expiryDate,
        renewedDate: document.renewedDate,
        daysLeft: daysUntil(document.expiryDate),
      })),
    )
    .sort((first, second) => first.daysLeft - second.daysLeft)

  res.json({ rows })
})

module.exports = {
  getRenewalReport,
}

