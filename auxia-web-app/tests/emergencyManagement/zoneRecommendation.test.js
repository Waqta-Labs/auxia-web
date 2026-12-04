import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { recommendFor, ZoneRecommendation } from '@bc/emergencyManagement/domain/services/zoneRecommendation.js';

describe('Recomendación de qué hacer con una zona (heurística #3 de la Web App)', () => {
  it('una zona crítica o alta se atiende primero', () => {
    assert.equal(recommendFor({ priorityLevel: 'CRITICAL' }), ZoneRecommendation.ATTEND_FIRST);
    assert.equal(recommendFor({ priorityLevel: 'HIGH' }), ZoneRecommendation.ATTEND_FIRST);
  });

  it('si los ciudadanos reportan la vía bloqueada, además pide buscar otra ruta', () => {
    assert.equal(recommendFor({ priorityLevel: 'CRITICAL', blockedRoadReports: 2 }), ZoneRecommendation.ATTEND_FIRST_BLOCKED);
  });

  it('la vía bloqueada no vuelve urgente una zona de prioridad media o baja', () => {
    assert.equal(recommendFor({ priorityLevel: 'MEDIUM', blockedRoadReports: 3 }), ZoneRecommendation.ATTEND_AFTER);
    assert.equal(recommendFor({ priorityLevel: 'LOW', blockedRoadReports: 1 }), ZoneRecommendation.MONITOR);
  });

  it('una zona sin puntaje pide completar sus datos', () => {
    assert.equal(recommendFor({ priorityLevel: null }), ZoneRecommendation.COMPLETE_DATA);
    assert.equal(recommendFor(), ZoneRecommendation.COMPLETE_DATA);
  });
});
