import { Screen } from '@/components/screen';
import { StyledRefreshControl } from '@/components/styled-refresh-control';
import { BatchSummaryCard } from '@/features/dashboard/components/batch-summary-card';
import { LiveSensorFeedsSection } from '@/features/dashboard/components/live-sensor-feeds-section';
import { MachineStatusCard } from '@/features/dashboard/components/machine-status-card';
import { DeviceConnectionCard } from '@/features/dashboard/components/device-connection-card';
import { useDeviceConnectionToast } from '@/features/dashboard/components/device-connection-toast';
import type { ConnectionStatus } from '@/features/dashboard/types';
import { useCallback, useState, useEffect, useRef } from 'react';
import { ScrollView } from 'react-native';
import { useCSSVariable } from 'uniwind';

export default function DashboardScreen() {
  const accent = useCSSVariable('--color-accent') as string;
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const showConnectionToast = useDeviceConnectionToast();
  const [status, setStatus] = useState<ConnectionStatus>('connected');
  const prevStatusRef = useRef<ConnectionStatus>(status);

  useEffect(() => {
    // Only show toast on status change, not on initial mount
    if (prevStatusRef.current !== status) {
      showConnectionToast(status, 'BLOCA-machine01');
      prevStatusRef.current = status;
    }
  }, [status, showConnectionToast]);

  return (
    <Screen>
      <ScrollView
        contentContainerClassName='p-4 gap-6'
        showsVerticalScrollIndicator={false}
        refreshControl={
          <StyledRefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[accent]}
            tintColorClassName='accent-accent'
            progressBackgroundColorClassName='accent-surface'
          />
        }
      >
        <MachineStatusCard />
        <DeviceConnectionCard status={status} machineId='BLOCA-machine01' />
        <LiveSensorFeedsSection />
        <BatchSummaryCard />
      </ScrollView>
    </Screen>
  );
}
