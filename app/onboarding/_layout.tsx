import { Stack } from 'expo-router';
import { Colors } from '../../constants';
import { OnboardingProvider } from './_context';

export default function OnboardingLayout() {
  return (
    <OnboardingProvider>
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: Colors.background } }} />
    </OnboardingProvider>
  );
}
