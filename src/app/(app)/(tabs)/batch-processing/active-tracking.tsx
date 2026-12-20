import { Screen } from '@/components/screen';
import { EmergencyStopButton } from '@/features/batch-processing/components/emergency-stop-button';
import { KillPowerDialog } from '@/features/batch-processing/components/kill-power-dialog';
import { LiveReadingsSection } from '@/features/batch-processing/components/live-readings-section';
import { PhaseCard } from '@/features/batch-processing/components/phase-card';
import { useMachineTelemetry } from '@/features/machines/api/get-machine-telemetry';
import { format } from 'date-fns';
import { useState } from 'react';
import { ScrollView } from 'react-native';
import { mockPhaseProgress } from '@/features/batch-processing/data/mock-phase-progress';

export default function ActiveTrackingScreen() {
  const [isKillPowerDialogOpen, setIsKillPowerDialogOpen] = useState(false);

  const { data: telemetry } = useMachineTelemetry();

  const [heatingS, setHeatingS] = useState(0);
  const [coolingS, setCoolingS] = useState(0);

  if (
    telemetry?.phase === 'heating' &&
    heatingS !== telemetry.phase_elapsed_s
  ) {
    setHeatingS(telemetry.phase_elapsed_s);
    setCoolingS(0);
  }

  if (
    telemetry?.phase === 'cooling' &&
    coolingS !== telemetry.phase_elapsed_s
  ) {
    setCoolingS(telemetry.phase_elapsed_s);
  }

  return (
    <Screen>
      <ScrollView
        contentContainerClassName='p-4 gap-6'
        showsVerticalScrollIndicator={false}
      >
        <PhaseCard phaseProgress={mockPhaseProgress} />
        <LiveReadingsSection
          data={{
            temp_c: telemetry?.temp_c ?? 0,
            pressure_psi: telemetry?.pressure_psi ?? 0,
            heating: format(new Date(heatingS * 1000), 'mm:ss'),
            cooling: format(new Date(coolingS * 1000), 'mm:ss'),
            height_cm: telemetry?.height_cm ?? 0,
            power_kw: telemetry?.power_kw ?? 0,
          }}
        />
        <EmergencyStopButton onPress={() => setIsKillPowerDialogOpen(true)} />
      </ScrollView>

      <KillPowerDialog
        isOpen={isKillPowerDialogOpen}
        onOpenChange={setIsKillPowerDialogOpen}
      />
    </Screen>
  );
}
