// La autoridad asigna zona a un SOS que cayó fuera de las zonas registradas: desde entonces cuenta
// en el puntaje de esa zona (el backend lo recalcula).
export class AssignSosToZone {
  constructor(sosAlertRepository) {
    this.sosAlertRepository = sosAlertRepository;
  }

  async execute({ fieldReportId, zoneId }) {
    if (!fieldReportId || !zoneId) throw new Error('zoneRequired');
    return this.sosAlertRepository.assignZone(fieldReportId, zoneId);
  }
}
