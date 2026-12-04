export class GetRecentSosAlerts {
  constructor(sosAlertRepository) {
    this.sosAlertRepository = sosAlertRepository;
  }

  execute(emergencyId, limit) {
    return this.sosAlertRepository.listRecent(emergencyId, limit);
  }
}
