import { useState } from "react";
import {
  FlatList,
  Image,
  Modal,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Header from "@/components/Header";
import ChatCard from "@/components/ChatCard";
import { ChatItem, MEMBERS, UserItem } from "@/constants/mockData";
import { useChat } from "@/context/ChatContext";

export default function ChatScreen() {
  const router = useRouter();
  const { chats, markAsRead, totalUnreadChatsCount, startOrGetChat } = useChat();
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [showMembersModal, setShowMembersModal] = useState(false);
  const [memberSearchQuery, setMemberSearchQuery] = useState("");

  const filteredChats = chats.filter((chat) => {
    const matchesFilter = filter === "all" || chat.unread > 0;
    const matchesSearch =
      chat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      chat.message.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const filteredMembers = MEMBERS.filter(
    (member) =>
      member.name.toLowerCase().includes(memberSearchQuery.toLowerCase()) ||
      (member.role &&
        member.role.toLowerCase().includes(memberSearchQuery.toLowerCase()))
  );

  const handleChatPress = (chat: ChatItem) => {
    markAsRead(chat.id);
    router.push(`/chat/${chat.id}` as any);
  };

  const handleMemberSelect = (member: UserItem) => {
    const targetChat = startOrGetChat(member);
    setShowMembersModal(false);
    setMemberSearchQuery("");
    markAsRead(targetChat.id);
    router.push(`/chat/${targetChat.id}` as any);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header
        title="Chat"
        onSearchPress={() => setShowSearch(!showSearch)}
      />

      {showSearch && (
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={18} color="#8E8896" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search messages or people..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#9CA3AF"
          />
          {searchQuery.length > 0 && (
            <Pressable onPress={() => setSearchQuery("")}>
              <Ionicons name="close-circle" size={18} color="#9CA3AF" />
            </Pressable>
          )}
        </View>
      )}

      <View style={styles.filterRow}>
        <Pressable
          style={[styles.pill, filter === "all" && styles.activePill]}
          onPress={() => setFilter("all")}
        >
          <Text style={[styles.pillText, filter === "all" && styles.activePillText]}>
            All
          </Text>
        </Pressable>
        <Pressable
          style={[styles.pill, filter === "unread" && styles.activePill]}
          onPress={() => setFilter("unread")}
        >
          <Text
            style={[
              styles.pillText,
              filter === "unread" && styles.activePillText,
            ]}
          >
            Unread
          </Text>
          {totalUnreadChatsCount > 0 && (
            <View
              style={[
                styles.filterBadge,
                filter === "unread" && styles.activeFilterBadge,
              ]}
            >
              <Text
                style={[
                  styles.filterBadgeText,
                  filter === "unread" && styles.activeFilterBadgeText,
                ]}
              >
                {totalUnreadChatsCount}
              </Text>
            </View>
          )}
        </Pressable>
      </View>

      {filteredChats.length === 0 ? (
        <View style={styles.emptyStateContainer}>
          <Ionicons
            name={filter === "unread" ? "checkmark-circle-outline" : "chatbubbles-outline"}
            size={56}
            color="#2B8CFF"
            style={styles.emptyStateIcon}
          />
          <Text style={styles.emptyStateTitle}>
            {filter === "unread" ? "You're all caught up!" : "No messages found"}
          </Text>
          <Text style={styles.emptyStateSubtitle}>
            {filter === "unread"
              ? "There are no unread messages right now."
              : "Try adjusting your search criteria."}
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredChats}
          keyExtractor={(item) => item.id}
          renderItem={({ item }: { item: ChatItem }) => (
            <ChatCard
              chat={item}
              onPress={() => handleChatPress(item)}
            />
          )}
          contentContainerStyle={styles.list}
        />
      )}

      <Pressable
        style={styles.fab}
        onPress={() => setShowMembersModal(true)}
      >
        <Ionicons name="create-outline" size={24} color="#FFFFFF" />
      </Pressable>

      {/* Members List Modal */}
      <Modal
        visible={showMembersModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowMembersModal(false)}
      >
        <View style={styles.modalOverlay}>
          <Pressable
            style={styles.modalBackdrop}
            onPress={() => setShowMembersModal(false)}
          />
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View>
                <Text style={styles.modalTitle}>New Chat</Text>
                <Text style={styles.modalSubtitle}>
                  Select a team member to start a conversation
                </Text>
              </View>
              <TouchableOpacity
                style={styles.closeBtn}
                onPress={() => setShowMembersModal(false)}
              >
                <Ionicons name="close" size={22} color="#5C5666" />
              </TouchableOpacity>
            </View>

            <View style={styles.modalSearchContainer}>
              <Ionicons
                name="search"
                size={18}
                color="#8E8896"
                style={styles.searchIcon}
              />
              <TextInput
                style={styles.searchInput}
                placeholder="Search member by name or role..."
                value={memberSearchQuery}
                onChangeText={setMemberSearchQuery}
                placeholderTextColor="#9CA3AF"
              />
              {memberSearchQuery.length > 0 && (
                <Pressable onPress={() => setMemberSearchQuery("")}>
                  <Ionicons name="close-circle" size={18} color="#9CA3AF" />
                </Pressable>
              )}
            </View>

            <FlatList
              data={filteredMembers}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.membersList}
              renderItem={({ item }: { item: UserItem }) => (
                <View style={styles.memberCard}>
                  <View style={styles.avatarWrapper}>
                    <Image
                      source={{ uri: item.avatar }}
                      style={styles.memberAvatar}
                    />
                    <View
                      style={[
                        styles.statusDot,
                        { backgroundColor: item.online ? "#22C55E" : "#9CA3AF" },
                      ]}
                    />
                  </View>
                  <View style={styles.memberInfo}>
                    <Text style={styles.memberName}>{item.name}</Text>
                    {item.role && (
                      <Text style={styles.memberRole}>{item.role}</Text>
                    )}
                    {item.status && (
                      <Text
                        style={[
                          styles.memberStatusText,
                          item.online && styles.onlineStatusText,
                        ]}
                      >
                        {item.status}
                      </Text>
                    )}
                  </View>
                  <TouchableOpacity
                    style={styles.chatButton}
                    onPress={() => handleMemberSelect(item)}
                  >
                    <Ionicons
                      name="chatbubble-ellipses-outline"
                      size={16}
                      color="#FFFFFF"
                    />
                    <Text style={styles.chatButtonText}>Chat</Text>
                  </TouchableOpacity>
                </View>
              )}
              ListEmptyComponent={
                <View style={styles.emptyMembersContainer}>
                  <Text style={styles.emptyMembersText}>No members found</Text>
                </View>
              }
            />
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
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 16,
    marginTop: 10,
    paddingHorizontal: 12,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#EFECEF",
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#1F1A24",
  },
  filterRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 8,
    zIndex: 10,
    elevation: 10,
  },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: "#F0EBF1",
    gap: 6,
  },
  activePill: {
    backgroundColor: "#2B8CFF",
  },
  pillText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#5C5666",
  },
  activePillText: {
    color: "#FFFFFF",
  },
  filterBadge: {
    backgroundColor: "#2B8CFF",
    borderRadius: 9,
    paddingHorizontal: 6,
    paddingVertical: 1,
    minWidth: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  activeFilterBadge: {
    backgroundColor: "#FFFFFF",
  },
  filterBadgeText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
  },
  activeFilterBadgeText: {
    color: "#2B8CFF",
  },
  list: {
    paddingBottom: 80,
  },
  emptyStateContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
    paddingBottom: 40,
  },
  emptyStateIcon: {
    marginBottom: 16,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F1A24",
    marginBottom: 6,
    textAlign: "center",
  },
  emptyStateSubtitle: {
    fontSize: 14,
    color: "#8E8896",
    textAlign: "center",
    lineHeight: 20,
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
    shadowColor: "#2B8CFF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.45)",
    justifyContent: "flex-end",
  },
  modalBackdrop: {
    flex: 1,
  },
  modalContent: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "82%",
    minHeight: "55%",
    paddingTop: 20,
    paddingHorizontal: 16,
    paddingBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 12,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
    paddingHorizontal: 4,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1F1A24",
  },
  modalSubtitle: {
    fontSize: 13,
    color: "#8E8896",
    marginTop: 2,
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#F0EBF1",
    alignItems: "center",
    justifyContent: "center",
  },
  modalSearchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F7F5F8",
    paddingHorizontal: 12,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#EFECEF",
    marginBottom: 14,
  },
  membersList: {
    paddingBottom: 20,
  },
  memberCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#F0EBF1",
  },
  avatarWrapper: {
    position: "relative",
    marginRight: 12,
  },
  memberAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#EFECEF",
  },
  statusDot: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  memberInfo: {
    flex: 1,
    marginRight: 8,
  },
  memberName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1F1A24",
  },
  memberRole: {
    fontSize: 12,
    color: "#5C5666",
    marginTop: 1,
  },
  memberStatusText: {
    fontSize: 11,
    color: "#8E8896",
    marginTop: 2,
  },
  onlineStatusText: {
    color: "#16A34A",
    fontWeight: "500",
  },
  chatButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2B8CFF",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  chatButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },
  emptyMembersContainer: {
    paddingVertical: 32,
    alignItems: "center",
  },
  emptyMembersText: {
    fontSize: 14,
    color: "#8E8896",
  },
});
