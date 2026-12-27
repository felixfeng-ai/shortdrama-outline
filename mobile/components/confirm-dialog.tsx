import { Feather } from '@expo/vector-icons';
import { ActivityIndicator, Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { Kicker, Panel } from '@/components/ui';
import { colors, radii, spacing, type } from '@/constants/tokens';

// React Native Web 的 Alert.alert 不会展示确认弹窗；统一用应用内 Modal，保证 Expo Web 与原生端确认行为一致。
export function ConfirmDialog({
  visible,
  kicker = 'CONFIRM',
  title,
  message,
  cancelLabel = '取消',
  confirmLabel = '确认',
  busy = false,
  destructive = false,
  onCancel,
  onConfirm,
}: {
  visible: boolean;
  kicker?: string;
  title: string;
  message: string;
  cancelLabel?: string;
  confirmLabel?: string;
  busy?: boolean;
  destructive?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <Modal animationType="fade" transparent visible={visible} onRequestClose={onCancel}>
      <View style={styles.scrim}>
        <Pressable
          accessibilityLabel="关闭确认弹窗"
          disabled={busy}
          onPress={onCancel}
          style={StyleSheet.absoluteFill}
        />
        <Panel elevated style={styles.card}>
          <View style={[styles.iconWrap, destructive && styles.iconWrapDanger]}>
            <Feather
              name={destructive ? 'alert-triangle' : 'help-circle'}
              size={20}
              color={destructive ? colors.danger : colors.textSecondary}
            />
          </View>
          <Kicker>{kicker}</Kicker>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          <View style={styles.actions}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={cancelLabel}
              disabled={busy}
              onPress={onCancel}
              style={({ pressed }) => [
                styles.button,
                styles.cancelButton,
                busy && styles.disabled,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.cancelText}>{cancelLabel}</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={confirmLabel}
              disabled={busy}
              onPress={onConfirm}
              style={({ pressed }) => [
                styles.button,
                destructive ? styles.dangerButton : styles.confirmButton,
                busy && styles.disabled,
                pressed && styles.pressed,
              ]}
            >
              {busy ? (
                <ActivityIndicator size="small" color={colors.actionInk} />
              ) : (
                <Text style={styles.confirmText}>{confirmLabel}</Text>
              )}
            </Pressable>
          </View>
        </Panel>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  scrim: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
    backgroundColor: colors.scrim,
  },
  card: {
    width: '100%',
    maxWidth: 440,
    padding: spacing.lg,
    gap: spacing.xs,
  },
  iconWrap: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xxs,
    borderRadius: radii.md,
    backgroundColor: colors.elevated,
  },
  iconWrapDanger: {
    backgroundColor: 'rgba(184,78,68,0.1)',
  },
  title: {
    marginTop: 2,
    color: colors.text,
    fontSize: 20,
    fontWeight: '600',
  },
  message: {
    marginTop: spacing.xxs,
    color: colors.textSecondary,
    fontSize: type.body,
    lineHeight: 23,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  button: {
    flex: 1,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.md,
  },
  cancelButton: {
    borderWidth: 1,
    borderColor: colors.lineStrong,
    backgroundColor: colors.surface,
  },
  confirmButton: {
    backgroundColor: colors.action,
  },
  dangerButton: {
    backgroundColor: colors.danger,
  },
  cancelText: {
    color: colors.text,
    fontSize: type.body,
    fontWeight: '600',
  },
  confirmText: {
    color: colors.actionInk,
    fontSize: type.body,
    fontWeight: '600',
  },
  disabled: {
    opacity: 0.55,
  },
  pressed: {
    opacity: 0.78,
  },
});
