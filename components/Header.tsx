import { Ionicons } from "@expo/vector-icons";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Props = {
  title: string;
  onSearchPress?: () => void;
  onMorePress?: () => void;
};

export default function Header({ title, onSearchPress, onMorePress }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: Math.max(insets.top, 12) }]}>
      <View style={styles.leftSection}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Image
              source={{ uri: "https://randomuser.me/api/portraits/men/86.jpg" }}
              style={styles.avatarImage}
            />
          </View>
          <View style={styles.onlineBadge} />
        </View>
        <Text style={styles.title}>{title}</Text>
      </View>

      <View style={styles.rightSection}>
        <Pressable style={styles.iconButton} onPress={onSearchPress}>
          <Ionicons name="search-outline" size={20} color="#1F1A24" />
        </Pressable>
        <Pressable style={styles.iconButton} onPress={onMorePress}>
          <Ionicons name="ellipsis-vertical" size={20} color="#1F1A24" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#EFECEF",
  },
  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatarContainer: {
    position: "relative",
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    overflow: "hidden",
  },
  avatarImage: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
  onlineBadge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#10B981",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  title: {
    color: "#1F1A24",
    fontSize: 18,
    fontWeight: "700",
  },
  rightSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
});
