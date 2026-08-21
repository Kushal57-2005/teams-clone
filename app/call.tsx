import { useState } from "react";
import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Image,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function CallScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/(tabs)" as any);
    }
  };

  const participants = [
    { id: "1", name: "Ethan Williams", avatar: "https://randomuser.me/api/portraits/men/22.jpg", color: "#2563EB" },
    { id: "2", name: "Emily Johnson", avatar: "https://randomuser.me/api/portraits/women/43.jpg", color: "#DC2626" },
    { id: "3", name: "Michael Anderson", avatar: "https://randomuser.me/api/portraits/men/5.jpg", color: "#8B5CF6" },
    { id: "4", name: "Olivia Martinez", avatar: "https://randomuser.me/api/portraits/women/11.jpg", color: "#0284C7" },
    { id: "5", name: "Daniel Thompson", avatar: "https://randomuser.me/api/portraits/men/11.jpg", color: "#F59E0B" },
    { id: "6", name: "You", avatar: "https://randomuser.me/api/portraits/men/86.jpg", color: "#10B981" },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View
        style={[styles.header, { paddingTop: Math.max(insets.top, 12) }]}
      >
        <Pressable style={styles.backBtn} onPress={handleBack}>
          <Ionicons name="chevron-down" size={26} color="#FFFFFF" />
        </Pressable>
        <View style={styles.titleContainer}>
          <Text style={styles.meetingTitle}>Daily Standup Meeting</Text>
          <Text style={styles.timer}>04:12</Text>
        </View>
        <Pressable style={styles.headerIcon}>
          <Ionicons name="person-add-outline" size={20} color="#FFFFFF" />
        </Pressable>
      </View>

      <View style={styles.gridContainer}>
        {participants.map((item) => (
          <View key={item.id} style={styles.videoCard}>
            <Image source={{ uri: item.avatar }} style={styles.avatar} />
            <View style={styles.nameBadge}>
              <Text style={styles.participantName}>{item.name}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.controlsBar}>
        <Pressable
          style={[styles.controlBtn, isMuted && styles.controlBtnActive]}
          onPress={() => setIsMuted(!isMuted)}
        >
          <Ionicons
            name={isMuted ? "mic-off" : "mic"}
            size={22}
            color="#FFFFFF"
          />
        </Pressable>

        <Pressable
          style={[styles.controlBtn, isVideoOff && styles.controlBtnActive]}
          onPress={() => setIsVideoOff(!isVideoOff)}
        >
          <Ionicons
            name={isVideoOff ? "videocam-off" : "videocam"}
            size={22}
            color="#FFFFFF"
          />
        </Pressable>

        <Pressable
          style={[styles.controlBtn, !isSpeakerOn && styles.controlBtnActive]}
          onPress={() => setIsSpeakerOn(!isSpeakerOn)}
        >
          <Ionicons
            name={isSpeakerOn ? "volume-high" : "volume-mute"}
            size={22}
            color="#FFFFFF"
          />
        </Pressable>

        <Pressable style={styles.controlBtn}>
          <Ionicons name="ellipsis-horizontal" size={22} color="#FFFFFF" />
        </Pressable>

        <Pressable style={styles.endCallBtn} onPress={handleBack}>
          <Ionicons name="call" size={24} color="#FFFFFF" />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111827",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 12,
    justifyContent: "space-between",
  },
  backBtn: {
    padding: 4,
  },
  titleContainer: {
    alignItems: "center",
  },
  meetingTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  timer: {
    color: "#10B981",
    fontSize: 12,
    marginTop: 2,
  },
  headerIcon: {
    padding: 4,
  },
  gridContainer: {
    flex: 1,
    flexDirection: "row",
    flexWrap: "wrap",
    padding: 8,
    gap: 8,
  },
  videoCard: {
    width: "48.5%",
    height: "31.5%",
    backgroundColor: "#1F2937",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
  },
  nameBadge: {
    position: "absolute",
    bottom: 10,
    left: 10,
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  participantName: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },
  controlsBar: {
    height: 84,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: 16,
    backgroundColor: "#1F2937",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  controlBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#374151",
    justifyContent: "center",
    alignItems: "center",
  },
  controlBtnActive: {
    backgroundColor: "#EF4444",
  },
  endCallBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#DC2626",
    justifyContent: "center",
    alignItems: "center",
    transform: [{ rotate: "135deg" }],
  },
});
