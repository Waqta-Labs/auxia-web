import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { formatDateTime } from '@shared/utils/formatters.js';
import { useAssignSosToZone } from '../hooks/useAssignSosToZone.js';

const PEOPLE = ['children', 'elderly', 'injured'];

// Solo la autoridad: elige la zona de un SOS que cayó fuera de las registradas, para que cuente en su puntaje.
function AssignZone({ alert, zones }) {
  const { t } = useTranslation('emergencyManagement');
  const [zoneId, setZoneId] = useState('');
  const assign = useAssignSosToZone();
  const failure = assign.error;
  const message = failure && (failure.status === 409 ? t('sos.assign.alreadyAssigned') : t('sos.assign.error'));

  return (
    <div className="sos__assign">
      <select value={zoneId} onChange={(event) => setZoneId(event.target.value)} aria-label={t('sos.assign.label')} disabled={assign.isPending}>
        <option value="">{t('sos.assign.choose')}</option>
        {zones.map((zone) => <option key={zone.id} value={zone.id}>{zone.name}</option>)}
      </select>
      <button type="button" className="sos__assign-btn" disabled={!zoneId || assign.isPending} onClick={() => assign.mutate({ fieldReportId: alert.id, zoneId })}>
        {assign.isPending ? t('sos.assign.saving') : t('sos.assign.action')}
      </button>
      {message && <span className="sos__assign-error" role="alert">{message}</span>}
    </div>
  );
}

// SOS que los ciudadanos enviaron, del más reciente al más antiguo; también los que aún no tienen zona.
export default function SosAlertsCard({ alerts = [], zones = [], loading = false, error = false, canAssign = false }) {
  const { t, i18n } = useTranslation('emergencyManagement');
  const zoneName = (id) => zones.find((zone) => zone.id === id)?.name ?? null;

  const where = (alert) => {
    const place = alert.isPendingZone ? t('sos.noZone') : zoneName(alert.zoneId) ?? t('sos.noZone');
    const spot = alert.hasPosition ? alert.latitude.toFixed(4) + ', ' + alert.longitude.toFixed(4) : t('sos.noPosition');
    return place + ' · ' + spot;
  };
  const details = (alert) => [
    ...PEOPLE.filter((kind) => alert.people[kind] > 0).map((kind) => t('sos.' + kind, { count: alert.people[kind] })),
    ...alert.accessConditions.map((condition) => t('access.' + condition, { defaultValue: condition })),
  ];

  return (
    <section className="panel">
      <header className="panel__head">
        <h2 className="panel__title">{t('sos.title')}</h2>
        <span className="panel__note">{t('sos.subtitle')}</span>
      </header>

      {error && <p className="db-alert" role="alert">{t('sos.error')}</p>}
      {loading && [0, 1, 2].map((i) => <span key={i} className="skeleton sos__skeleton" />)}
      {!loading && !error && alerts.length === 0 && <p className="muted">{t('sos.empty')}</p>}

      <ul className="sos">
        {!loading && alerts.map((alert) => (
          <li key={alert.id} className={'sos__item' + (alert.isPendingZone ? ' is-pending' : '')}>
            <div className="sos__head">
              <span className={'sos__category sos__category--' + (alert.category ?? 'UNKNOWN')}>
                {alert.category ? t('sos.category.' + alert.category) : t('sos.unknownCategory')}
              </span>
              <time className="sos__time">{formatDateTime(alert.reportedAt, i18n.resolvedLanguage)}</time>
            </div>
            <p className="sos__text">{alert.text}</p>
            <p className="sos__meta">{where(alert)}</p>
            {details(alert).length > 0 && (
              <p className="sos__tags">
                {details(alert).map((label) => <span key={label} className="tag">{label}</span>)}
              </p>
            )}
            {canAssign && alert.isPendingZone && <AssignZone alert={alert} zones={zones} />}
          </li>
        ))}
      </ul>
    </section>
  );
}
