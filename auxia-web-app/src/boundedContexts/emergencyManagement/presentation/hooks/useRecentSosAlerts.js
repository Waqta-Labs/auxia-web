import { useQuery } from '@tanstack/react-query';
import { getRecentSosAlertsUseCase } from '../../infrastructure/container.js';

const RECENT_SOS = 8;
const REFRESH_MS = 15000; // los SOS llegan en cualquier momento: la lista se actualiza sola

export function useRecentSosAlerts(emergencyId, limit = RECENT_SOS) {
  return useQuery({
    queryKey: ['sosAlerts', emergencyId, limit],
    queryFn: () => getRecentSosAlertsUseCase.execute(emergencyId, limit),
    enabled: Boolean(emergencyId),
    refetchInterval: REFRESH_MS,
  });
}
