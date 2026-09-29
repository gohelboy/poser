import Ionicons from '@expo/vector-icons/Ionicons';
import { Platform, Pressable, StyleSheet, TextInput, View } from 'react-native';

import { Layout } from '@/constants/layout';
import { Palette, Radii, Space } from '@/constants/poseguide-theme';

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  accessibilityLabel?: string;
};

export function BrowseSearchField({
  value,
  onChangeText,
  placeholder = 'Search poses…',
  accessibilityLabel = 'Search poses',
}: Props) {
  return (
    <View style={styles.bar} accessibilityRole="search">
      <Ionicons name="search" size={18} color={Palette.textTertiary} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Palette.textTertiary}
        style={styles.input}
        clearButtonMode="while-editing"
        returnKeyType="search"
        autoCorrect={false}
        autoCapitalize="none"
        autoComplete="off"
        keyboardAppearance={Platform.OS === 'ios' ? 'dark' : undefined}
        accessibilityLabel={accessibilityLabel}
      />
      {value.length > 0 ? (
        <Pressable
          accessibilityLabel="Clear search"
          hitSlop={8}
          onPress={() => onChangeText('')}>
          <Ionicons name="close-circle" size={18} color={Palette.textTertiary} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space.sm,
    minHeight: Layout.searchBarHeight,
    backgroundColor: Layout.fieldBg,
    borderRadius: Radii.pill,
    paddingHorizontal: Space.md,
    paddingVertical: Space.xs,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Layout.fieldBorder,
  },
  input: {
    flex: 1,
    color: Palette.text,
    fontSize: 17,
    lineHeight: 22,
    paddingVertical: Space.sm,
  },
});
