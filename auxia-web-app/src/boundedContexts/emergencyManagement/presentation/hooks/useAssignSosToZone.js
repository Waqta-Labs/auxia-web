import { useMutation, useQueryClient } from '@tanstack/react-query';
import { assignSosToZoneUseCase } from '../../infrastructure/container.js';

export function useAssignSosToZone() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input) => assignSosToZoneUseCase.execute(input),
    // El SOS pasa a contar en la zona: se refrescan la lista, el resumen de reportes y el ranking.
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ['sosAlerts'] }),
        queryClient.invalidateQueries({ queryKey: ['fieldReports'] }),
        queryClient.invalidateQueries({ queryKey: ['zones'] }),
      ]),
  });
}
