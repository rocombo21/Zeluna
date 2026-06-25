import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../hooks';
import { Button } from '../../components';
import { Colors, Spacing, Typography } from '../../constants';

export default function HomeScreen() {
  const { user, signOut } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Zeluna</Text>
        <Text style={styles.subtitle}>Bem-vindo ao seu espaço mental</Text>
        {user ? <Text style={styles.email}>{user.email}</Text> : null}
        <View style={styles.signOutWrapper}>
          <Button label="Sair" variant="ghost" onPress={signOut} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.xxl,
  },
  title: {
    fontSize: Typography.size.display,
    fontWeight: Typography.weight.bold,
    color: Colors.primary,
  },
  subtitle: {
    fontSize: Typography.size.md,
    color: Colors.textSecondary,
  },
  email: {
    fontSize: Typography.size.sm,
    color: Colors.textSecondary,
    marginTop: Spacing.lg,
  },
  signOutWrapper: {
    marginTop: Spacing.xxl,
    minWidth: 160,
  },
});
