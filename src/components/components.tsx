import React, { useRef } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';

// ─── Types ────────────────────────────────────────────────────────────────────

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface CustomButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

// ─── Theme ────────────────────────────────────────────────────────────────────

const theme = {
  colors: {
    primary: '#0A0A0A',
    primaryText: '#FFFFFF',
    secondary: '#F5F5F5',
    secondaryText: '#0A0A0A',
    ghost: 'transparent',
    ghostText: '#0A0A0A',
    ghostBorder: '#D1D1D1',
    danger: '#E63946',
    dangerText: '#FFFFFF',
    disabled: '#E0E0E0',
    disabledText: '#A0A0A0',
    pressOverlay: 'rgba(0,0,0,0.08)',
  },
  radius: { sm: 8, md: 12, lg: 16 },
  sizes: {
    sm: { paddingVertical: 8, paddingHorizontal: 16, fontSize: 13, height: 36 },
    md: { paddingVertical: 12, paddingHorizontal: 24, fontSize: 15, height: 48 },
    lg: { paddingVertical: 16, paddingHorizontal: 32, fontSize: 17, height: 58 },
  },
};

// ─── Variant config ───────────────────────────────────────────────────────────

const variantStyles: Record<
  ButtonVariant,
  { bg: string; text: string; border?: string }
> = {
  primary: { bg: theme.colors.primary, text: theme.colors.primaryText },
  secondary: { bg: theme.colors.secondary, text: theme.colors.secondaryText },
  ghost: {
    bg: theme.colors.ghost,
    text: theme.colors.ghostText,
    border: theme.colors.ghostBorder,
  },
  danger: { bg: theme.colors.danger, text: theme.colors.dangerText },
};

// ─── Component ────────────────────────────────────────────────────────────────

export const CustomButton: React.FC<CustomButtonProps> = ({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  style,
  textStyle,
}) => {
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 0.96,
        useNativeDriver: true,
        speed: 50,
        bounciness: 4,
      }),
      Animated.timing(opacity, {
        toValue: 0.85,
        duration: 80,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handlePressOut = () => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
        speed: 40,
        bounciness: 6,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 120,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const isDisabled = disabled || loading;
  const vStyle = variantStyles[variant];
  const sStyle = theme.sizes[size];

  const containerStyle: ViewStyle = {
    backgroundColor: isDisabled ? theme.colors.disabled : vStyle.bg,
    borderRadius: theme.radius[size],
    borderWidth: vStyle.border ? 1.5 : 0,
    borderColor: vStyle.border ?? 'transparent',
    paddingVertical: sStyle.paddingVertical,
    paddingHorizontal: sStyle.paddingHorizontal,
    height: sStyle.height,
    alignSelf: fullWidth ? 'stretch' : 'flex-start',
  };

  const labelColor = isDisabled ? theme.colors.disabledText : vStyle.text;

  return (
    <Pressable
      onPress={isDisabled ? undefined : onPress}
      onPressIn={isDisabled ? undefined : handlePressIn}
      onPressOut={isDisabled ? undefined : handlePressOut}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
    >
      <Animated.View
        style={[
          styles.base,
          containerStyle,
          { transform: [{ scale }], opacity },
          style,
        ]}
      >
        {loading ? (
          <ActivityIndicator
            size="small"
            color={isDisabled ? theme.colors.disabledText : vStyle.text}
          />
        ) : (
          <>
            {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}
            <Text
              style={[
                styles.label,
                { fontSize: sStyle.fontSize, color: labelColor },
                textStyle,
              ]}
              numberOfLines={1}
            >
              {label}
            </Text>
            {rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
          </>
        )}
      </Animated.View>
    </Pressable>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  label: {
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  iconLeft: {
    marginRight: 8,
  },
  iconRight: {
    marginLeft: 8,
  },
});

export default CustomButton;