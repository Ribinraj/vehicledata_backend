const { Vehicle, VehicleDocument } = require('../models')
const { daysUntil } = require('../utils/dateUtils')
const asyncHandler = require('../utils/asyncHandler')

const DUE_SOON_DAYS = 30
const DEFAULT_LIMIT = 20
const HOME_LIMIT = 3

const toPositiveInt = (value, fallback) => {
  const parsed = Number.parseInt(value, 10)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback
}

const statusLabel = (daysLeft) => {
  if (daysLeft < 0) return `${Math.abs(daysLeft)} days overdue`
  if (daysLeft === 0) return 'Due today'
  if (daysLeft === 1) return 'In 1 day'
  if (daysLeft <= DUE_SOON_DAYS) return `In ${daysLeft} days`
  return 'Upcoming'
}

const buildRenewalRow = (vehicle, document) => {
  const daysLeft = daysUntil(document.expiryDate)
  return {
    id: document.id,
    vehicleId: vehicle.id,
    vehicleNumber: vehicle.vehicleNumber,
    vehicleType: vehicle.vehicleType,
    owner: vehicle.owner,
    renewalType: document.name,
    renewedDate: document.renewedDate,
    lastDate: document.expiryDate,
    daysLeft,
    statusLabel: statusLabel(daysLeft),
  }
}

const loadDashboardData = async () => {
  const vehicles = await Vehicle.findAll({
    include: [{ model: VehicleDocument, as: 'documents' }],
  })

  const renewals = vehicles.flatMap((vehicle) =>
    vehicle.documents.map((document) => buildRenewalRow(vehicle, document)),
  )

  const upcomingRenewals = renewals
    .filter((renewal) => renewal.daysLeft >= 0)
    .sort((first, second) => first.daysLeft - second.daysLeft)

  const recentlyRenewed = [...renewals].sort(
    (first, second) => new Date(second.renewedDate) - new Date(first.renewedDate),
  )

  const summary = {
    totalVehicles: vehicles.length,
    activeVehicles: vehicles.filter((vehicle) => vehicle.status === 'Active').length,
    renewalsDueSoon: upcomingRenewals.filter((renewal) => renewal.daysLeft <= DUE_SOON_DAYS).length,
    inMaintenance: vehicles.filter((vehicle) => vehicle.status === 'Maintenance').length,
  }

  return {
    recentlyRenewed,
    summary,
    upcomingRenewals,
  }
}

const paginate = (items, req) => {
  const page = toPositiveInt(req.query.page, 1)
  const limit = toPositiveInt(req.query.limit, DEFAULT_LIMIT)
  const total = items.length
  const totalPages = Math.ceil(total / limit) || 1
  const start = (page - 1) * limit

  return {
    items: items.slice(start, start + limit),
    pagination: {
      page,
      limit,
      total,
      totalPages,
    },
  }
}

const getDashboard = asyncHandler(async (_req, res) => {
  const { summary } = await loadDashboardData()
  res.json({ summary })
})

const getDashboardHome = asyncHandler(async (_req, res) => {
  const { recentlyRenewed, summary, upcomingRenewals } = await loadDashboardData()
  res.json({
    summary,
    upcomingRenewals: upcomingRenewals.slice(0, HOME_LIMIT),
    recentlyRenewed: recentlyRenewed.slice(0, HOME_LIMIT),
  })
})

const getUpcomingRenewals = asyncHandler(async (req, res) => {
  const { upcomingRenewals } = await loadDashboardData()
  res.json(paginate(upcomingRenewals, req))
})

const getRecentlyRenewed = asyncHandler(async (req, res) => {
  const { recentlyRenewed } = await loadDashboardData()
  res.json(paginate(recentlyRenewed, req))
})

module.exports = {
  getDashboard,
  getDashboardHome,
  getRecentlyRenewed,
  getUpcomingRenewals,
}
