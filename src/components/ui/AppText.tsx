import { Platform, Text, type TextProps, StyleSheet } from 'react-native';

import { Palette, Typography } from '@/constants/poseguide-theme';

const ios = Platform.OS === 'ios';
const displayFont = ios ? undefined : Typography.displayBold;
const titleFont = ios ? undefined : Typography.display;
const bodyFont = ios ? undefined : Typography.body;
const bodyMediumFont = ios ? undefined : Typography.bodyMedium;
const bodySemiFont = ios ? undefined : Typography.bodySemi;

type Variant = 'display' | 'title' | 'subtitle' | 'body' | 'caption' | 'label';

type Props = TextProps & {
  variant?: Variant;
  muted?: boolean;
};

const variantStyles: Record<Variant, object> = {
  display: {
    fontFamily: displayFont,
    fontSize: 34,
    lineHeight: 40,
    letterSpacing: ios ? -0.4 : -0.8,
    fontWeight: ios ? '700' : undefined,
    color: Palette.text,
  },
  title: {
    fontFamily: titleFont,
    fontSize: 26,
    lineHeight: 32,
    letterSpacing: -0.4,
    fontWeight: ios ? '600' : undefined,
    color: Palette.text,
  },
  subtitle: {
    fontFamily: bodyMediumFont,
    fontSize: 16,
    lineHeight: 24,
    fontWeight: ios ? '500' : undefined,
    color: Palette.textSecondary,
  },
  body: {
    fontFamily: bodyFont,
    fontSize: 17,
    lineHeight: 22,
    color: Palette.text,
  },
  caption: {
    fontFamily: bodyFont,
    fontSize: 13,
    lineHeight: 18,
    color: Palette.textTertiary,
  },
  label: {
    fontFamily: bodySemiFont,
    fontSize: 13,
    lineHeight: 16,
    letterSpacing: 0.6,
    textTransform: 'uppercase' as const,
    fontWeight: ios ? '600' : undefined,
    color: Palette.textSecondary,
  },
};

export function AppText({ variant = 'body', muted, style, ...props }: Props) {
  return (
    <Text
      {...props}
      style={[
        variantStyles[variant],
        muted && styles.muted,
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  muted: {
    color: Palette.textSecondary,
  },
});
