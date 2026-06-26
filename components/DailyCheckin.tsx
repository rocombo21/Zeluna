import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useCheckins } from '../hooks';
import { Card } from './Card';
import { Button } from './Button';
import { TextField } from './TextField';
import { Colors, Radius, Spacing, Typography } from '../constants';

const MOOD_OPTIONS = [
  { value: 1, emoji: '😞', label: 'Mal' },
  { value: 2, emoji: '😕', label: 'Baixo' },
  { value: 3, emoji: '😐', label: 'Neutro' },
  { value: 4, emoji: '🙂', label: 'Bem' },
  { value: 5, emoji: '😄', label: 'Ótimo' },
];

const WEEKDAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

function getMoodOption(value: number) {
  return MOOD_OPTIONS.find((option) => option.value === value);
}

function getLast7Days(): string[] {
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    return date.toISOString().slice(0, 10);
  });
}

function formatWeekday(dateStr: string): string {
  const date = new Date(`${dateStr}T00:00:00`);
  return WEEKDAYS[date.getDay()];
}

export function DailyCheckin() {
  const { todayCheckin, history, loading, registerCheckin } = useCheckins();
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const last7Days = getLast7Days();
  const historyByDate = new Map<string, (typeof history)[number]>();
  history.forEach((entry) => {
    historyByDate.set(entry.createdAt.slice(0, 10), entry);
  });

  const handleConfirm = async () => {
    if (!selectedMood) {
      setError('Escolha como você está se sentindo.');
      return;
    }

    setError(null);
    setSubmitting(true);
    const { error: saveError } = await registerCheckin(selectedMood, note);
    setSubmitting(false);

    if (saveError) {
      setError('Não foi possível salvar seu check-in. Tente novamente.');
    }
  };

  return (
    <Card style={styles.card}>
      <Text style={styles.title}>Check-in do dia</Text>

      {loading ? null : todayCheckin ? (
        <View style={styles.summary}>
          <View style={styles.summaryMood}>
            <Text style={styles.summaryEmoji}>{getMoodOption(todayCheckin.humor)?.emoji}</Text>
            <View>
              <Text style={styles.summaryLabel}>{getMoodOption(todayCheckin.humor)?.label}</Text>
              <Text style={styles.summaryScale}>Humor {todayCheckin.humor}/5</Text>
            </View>
          </View>
          {todayCheckin.notaOpcional ? <Text style={styles.summaryNote}>"{todayCheckin.notaOpcional}"</Text> : null}
          <Text style={styles.summaryHint}>Você já fez seu check-in hoje.</Text>
        </View>
      ) : (
        <View style={styles.form}>
          <View style={styles.moodRow}>
            {MOOD_OPTIONS.map((option) => {
              const selected = selectedMood === option.value;
              return (
                <Pressable
                  key={option.value}
                  onPress={() => setSelectedMood(option.value)}
                  style={[styles.moodChip, selected && styles.moodChipSelected]}
                  accessibilityRole="button"
                >
                  <Text style={styles.moodEmoji}>{option.emoji}</Text>
                  <Text style={styles.moodNumber}>{option.value}</Text>
                </Pressable>
              );
            })}
          </View>

          <TextField
            label="Quer contar mais alguma coisa? (opcional)"
            placeholder="Escreva aqui..."
            value={note}
            onChangeText={setNote}
            multiline
            numberOfLines={3}
          />

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <Button label="Confirmar check-in" onPress={handleConfirm} loading={submitting} />
        </View>
      )}

      <View style={styles.historyRow}>
        {last7Days.map((date) => {
          const entry = historyByDate.get(date);
          const emoji = entry ? getMoodOption(entry.humor)?.emoji : null;
          return (
            <View key={date} style={styles.historyDay}>
              <Text style={styles.historyWeekday}>{formatWeekday(date)}</Text>
              <View style={[styles.historyDot, emoji && styles.historyDotFilled]}>
                {emoji ? <Text style={styles.historyEmoji}>{emoji}</Text> : null}
              </View>
            </View>
          );
        })}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: Spacing.md,
  },
  title: {
    fontSize: Typography.size.md,
    fontWeight: Typography.weight.semibold,
    color: Colors.textPrimary,
  },
  form: {
    gap: Spacing.md,
  },
  moodRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  moodChip: {
    width: 56,
    minHeight: 56,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surfaceElevated,
    gap: 2,
    paddingVertical: Spacing.xs,
  },
  moodChipSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryDim,
  },
  moodEmoji: {
    fontSize: Typography.size.lg,
  },
  moodNumber: {
    fontSize: Typography.size.xs,
    color: Colors.textSecondary,
  },
  errorText: {
    color: Colors.error,
    fontSize: Typography.size.sm,
  },
  summary: {
    gap: Spacing.sm,
  },
  summaryMood: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  summaryEmoji: {
    fontSize: Typography.size.xxl,
  },
  summaryLabel: {
    fontSize: Typography.size.md,
    fontWeight: Typography.weight.medium,
    color: Colors.textPrimary,
  },
  summaryScale: {
    fontSize: Typography.size.xs,
    color: Colors.textSecondary,
  },
  summaryNote: {
    fontSize: Typography.size.sm,
    color: Colors.textSecondary,
    fontStyle: 'italic',
  },
  summaryHint: {
    fontSize: Typography.size.xs,
    color: Colors.textSecondary,
  },
  historyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing.xs,
  },
  historyDay: {
    alignItems: 'center',
    gap: Spacing.xxs,
  },
  historyWeekday: {
    fontSize: Typography.size.xs,
    color: Colors.textSecondary,
  },
  historyDot: {
    width: 28,
    height: 28,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    backgroundColor: Colors.surfaceSubtle,
  },
  historyDotFilled: {
    borderColor: Colors.secondary,
    backgroundColor: Colors.secondaryDim,
  },
  historyEmoji: {
    fontSize: Typography.size.sm,
  },
});
