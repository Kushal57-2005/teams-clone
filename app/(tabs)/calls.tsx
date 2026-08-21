import { useState } from "react";
import {
  FlatList,
  Image,
  Modal,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Header from "@/components/Header";
import { CALLS, CallItem, MEMBERS, UserItem } from "@/constants/mockData";

export default function CallsScreen() {
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);

  const getCallIcon = (type: CallItem["type"]) => {
    switch (type) {
      case "incoming":
        return <Ionicons name="arrow-down-outline" size={16} color="#10B981" />;
      case "outgoing":
        return <Ionicons name="arrow-up-outline" size={16} color="#2B8CFF" />;
      case "missed":
        return <Ionicons name="close-outline" size={16} color="#DC2626" />;
    }
  };

  const startPersonalCall = (user: { name: string; avatar: string }, isVideo: boolean) => {
    setModalVisible(false);
    router.push(
      `/personal-call?name=${encodeURIComponent(
        user.name
      )}&avatar=${encodeURIComponent(user.avatar)}&isVideo=${isVideo}` as any
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Calls" />

      <View style={styles.subHeader}>
        <Text style={styles.historyLabel}>History</Text>
        <Ionicons name="filter-outline" size={18} color="#8E8896" />
      </View>

      <FlatList
        data={CALLS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }: { item: CallItem }) => (
          <Pressable
            style={styles.card}
            onPress={() => startPersonalCall(item, item.isVideo)}
          >
            <View style={styles.avatar}>
              <Image source={{ uri: item.avatar }} style={styles.avatarImage} />
            </View>

            <View style={styles.content}>
              <Text
                style={[
                  styles.name,
                  item.type === "missed" && styles.missedName,
                ]}
              >
                {item.name}
              </Text>

              <View style={styles.metaRow}>
                {getCallIcon(item.type)}
                <Text style={styles.timeText}>{item.time}</Text>
              </View>
            </View>

            <View style={styles.actions}>
              <Pressable
                style={styles.actionBtn}
                onPress={() => startPersonalCall(item, false)}
              >
                <Ionicons name="call-outline" size={18} color="#2B8CFF" />
              </Pressable>
              <Pressable
                style={styles.actionBtn}
                onPress={() => startPersonalCall(item, true)}
              >
                <Ionicons name="videocam-outline" size={18} color="#2B8CFF" />
              </Pressable>
            </View>
          </Pressable>
        )}
      />

      <Pressable style={styles.fab} onPress={() => setModalVisible(true)}>
        <Ionicons name="keypad" size={24} color="#FFFFFF" />
      </Pressable>

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setModalVisible(false)}
        >
          <Pressable style={styles.modalSheet} onPress={() => {}}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Make a Call</Text>
              <Pressable
                style={styles.closeBtn}
                onPress={() => setModalVisible(false)}
              >
                <Ionicons name="close" size={22} color="#1F1A24" />
              </Pressable>
            </View>

            <FlatList
              data={MEMBERS}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.membersList}
              renderItem={({ item }: { item: UserItem }) => (
                <View style={styles.memberCard}>
                  <View style={styles.memberAvatarWrapper}>
                    <Image
                      source={{ uri: item.avatar }}
                      style={styles.memberAvatarImage}
                    />
                  </View>
                  <Text style={styles.memberName}>{item.name}</Text>
                  <View style={styles.memberCallActions}>
                    <Pressable
                      style={styles.voiceCallBtn}
                      onPress={() => startPersonalCall(item, false)}
                    >
                      <Ionicons name="call" size={16} color="#FFFFFF" />
                    </Pressable>
                    <Pressable
                      style={styles.videoCallBtn}
                      onPress={() => startPersonalCall(item, true)}
                    >
                      <Ionicons name="videocam" size={16} color="#FFFFFF" />
                    </Pressable>
                  </View>
                </View>
              )}
            />
          </Pressable>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F5F8",
  },
  subHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#EFECEF",
  },
  historyLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1F1A24",
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#EFECEF",
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    overflow: "hidden",
    marginRight: 14,
  },
  avatarImage: {
    width: 42,
    height: 42,
    borderRadius: 21,
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  content: {
    flex: 1,
  },
  name: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1F1A24",
    marginBottom: 4,
  },
  missedName: {
    color: "#DC2626",
    fontWeight: "700",
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  timeText: {
    fontSize: 13,
    color: "#8E8896",
  },
  actions: {
    flexDirection: "row",
    gap: 8,
  },
  actionBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#F0EBF1",
    justifyContent: "center",
    alignItems: "center",
  },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 20,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#2B8CFF",
    justifyContent: "center",
    alignItems: "center",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    justifyContent: "flex-end",
  },
  modalSheet: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 16,
    paddingBottom: 32,
    maxHeight: "75%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#EFECEF",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F1A24",
  },
  closeBtn: {
    padding: 4,
  },
  membersList: {
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  memberCard: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F0EBF1",
  },
  memberAvatarWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: "hidden",
    marginRight: 12,
  },
  memberAvatarImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  memberName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1F1A24",
    flex: 1,
  },
  memberCallActions: {
    flexDirection: "row",
    gap: 8,
  },
  voiceCallBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#10B981",
    justifyContent: "center",
    alignItems: "center",
  },
  videoCallBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#2B8CFF",
    justifyContent: "center",
    alignItems: "center",
  },
});
