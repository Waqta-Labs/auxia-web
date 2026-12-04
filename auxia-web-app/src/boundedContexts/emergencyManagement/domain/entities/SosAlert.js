// SOS que un ciudadano envió desde la app (también los que llegaron por Mesh), con lo que marcó en él.
export class SosAlert {
  constructor({ id, reportId, category, text, reportedAt, latitude, longitude, zoneId, people, accessConditions }) {
    this.id = id;                                 // id del reporte de campo (clave de la lista)
    this.reportId = reportId;                     // id que generó el teléfono (clientReportId); null si no se pudo leer
    this.category = category;                     // MEDICAL | RESCUE | SUPPLIES; null si no se pudo leer
    this.text = text;                             // texto del reporte
    this.reportedAt = reportedAt;                 // epoch ms
    this.latitude = latitude ?? null;
    this.longitude = longitude ?? null;
    this.hasPosition = latitude != null && longitude != null; // el teléfono puede no tener GPS
    this.zoneId = zoneId ?? null;
    this.isPendingZone = zoneId == null;          // fuera de las zonas registradas: aún sin zona
    this.people = people;                         // { children, elderly, injured }
    this.accessConditions = accessConditions;     // p. ej. ['ROAD_BLOCKED']
    Object.freeze(this);
  }
}
