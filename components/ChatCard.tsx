import { ChatItem } from "@/constants/mockData";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  chat: ChatItem;
  onPress?: () => void;
};

export default function ChatCard({ chat, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.avatarWrapper}>
        <View style={styles.avatar}>
          <Image source={{ uri: chat.avatar }} style={styles.avatarImage} />
        </View>
        {chat.online && <View style={styles.onlineStatus} />}
      </View>

      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text
            style={[styles.name, chat.unread > 0 && styles.unreadText]}
            numberOfLines={1}
          >
            {chat.name}
          </Text>
          <Text style={[styles.time, chat.unread > 0 && styles.unreadTime]}>
            {chat.time}
          </Text>
        </View>

        <View style={styles.messageRow}>
          <Text
            style={[styles.message, chat.unread > 0 && styles.unreadMessage]}
            numberOfLines={1}
          >
            {chat.message}
          </Text>
          {chat.unread > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{chat.unread}</Text>
            </View>
          )}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#EFECEF",
  },
  pressed: {
    backgroundColor: "#F7F5F8",
  },
  avatarWrapper: {
    position: "relative",
    marginRight: 14,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    overflow: "hidden",
  },
  avatarImage: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  onlineStatus: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#10B981",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  content: {
    flex: 1,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  name: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1F1A24",
    flex: 1,
    marginRight: 8,
  },
  unreadText: {
    fontWeight: "700",
    color: "#1F1A24",
  },
  time: {
    fontSize: 12,
    color: "#8E8896",
  },
  unreadTime: {
    color: "#2B8CFF",
    fontWeight: "600",
  },
  messageRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  message: {
    fontSize: 13,
    color: "#8E8896",
    flex: 1,
    marginRight: 8,
  },
  unreadMessage: {
    color: "#1F1A24",
    fontWeight: "600",
  },
  badge: {
    backgroundColor: "#2B8CFF",
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 6,
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
  },
});
