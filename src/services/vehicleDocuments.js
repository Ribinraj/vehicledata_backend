const DOCUMENT_RENEWAL_FIELDS = [
  { name: 'Insurance', renewedKey: 'insuranceRenewedDate', expiryKey: 'insuranceDate' },
  { name: 'FC', renewedKey: 'fcRenewedDate', expiryKey: 'fcDate' },
  { name: 'Road Tax', renewedKey: 'roadTaxRenewedDate', expiryKey: 'roadTaxDate' },
  { name: 'Emission', renewedKey: 'emissionRenewedDate', expiryKey: 'emissionDate' },
  { name: 'Permit', renewedKey: 'permitRenewedDate', expiryKey: 'permitDate' },
]

const documentByName = (documents, name) => documents?.find((document) => document.name === name)
const ownValue = (source, key, fallback) =>
  Object.prototype.hasOwnProperty.call(source, key) ? source[key] || null : fallback || null

const buildDocumentsFromVehicle = (vehicle) => {
  return DOCUMENT_RENEWAL_FIELDS.map(({ name, renewedKey, expiryKey }) => {
    const existingDocument = documentByName(vehicle.documents, name)
    return {
      name,
      renewedDate: ownValue(vehicle, renewedKey, existingDocument?.renewedDate),
      expiryDate: ownValue(vehicle, expiryKey, existingDocument?.expiryDate),
    }
  }).filter((document) => document.renewedDate && document.expiryDate)
}

const nearestDocument = (documents) => {
  if (!documents?.length) return null
  return [...documents].sort((first, second) => new Date(first.expiryDate) - new Date(second.expiryDate))[0]
}

module.exports = {
  buildDocumentsFromVehicle,
  DOCUMENT_RENEWAL_FIELDS,
  nearestDocument,
}
