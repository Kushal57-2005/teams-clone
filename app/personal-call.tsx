import { useState } from "react";
import {
  Image,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function PersonalCallScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{
    name?: string;
    avatar?: string;
    isVideo?: string;
  }>();

  const contactName = params.name || "Daniel Thompson";
  const contactAvatar =
    params.avatar || "https://randomuser.me/api/portraits/men/11.jpg";
  const isVideoCall = params.isVideo === "true";

  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(!isVideoCall);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/(tabs)" as any);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.videoBackground}>
        {!isVideoOff ? (
          <Image
            source={{ uri: contactAvatar }}
            style={styles.fullScreenImage}
          />
        ) : (
          <View style={styles.audioOnlyContainer}>
            <Image source={{ uri: contactAvatar }} style={styles.bigAvatar} />
            <Text style={styles.audioName}>{contactName}</Text>
            <Text style={styles.audioStatus}>02:14</Text>
          </View>
        )}
      </View>

      <View
        style={[styles.header, { paddingTop: Math.max(insets.top, 12) }]}
      >
        <Pressable style={styles.backBtn} onPress={handleBack}>
          <Ionicons name="chevron-down" size={26} color="#FFFFFF" />
        </Pressable>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.contactNameText}>{contactName}</Text>
          <Text style={styles.callStatusText}>
            {isVideoOff ? "Voice Call" : "02:14"}
          </Text>
        </View>
        <Pressable style={styles.headerIcon}>
          <Ionicons name="person-add-outline" size={20} color="#FFFFFF" />
        </Pressable>
      </View>

      {!isVideoOff && (
        <View style={styles.pipSelfView}>
          <Image
            source={{
              uri: "https://randomuser.me/api/portraits/men/86.jpg",
            }}
            style={styles.pipImage}
          />
          <View style={styles.pipLabel}>
            <Text style={styles.pipText}>You</Text>
          </View>
        </View>
      )}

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
          <Ionicons name="camera-reverse" size={22} color="#FFFFFF" />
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
    backgroundColor: "#0F172A",
  },
  videoBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#1E293B",
  },
  fullScreenImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  audioOnlyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  bigAvatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 16,
    borderWidth: 3,
    borderColor: "#2563EB",
  },
  audioName: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 6,
  },
  audioStatus: {
    color: "#10B981",
    fontSize: 14,
    fontWeight: "600",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 12,
    justifyContent: "space-between",
    backgroundColor: "rgba(15, 23, 42, 0.4)",
  },
  backBtn: {
    padding: 4,
  },
  headerTitleContainer: {
    alignItems: "center",
  },
  contactNameText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
  },
  callStatusText: {
    color: "#10B981",
    fontSize: 12,
    marginTop: 2,
  },
  headerIcon: {
    padding: 4,
  },
  pipSelfView: {
    position: "absolute",
    top: 90,
    right: 16,
    width: 100,
    height: 140,
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "#FFFFFF",
    backgroundColor: "#334155",
  },
  pipImage: {
    width: "100%",
    height: "100%",
  },
  pipLabel: {
    position: "absolute",
    bottom: 6,
    left: 6,
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  pipText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "600",
  },
  controlsBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 90,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: 16,
    backgroundColor: "#1E293B",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  controlBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#334155",
    justifyContent: "center",
    alignItems: "center",
  },
  controlBtnActive: {
    backgroundColor: "#EF4444",
  },
  endCallBtn: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#DC2626",
    justifyContent: "center",
    alignItems: "center",
    transform: [{ rotate: "135deg" }],
  },
});
