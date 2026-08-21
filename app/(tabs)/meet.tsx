import { useState } from "react";
import {
  FlatList,
  Image,
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Header from "@/components/Header";
import MeetingCard from "@/components/MeetingCard";
import { MEETINGS, MEMBERS, MeetingItem } from "@/constants/mockData";

export default function CalendarScreen() {
  const router = useRouter();
  const today = new Date();
  const [meetings, setMeetings] = useState<MeetingItem[]>(MEETINGS);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [meetingTitle, setMeetingTitle] = useState("All-Hands Team Meeting");
  const [selectedMembers, setSelectedMembers] = useState<string[]>(
    MEMBERS.map((m) => m.id)
  );

  const generate7Days = () => {
    const dayNames = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
    const result = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      result.push({
        day: dayNames[d.getDay()],
        date: d.getDate(),
        id: `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`,
      });
    }
    return result;
  };

  const days = generate7Days();
  const [selectedDate, setSelectedDate] = useState(days[0].date);

  const currentMonthYear = today.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const toggleMember = (id: string) => {
    if (selectedMembers.includes(id)) {
      setSelectedMembers(selectedMembers.filter((mId) => mId !== id));
    } else {
      setSelectedMembers([...selectedMembers, id]);
    }
  };

  const selectAllMembers = () => {
    setSelectedMembers(MEMBERS.map((m) => m.id));
  };

  const handleCreateMeeting = (startImmediately: boolean = false) => {
    const newMeeting: MeetingItem = {
      id: `m_${Date.now()}`,
      title: meetingTitle.trim() || "All-Hands Team Meeting",
      time: "Just Now",
      duration: "45m",
      organizer: "You",
      organizerAvatar: "https://randomuser.me/api/portraits/men/86.jpg",
      color: "#2B8CFF",
      isNow: true,
    };

    setMeetings([newMeeting, ...meetings]);
    setIsModalOpen(false);

    if (startImmediately) {
      router.push("/call" as any);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Meet" />

      <View style={styles.monthHeader}>
        <Text style={styles.monthText}>{currentMonthYear}</Text>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
          <Ionicons name="videocam-outline" size={18} color="#2B8CFF" />
          <Ionicons name="calendar-outline" size={18} color="#8E8896" />
        </View>
      </View>

      <View style={styles.weekBar}>
        {days.map((item) => {
          const isSelected = selectedDate === item.date;
          return (
            <Pressable
              key={item.id}
              style={[styles.dayItem, isSelected && styles.selectedDayItem]}
              onPress={() => setSelectedDate(item.date)}
            >
              <Text
                style={[styles.dayName, isSelected && styles.selectedDayText]}
              >
                {item.day}
              </Text>
              <Text
                style={[styles.dayDate, isSelected && styles.selectedDayText]}
              >
                {item.date}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <FlatList
        data={meetings}
        keyExtractor={(item) => item.id}
        renderItem={({ item }: { item: MeetingItem }) => (
          <MeetingCard
            meeting={item}
            onJoin={() => router.push("/call" as any)}
          />
        )}
        contentContainerStyle={styles.list}
      />

      <Pressable style={styles.fab} onPress={() => setIsModalOpen(true)}>
        <Ionicons name="videocam" size={20} color="#FFFFFF" />
        <Ionicons name="add" size={16} color="#FFFFFF" style={{ marginLeft: -2 }} />
      </Pressable>

      <Modal
        visible={isModalOpen}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsModalOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                <Ionicons name="videocam" size={22} color="#2B8CFF" />
                <Text style={styles.modalTitle}>Create Meeting</Text>
              </View>
              <Pressable onPress={() => setIsModalOpen(false)}>
                <Ionicons name="close" size={24} color="#6B7280" />
              </Pressable>
            </View>

            <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
              <Text style={styles.inputLabel}>Meeting Title</Text>
              <TextInput
                style={styles.textInput}
                value={meetingTitle}
                onChangeText={setMeetingTitle}
                placeholder="Enter meeting title..."
                placeholderTextColor="#9CA3AF"
              />

              <View style={styles.membersSectionHeader}>
                <Text style={styles.inputLabel}>
                  Add Members ({selectedMembers.length}/{MEMBERS.length})
                </Text>
                <Pressable onPress={selectAllMembers}>
                  <Text style={styles.selectAllText}>Select All 5</Text>
                </Pressable>
              </View>

              <View style={styles.membersList}>
                {MEMBERS.map((member) => {
                  const isChecked = selectedMembers.includes(member.id);
                  return (
                    <Pressable
                      key={member.id}
                      style={[
                        styles.memberCard,
                        isChecked && styles.memberCardSelected,
                      ]}
                      onPress={() => toggleMember(member.id)}
                    >
                      <Image
                        source={{ uri: member.avatar }}
                        style={styles.memberAvatar}
                      />
                      <Text style={styles.memberName}>{member.name}</Text>
                      <View
                        style={[
                          styles.checkbox,
                          isChecked && styles.checkboxSelected,
                        ]}
                      >
                        {isChecked && (
                          <Ionicons name="checkmark" size={14} color="#FFFFFF" />
                        )}
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            </ScrollView>

            <View style={styles.modalFooter}>
              <Pressable
                style={styles.cancelBtn}
                onPress={() => setIsModalOpen(false)}
              >
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </Pressable>
              <Pressable
                style={styles.createMeetingBtn}
                onPress={() => handleCreateMeeting(false)}
              >
                <Ionicons name="calendar-outline" size={18} color="#2B8CFF" />
                <Text style={styles.createMeetingBtnText}>Create Meeting</Text>
              </Pressable>
              <Pressable
                style={styles.startMeetingBtn}
                onPress={() => handleCreateMeeting(true)}
              >
                <Ionicons name="videocam" size={18} color="#FFFFFF" />
                <Text style={styles.startMeetingBtnText}>Start Now</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F5F8",
  },
  monthHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    backgroundColor: "#FFFFFF",
  },
  monthText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1F1A24",
  },
  weekBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#FFFFFF",
    paddingVertical: 10,
    paddingHorizontal: 4,
    borderBottomWidth: 1,
    borderBottomColor: "#EFECEF",
  },
  dayItem: {
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 12,
    backgroundColor: "#F0EBF1",
    minWidth: 42,
  },
  selectedDayItem: {
    backgroundColor: "#2B8CFF",
  },
  dayName: {
    fontSize: 10,
    fontWeight: "600",
    color: "#8E8896",
    marginBottom: 4,
  },
  dayDate: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1F1A24",
  },
  selectedDayText: {
    color: "#FFFFFF",
  },
  list: {
    paddingVertical: 12,
    paddingBottom: 80,
  },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 20,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#2B8CFF",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
    shadowColor: "#2B8CFF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "85%",
    paddingBottom: 24,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1E293B",
  },
  modalBody: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#64748B",
    marginBottom: 8,
  },
  textInput: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    color: "#0F172A",
    marginBottom: 20,
  },
  membersSectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  selectAllText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#2B8CFF",
  },
  membersList: {
    gap: 8,
    marginBottom: 20,
  },
  memberCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    padding: 10,
  },
  memberCardSelected: {
    borderColor: "#2B8CFF",
    backgroundColor: "#EFF6FF",
  },
  memberAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    marginRight: 12,
  },
  memberName: {
    flex: 1,
    fontSize: 14,
    fontWeight: "600",
    color: "#1E293B",
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "#CBD5E1",
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxSelected: {
    borderColor: "#2B8CFF",
    backgroundColor: "#2B8CFF",
  },
  modalFooter: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  cancelBtn: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
  },
  cancelBtnText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#64748B",
  },
  createMeetingBtn: {
    flex: 1,
    flexDirection: "row",
    gap: 6,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "#EFF6FF",
    borderWidth: 1,
    borderColor: "#BFDBFE",
    alignItems: "center",
    justifyContent: "center",
  },
  createMeetingBtnText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#2B8CFF",
  },
  startMeetingBtn: {
    flex: 1,
    flexDirection: "row",
    gap: 6,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "#2B8CFF",
    alignItems: "center",
    justifyContent: "center",
  },
  startMeetingBtnText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#FFFFFF",
  },
});
