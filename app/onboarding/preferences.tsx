import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAuth } from '../../hooks';
import { saveProfilePreferences } from '../../lib';
import { Button, StepDots, TextField } from '../../components';
import { Colors, Radius, Spacing, Typography } from '../../constants';
import { useOnboardingData } from './_context';

const CHECKIN_OPTIONS = [
  { label: 'Manhã', time: '08:00' },
  { label: 'Tarde', time: '14:00' },
  { label: 'Noite', time: '20:00' },
  { label: 'Antes de dormir', time: '22:00' },
];

export default function PreferencesScreen() {
  const router = useRouter();
  const { user, completeOnboarding } = useAuth();
  const { data, setPreferredName, setCheckinTime } = useOnboardingData();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFinish = async () => {
    if (!data.preferredName.trim()) {
      setError('Conte como você gostaria de ser chamado.');
      return;
    }
    if (!user) return;

    setError(null);
    setLoading(true);

    const { error: saveError } = await saveProfilePreferences(user.id, data);
    if (saveError) {
      setLoading(false);
      setError('Não foi possível salvar suas preferências. Tente novamente.');
      return;
    }

    await completeOnboarding();
    setLoading(false);
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Só mais um passo</Text>
            <Text style={styles.subtitle}>Vamos personalizar sua experiência</Text>
          </View>

          <TextField
            label="Como você gostaria de ser chamado?"
            placeholder="Seu nome preferido"
            value={data.preferredName}
            onChangeText={setPreferredName}
          />

          <View style={styles.checkinSection}>
            <Text style={styles.label}>Quando você quer fazer seu check-in diário?</Text>
            <View style={styles.chipsRow}>
              {CHECKIN_OPTIONS.map((option) => {
                const selected = data.checkinTime === option.time;
                return (
                  <Pressable
                    key={option.time}
                    onPress={() => setCheckinTime(option.time)}
                    style={[styles.chip, selected && styles.chipSelected]}
                  >
                    <Text style={[styles.chipLabel, selected && styles.chipSelectedText]}>{option.label}</Text>
                    <Text style={[styles.chipTime, selected && styles.chipSelectedText]}>{option.time}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          {error ? <Text style={styles.errorText}>{error}</Text> : null}
        </View>

        <View style={styles.footer}>
          <StepDots total={3} current={2} />
          <Button label="Concluir" onPress={handleFinish} loading={loading} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  flex: { flex: 1, justifyContent: 'space-between' },
  content: {
    paddingHorizontal: Spacing.xxl,
    paddingTop: Spacing.huge,
    gap: Spacing.xl,
  },
  header: { gap: Spacing.xs },
  title: {
    fontSize: Typography.size.xxl,
    fontWeight: Typography.weight.bold,
    color: Colors.textPrimary,
  },
  subtitle: {
    fontSize: Typography.size.md,
    color: Colors.textSecondary,
  },
  checkinSection: { gap: Spacing.sm },
  label: {
    fontSize: Typography.size.sm,
    fontWeight: Typography.weight.medium,
    color: Colors.textSecondary,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  chip: {
    minWidth: 96,
    minHeight: 56,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    gap: 2,
  },
  chipSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryDim,
  },
  chipLabel: {
    fontSize: Typography.size.sm,
    color: Colors.textPrimary,
    fontWeight: Typography.weight.medium,
  },
  chipTime: {
    fontSize: Typography.size.xs,
    color: Colors.textSecondary,
  },
  chipSelectedText: {
    color: Colors.textPrimary,
  },
  errorText: {
    color: Colors.error,
    fontSize: Typography.size.sm,
  },
  footer: {
    paddingHorizontal: Spacing.xxl,
    paddingBottom: Spacing.xxl,
    gap: Spacing.xl,
  },
});
