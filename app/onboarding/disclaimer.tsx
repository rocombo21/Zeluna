import { Linking, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Button, StepDots } from '../../components';
import { Colors, Radius, Spacing, Typography } from '../../constants';

export default function DisclaimerScreen() {
  const router = useRouter();

  const handleCallCVV = () => {
    Linking.openURL('tel:188');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Antes de continuar</Text>
        <Text style={styles.paragraph}>
          O Zeluna é uma ferramenta de apoio ao bem-estar emocional. Ele não substitui acompanhamento psicológico
          ou psiquiátrico profissional.
        </Text>
        <Text style={styles.paragraph}>Se você está em sofrimento intenso ou em risco, busque ajuda imediata.</Text>

        <View style={styles.cvvCard}>
          <View style={styles.cvvHeader}>
            <Ionicons name="call-outline" size={20} color={Colors.secondary} />
            <Text style={styles.cvvTitle}>CVV — Centro de Valorização da Vida</Text>
          </View>
          <Text style={styles.cvvText}>Apoio emocional gratuito, 24h por dia, todos os dias.</Text>
          <Button label="Ligar para 188" variant="secondary" onPress={handleCallCVV} />
        </View>
      </View>

      <View style={styles.footer}>
        <StepDots total={3} current={1} />
        <Button label="Entendi, continuar" onPress={() => router.push('/onboarding/preferences')} />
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
    paddingHorizontal: Spacing.xxl,
    paddingTop: Spacing.huge,
    gap: Spacing.lg,
  },
  title: {
    fontSize: Typography.size.xxl,
    fontWeight: Typography.weight.bold,
    color: Colors.textPrimary,
  },
  paragraph: {
    fontSize: Typography.size.md,
    color: Colors.textSecondary,
    lineHeight: Typography.size.md * Typography.lineHeight.relaxed,
  },
  cvvCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.lg,
    gap: Spacing.md,
    marginTop: Spacing.md,
  },
  cvvHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  cvvTitle: {
    fontSize: Typography.size.md,
    fontWeight: Typography.weight.semibold,
    color: Colors.textPrimary,
  },
  cvvText: {
    fontSize: Typography.size.sm,
    color: Colors.textSecondary,
  },
  footer: {
    paddingHorizontal: Spacing.xxl,
    paddingBottom: Spacing.xxl,
    gap: Spacing.xl,
  },
});
