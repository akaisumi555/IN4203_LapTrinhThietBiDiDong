import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import type { Cafe } from '../types';

interface CafeCardProps {
  cafe: Cafe;
  liked: boolean;
  onToggleLike: () => void;
  style?: StyleProp<ViewStyle>;
}

// Row layout: avatar | info (grows) | heart
export default function CafeCard({ cafe, liked, onToggleLike, style }: CafeCardProps) {
  return (
    <View style={[styles.card, style]}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{cafe.name[0]}</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{cafe.name}</Text>
        <Text style={styles.address} numberOfLines={1}>{cafe.address}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>★ {cafe.rating}</Text>
        </View>
      </View>

      <Pressable onPress={onToggleLike} hitSlop={12}>
        <Text style={[styles.heart, !liked && styles.heartOff]}>{liked ? '♥' : '♡'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginBottom: 12,
    borderRadius: 16,
    backgroundColor: '#fff',
  },
  name: { fontSize: 18, fontWeight: '600' },
  address: { marginTop: 2, color: '#6e6e73' },
  rating: { marginTop: 6, color: '#b45309' },
  heart: { fontSize: 28, color: '#ff375f' },
});
