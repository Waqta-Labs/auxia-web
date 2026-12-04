import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { recentCitizenReports, toSosAlerts } from '@bc/emergencyManagement/infrastructure/mappers/emergencyMapper.js';

// Elementos de GET /emergencies/{emergencyId}/field-reports (FieldReportResource del Backend API).
const report = (id, source, reportedAt, zoneId = null) => ({ id, source, text: 'SOS ' + id, reportedAt, zoneId });

describe('SOS recientes de ciudadanos', () => {
  it('se queda con los reportes ciudadanos, del más reciente al más antiguo, hasta el límite', () => {
    const reports = [
      report('a', 'CITIZEN', '2026-12-03T10:00:00'),
      report('b', 'AUTHORITY', '2026-12-03T12:00:00'),
      report('c', 'CITIZEN', '2026-12-03T11:00:00'),
      report('d', 'CITIZEN', '2026-12-03T09:00:00'),
    ];

    assert.deepEqual(recentCitizenReports(reports, 2).map((r) => r.id), ['c', 'a']);
  });

  it('muestra la categoría, la ubicación y las personas que marcó el ciudadano', () => {
    const [alert] = toSosAlerts([report('a', 'CITIZEN', '2026-12-03T10:00:00')], {
      a: {
        clientReportId: 'c1',
        category: 'MEDICAL',
        location: { latitude: -12.1017, longitude: -77.0176 },
        people: { children: 1, elderly: 0, injured: 2 },
        accessConditions: ['ROAD_BLOCKED'],
      },
    });

    assert.equal(alert.category, 'MEDICAL');
    assert.equal(alert.hasPosition, true);
    assert.equal(alert.latitude, -12.1017);
    assert.deepEqual(alert.people, { children: 1, elderly: 0, injured: 2 });
    assert.deepEqual(alert.accessConditions, ['ROAD_BLOCKED']);
  });

  it('un SOS fuera de las zonas queda sin zona pero se lista', () => {
    const [alert] = toSosAlerts([report('a', 'CITIZEN', '2026-12-03T10:00:00', null)]);

    assert.equal(alert.isPendingZone, true);
    assert.equal(alert.zoneId, null);
  });

  it('sin el detalle del SOS (404) la alerta se lista sin categoría ni ubicación', () => {
    const [alert] = toSosAlerts([report('a', 'CITIZEN', '2026-12-03T10:00:00', 'z1')], {});

    assert.equal(alert.category, null);
    assert.equal(alert.hasPosition, false);
    assert.equal(alert.isPendingZone, false);
    assert.deepEqual(alert.people, { children: 0, elderly: 0, injured: 0 });
  });
});
