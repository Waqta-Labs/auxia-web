import { SosAlertRepository } from '../../domain/repositories/sosAlertRepository.js';
import { recentCitizenReports, toSosAlerts } from '../mappers/emergencyMapper.js';
import { delay } from '@shared/infrastructure/mock/delay.js';
import { sosReportDtos, sosDetailDtos } from './fixtures.js';

export class SosAlertMockRepository extends SosAlertRepository {
  async listRecent(emergencyId, limit) {
    await delay(450);
    return toSosAlerts(recentCitizenReports(sosReportDtos, limit), sosDetailDtos);
  }

  async assignZone(fieldReportId, zoneId) {
    await delay(300);
    const report = sosReportDtos.find((dto) => dto.id === fieldReportId);
    if (report) report.zoneId = zoneId;
  }
}
