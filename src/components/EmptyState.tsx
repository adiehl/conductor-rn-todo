import React from 'react';
import { Text, View } from 'react-native';

import { colors, radius, spacing } from '../theme';

type EmptyStateProps = {
  title?: string;
  message?: string;
};

export function EmptyState({
  title = 'No todos yet',
  message = 'Add your first task to get started.',
}: EmptyStateProps) {
  return (
    <View
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.card,
        borderRadius: radius.lg,
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.xl,
      }}
    >
      <Text
        style={{
          color: colors.text,
          fontSize: 20,
          fontWeight: '700',
          marginBottom: spacing.sm,
        }}
      >
        {title}
      </Text>
      <Text
        style={{
          color: colors.text,
          fontSize: 14,
          opacity: 0.6,
          textAlign: 'center',
        }}
      >
        {message}
      </Text>
    </View>
  );
}

export default EmptyState;
