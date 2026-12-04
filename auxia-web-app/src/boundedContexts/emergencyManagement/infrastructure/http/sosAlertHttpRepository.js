import { SosAlertRepository } from '../../domain/repositories/sosAlertRepository.js';
import { recentCitizenReports, toSosAlerts } from '../mappers/emergencyMapper.js';
import { httpClient } from '@shared/infrastructure/http/httpClient.js';
import { asList } from '@shared/infrastructure/http/asList.js';
import { toApiError } from '@shared/infrastructure/http/toApiError.js';

export class SosAlertHttpRepository extends SosAlertRepository {
  async listRecent(emergencyId, limit) {
    const { data } = await httpClient.get('/emergencies/' + emergencyId + '/field-reports');
    const reports = recentCitizenReports(asList(data), limit);
    const details = await Promise.all(reports.map((report) => this.#sosOf(report.id)));
    const sosByReportId = Object.fromEntries(reports.map((report, i) => [report.id, details[i]]));
    return toSosAlerts(reports, sosByReportId);
  }

  async assignZone(fieldReportId, zoneId) {
    try {
      await httpClient.patch('/field-reports/' + fieldReportId + '/zone', { zoneId });
    } catch (error) {
      throw toApiError(error);
    }
  }

  // Un reporte que no sale de un SOS responde 404: se muestra sin categoría ni ubicación. Otros errores suben.
  async #sosOf(fieldReportId) {
    try {
      const { data } = await httpClient.get('/field-reports/' + fieldReportId + '/sos');
      return data;
    } catch (error) {
      if (error.response?.status === 404) return null;
      throw error;
    }
  }
}
