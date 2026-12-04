import { PriorityLevel } from '../enums/priorityLevel.js';

// Qué conviene hacer con una zona, a partir de su nivel de prioridad y del acceso que reportan los
// ciudadanos. Los factores del score explican por qué la zona está donde está; esto dice el siguiente paso.
export const ZoneRecommendation = Object.freeze({
  ATTEND_FIRST: 'attendFirst',                 // crítica o alta: asignar brigada ya
  ATTEND_FIRST_BLOCKED: 'attendFirstBlocked',  // crítica o alta, con la vía bloqueada: además, buscar otra ruta
  ATTEND_AFTER: 'attendAfter',                 // media: después de las críticas y altas
  MONITOR: 'monitor',                          // baja: vigilar nuevos reportes
  COMPLETE_DATA: 'completeData',               // sin puntaje: faltan datos para priorizarla
});

const URGENT = new Set([PriorityLevel.CRITICAL, PriorityLevel.HIGH]);

export function recommendFor({ priorityLevel = null, blockedRoadReports = 0 } = {}) {
  if (URGENT.has(priorityLevel)) {
    return blockedRoadReports > 0 ? ZoneRecommendation.ATTEND_FIRST_BLOCKED : ZoneRecommendation.ATTEND_FIRST;
  }
  if (priorityLevel === PriorityLevel.MEDIUM) return ZoneRecommendation.ATTEND_AFTER;
  if (priorityLevel === PriorityLevel.LOW) return ZoneRecommendation.MONITOR;
  return ZoneRecommendation.COMPLETE_DATA;
}
