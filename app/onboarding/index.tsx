import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Button, StepDots } from '../../components';
import { Colors, Spacing, Typography } from '../../constants';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.appName}>Zeluna</Text>
        <Text style={styles.title}>Bem-vindo ao seu espaço mental</Text>
        <Text style={styles.subtitle}>
          Um lugar calmo para organizar pensamentos, criar hábitos de autocuidado e acompanhar como você está, no
          seu próprio ritmo.
        </Text>
      </View>

      <View style={styles.footer}>
        <StepDots total={3} current={0} />
        <Button label="Continuar" onPress={() => router.push('/onboarding/disclaimer')} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'space-between',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xxl,
    gap: Spacing.lg,
  },
  appName: {
    fontSize: Typography.size.hero,
    fontWeight: Typography.weight.extrabold,
    color: Colors.primary,
  },
  title: {
    fontSize: Typography.size.xl,
    fontWeight: Typography.weight.semibold,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: Typography.size.md,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: Typography.size.md * Typography.lineHeight.relaxed,
  },
  footer: {
    paddingHorizontal: Spacing.xxl,
    paddingBottom: Spacing.xxl,
    gap: Spacing.xl,
  },
});
