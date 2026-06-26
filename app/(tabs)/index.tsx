import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth, useMicrotask, useProfile } from '../../hooks';
import { Card, DailyCheckin } from '../../components';
import { Colors, Radius, Spacing, Typography, getTodayMicrotask } from '../../constants';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Bom dia';
  if (hour < 18) return 'Boa tarde';
  return 'Boa noite';
}

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { profile } = useProfile();
  const { done: taskDone, toggle: toggleTask } = useMicrotask();

  const displayName = profile?.preferredName?.trim() || user?.email?.split('@')[0] || 'visitante';
  const microtask = getTodayMicrotask();

  const handleCallCVV = () => {
    Linking.openURL('tel:188');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.greeting}>
            {getGreeting()}, {displayName}
          </Text>
          <Text style={styles.subtitle}>Como você está se sentindo agora?</Text>
        </View>

        <DailyCheckin />

        <Card style={styles.taskCard}>
          <View style={styles.taskHeader}>
            <Ionicons name="sparkles-outline" size={18} color={Colors.secondary} />
            <Text style={styles.cardTitle}>Microtarefa do dia</Text>
          </View>
          <Text style={styles.taskText}>{microtask}</Text>
          <Pressable
            onPress={toggleTask}
            style={[styles.taskButton, taskDone && styles.taskButtonDone]}
            accessibilityRole="button"
          >
            <Ionicons
              name={taskDone ? 'checkmark-circle' : 'ellipse-outline'}
              size={18}
              color={taskDone ? Colors.secondary : Colors.textSecondary}
            />
            <Text style={[styles.taskButtonText, taskDone && styles.taskButtonTextDone]}>
              {taskDone ? 'Concluída' : 'Marcar como feita'}
            </Text>
          </Pressable>
        </Card>

        <View style={styles.quickAccessRow}>
          <Card onPress={() => router.push('/anchor-kit')} style={styles.quickAccessCard}>
            <Ionicons name="leaf-outline" size={24} color={Colors.secondary} />
            <Text style={styles.quickAccessLabel}>Kit de Ancoragem</Text>
          </Card>
          <Card onPress={() => router.push('/library')} style={styles.quickAccessCard}>
            <Ionicons name="book-outline" size={24} color={Colors.primary} />
            <Text style={styles.quickAccessLabel}>Biblioteca</Text>
          </Card>
        </View>
      </ScrollView>

      <Pressable onPress={handleCallCVV} style={styles.cvvFooter} accessibilityRole="button">
        <Ionicons name="call-outline" size={14} color={Colors.textSecondary} />
        <Text style={styles.cvvFooterText}>Precisa de ajuda agora? CVV 188</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingHorizontal: Spacing.xxl,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xxl,
    gap: Spacing.lg,
  },
  header: {
    gap: Spacing.xs,
    marginBottom: Spacing.sm,
  },
  greeting: {
    fontSize: Typography.size.xxl,
    fontWeight: Typography.weight.bold,
    color: Colors.textPrimary,
  },
  subtitle: {
    fontSize: Typography.size.md,
    color: Colors.textSecondary,
  },
  cardTitle: {
    fontSize: Typography.size.md,
    fontWeight: Typography.weight.semibold,
    color: Colors.textPrimary,
  },
  taskCard: {
    gap: Spacing.sm,
  },
  taskHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  taskText: {
    fontSize: Typography.size.md,
    color: Colors.textPrimary,
    lineHeight: Typography.size.md * Typography.lineHeight.normal,
  },
  taskButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    alignSelf: 'flex-start',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    minHeight: 44,
  },
  taskButtonDone: {
    borderColor: Colors.secondary,
    backgroundColor: Colors.secondaryDim,
  },
  taskButtonText: {
    fontSize: Typography.size.sm,
    color: Colors.textSecondary,
    fontWeight: Typography.weight.medium,
  },
  taskButtonTextDone: {
    color: Colors.secondaryLight,
  },
  quickAccessRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  quickAccessCard: {
    flex: 1,
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.xl,
  },
  quickAccessLabel: {
    fontSize: Typography.size.sm,
    fontWeight: Typography.weight.medium,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  cvvFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
    paddingVertical: Spacing.md,
    minHeight: 44,
  },
  cvvFooterText: {
    fontSize: Typography.size.xs,
    color: Colors.textSecondary,
  },
});
