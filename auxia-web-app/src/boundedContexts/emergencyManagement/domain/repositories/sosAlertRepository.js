// Contrato. Backend: GET /api/v1/emergencies/{emergencyId}/field-reports y
// GET /api/v1/field-reports/{fieldReportId}/sos (categoría, ubicación y personas que marcó el ciudadano).
export class SosAlertRepository {
  // eslint-disable-next-line no-unused-vars
  async listRecent(emergencyId, limit) {
    throw new Error('SosAlertRepository.listRecent no implementado');
  }

  // Backend: PATCH /api/v1/field-reports/{fieldReportId}/zone (solo Autoridad; 409 si ya tiene zona).
  // eslint-disable-next-line no-unused-vars
  async assignZone(fieldReportId, zoneId) {
    throw new Error('SosAlertRepository.assignZone no implementado');
  }
}
