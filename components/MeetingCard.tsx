import { MeetingItem } from "@/constants/mockData";
import { Ionicons } from "@expo/vector-icons";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  meeting: MeetingItem;
  onJoin: () => void;
};

export default function MeetingCard({ meeting, onJoin }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.body}>
        <View style={styles.topRow}>
          <Text style={styles.title} numberOfLines={1}>
            {meeting.title}
          </Text>
          {meeting.isNow && (
            <View style={styles.nowBadge}>
              <Text style={styles.nowText}>NOW</Text>
            </View>
          )}
        </View>

        <View style={styles.infoRow}>
          <Ionicons name="time-outline" size={14} color="#8E8896" />
          <Text style={styles.timeText}>{meeting.time}</Text>
          <Text style={styles.dot}>•</Text>
          <Text style={styles.durationText}>{meeting.duration}</Text>
        </View>

        <View style={styles.footerRow}>
          <View style={styles.organizerRow}>
            <View style={styles.avatar}>
              <Image
                source={{ uri: meeting.organizerAvatar }}
                style={styles.avatarImage}
              />
            </View>
            <Text style={styles.organizerText}>{meeting.organizer}</Text>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.joinButton,
              pressed && styles.joinButtonPressed,
            ]}
            onPress={onJoin}
          >
            <Ionicons name="videocam" size={14} color="#FFFFFF" />
            <Text style={styles.joinText}>Join</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#EFECEF",
  },
  body: {
    flex: 1,
    padding: 14,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  title: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1F1A24",
    flex: 1,
    marginRight: 8,
  },
  nowBadge: {
    backgroundColor: "#EFF6FF",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  nowText: {
    color: "#2B8CFF",
    fontSize: 10,
    fontWeight: "700",
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 12,
  },
  timeText: {
    fontSize: 13,
    color: "#8E8896",
  },
  dot: {
    color: "#CBD5E1",
    fontSize: 12,
  },
  durationText: {
    fontSize: 13,
    color: "#8E8896",
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  organizerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    overflow: "hidden",
  },
  avatarImage: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  organizerText: {
    fontSize: 13,
    color: "#374151",
  },
  joinButton: {
    backgroundColor: "#2B8CFF",
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 14,
  },
  joinButtonPressed: {
    backgroundColor: "#1D4ED8",
  },
  joinText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
});
