import { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { CHATS, GROUP_CHATS, MEMBERS, MessageItem } from "@/constants/mockData";
import { useChat } from "@/context/ChatContext";

const RANDOM_REPLIES = [
  "Got it! Thanks for letting me know.",
  "Sounds good, I'll take a look at it right away.",
  "Awesome, let's sync up on this during our next call.",
  "Thanks for the update! I will check and get back to you shortly.",
  "Great work! Let me review the details and confirm.",
  "Sure thing! I've noted this down.",
  "Perfect! Let's proceed with this plan.",
  "Makes sense. Let me share this with the rest of the team.",
  "Appreciate the quick response! Have a great rest of your day.",
  "That works for me! See you in the meeting.",
  "No problem at all! Let me know if you need anything else.",
  "I agree with this approach. Good catch!",
];

export default function ChatDetailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { markAsRead, messages: contextMessages, addMessage, chats } = useChat();

  const activeId = id || "1";
  const memberMatch = MEMBERS.find((m) => m.id === activeId);

  const chat =
    chats.find((c) => c.id === activeId) ||
    GROUP_CHATS[activeId] ||
    CHATS.find((c) => c.id === activeId) ||
    (memberMatch
      ? {
          id: memberMatch.id,
          name: memberMatch.name,
          avatar: memberMatch.avatar,
          message: "Start a conversation",
          time: "Just now",
          unread: 0,
          online: memberMatch.online ?? true,
        }
      : CHATS[0]);

  useEffect(() => {
    if (chat && chat.id) {
      markAsRead(chat.id);
    }
  }, [chat?.id]);

  const currentMessages = contextMessages[activeId] || [
    {
      id: "m1",
      senderId: chat.id,
      senderName: chat.name,
      senderAvatar: chat.avatar,
      text: chat.message,
      time: chat.time,
      isMe: false,
    },
  ];

  const [inputText, setInputText] = useState("");

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/(tabs)" as any);
    }
  };

  const handleVoiceCall = () => {
    if (chat.isGroup) {
      router.push("/call" as any);
    } else {
      router.push(
        `/personal-call?name=${encodeURIComponent(
          chat.name
        )}&avatar=${encodeURIComponent(chat.avatar)}&isVideo=false` as any
      );
    }
  };

  const handleVideoCall = () => {
    if (chat.isGroup) {
      router.push("/call" as any);
    } else {
      router.push(
        `/personal-call?name=${encodeURIComponent(
          chat.name
        )}&avatar=${encodeURIComponent(chat.avatar)}&isVideo=true` as any
      );
    }
  };

  const sendMessage = () => {
    if (!inputText.trim()) return;

    const textToSend = inputText.trim();
    const timeStr = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    const newMessage: MessageItem = {
      id: Date.now().toString(),
      senderId: "me",
      text: textToSend,
      time: timeStr,
      isMe: true,
    };

    addMessage(activeId, newMessage);
    setInputText("");

    setTimeout(() => {
      let responder: { id: string; name: string; avatar: string };

      if (chat.isGroup) {
        const groupMembers = chat.members || MEMBERS;
        responder =
          groupMembers[Math.floor(Math.random() * groupMembers.length)];
      } else {
        responder = {
          id: chat.id,
          name: chat.name,
          avatar: chat.avatar,
        };
      }

      const randomReply =
        RANDOM_REPLIES[Math.floor(Math.random() * RANDOM_REPLIES.length)];
      const replyMessage: MessageItem = {
        id: (Date.now() + 1).toString(),
        senderId: responder.id,
        senderName: responder.name,
        senderAvatar: responder.avatar,
        text: randomReply,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        isMe: false,
      };
      addMessage(activeId, replyMessage);
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View
        style={[styles.header, { paddingTop: Math.max(insets.top, 12) }]}
      >
        <Pressable style={styles.backBtn} onPress={handleBack}>
          <Ionicons name="arrow-back" size={24} color="#1F1A24" />
        </Pressable>

        <View style={styles.headerUser}>
          <View style={styles.headerAvatar}>
            <Image
              source={{ uri: chat.avatar }}
              style={styles.headerAvatarImage}
            />
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.headerName}>{chat.name}</Text>
            <Text style={styles.headerStatus}>
              {chat.isGroup
                ? `${(chat.members || MEMBERS).length} members`
                : chat.online
                ? "Online"
                : "Offline"}
            </Text>
          </View>
        </View>

        <View style={styles.headerActions}>
          <Pressable style={styles.actionBtn} onPress={handleVoiceCall}>
            <Ionicons name="call-outline" size={20} color="#1F1A24" />
          </Pressable>
          <Pressable style={styles.actionBtn} onPress={handleVideoCall}>
            <Ionicons name="videocam-outline" size={22} color="#1F1A24" />
          </Pressable>
        </View>
      </View>

      <KeyboardAvoidingView
        style={styles.chatArea}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <FlatList
          data={currentMessages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.messagesList}
          renderItem={({ item }) => {
            if (item.isMe) {
              return (
                <View style={styles.myRow}>
                  <View style={styles.myBubble}>
                    <Text style={styles.myMessageText}>{item.text}</Text>
                    <Text style={styles.myTimeText}>{item.time}</Text>
                  </View>
                  <View style={styles.avatar}>
                    <Image
                      source={{
                        uri: "https://randomuser.me/api/portraits/men/86.jpg",
                      }}
                      style={styles.avatarImage}
                    />
                  </View>
                </View>
              );
            }

            const senderAvatar = item.senderAvatar || chat.avatar;
            const senderName = item.senderName || chat.name;

            return (
              <View style={styles.theirRow}>
                <View style={styles.avatar}>
                  <Image
                    source={{ uri: senderAvatar }}
                    style={styles.avatarImage}
                  />
                </View>
                <View style={styles.theirContent}>
                  {chat.isGroup && (
                    <Text style={styles.senderNameLabel}>{senderName}</Text>
                  )}
                  <View style={styles.theirBubble}>
                    <Text style={styles.theirMessageText}>{item.text}</Text>
                    <Text style={styles.theirTimeText}>{item.time}</Text>
                  </View>
                  {item.images && item.images.length > 0 && (
                    <ScrollView
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      style={styles.galleryContainer}
                      contentContainerStyle={styles.galleryContent}
                    >
                      {item.images.map((imgUri, index) => (
                        <Image
                          key={index}
                          source={{ uri: imgUri }}
                          style={styles.galleryImage}
                        />
                      ))}
                    </ScrollView>
                  )}
                </View>
              </View>
            );
          }}
        />

        <View style={styles.inputDock}>
          <Pressable style={styles.dockIconBtn}>
            <Ionicons name="add-circle-outline" size={24} color="#6B7280" />
          </Pressable>

          <TextInput
            style={styles.inputField}
            placeholder="Type a message..."
            value={inputText}
            onChangeText={setInputText}
            placeholderTextColor="#9CA3AF"
            onSubmitEditing={sendMessage}
            returnKeyType="send"
            blurOnSubmit={false}
          />

          <Pressable style={styles.dockIconBtn}>
            <Ionicons name="happy-outline" size={22} color="#6B7280" />
          </Pressable>

          <Pressable
            style={[
              styles.sendBtn,
              inputText.trim().length > 0 && styles.sendBtnActive,
            ]}
            onPress={sendMessage}
          >
            <Ionicons name="send" size={16} color="#FFFFFF" />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F5F8",
  },
  header: {
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#EFECEF",
  },
  backBtn: {
    padding: 6,
    marginRight: 2,
  },
  headerUser: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  headerAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    overflow: "hidden",
    marginRight: 10,
  },
  headerAvatarImage: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  userInfo: {
    justifyContent: "center",
  },
  headerName: {
    color: "#1F1A24",
    fontSize: 15,
    fontWeight: "700",
  },
  headerStatus: {
    color: "#10B981",
    fontSize: 11,
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  actionBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  chatArea: {
    flex: 1,
  },
  messagesList: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 14,
  },
  myRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "flex-end",
    gap: 8,
  },
  theirRow: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    gap: 8,
  },
  theirContent: {
    maxWidth: "75%",
  },
  senderNameLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: "#2563EB",
    marginBottom: 2,
    marginLeft: 4,
  },
  myBubble: {
    maxWidth: "75%",
    backgroundColor: "#2563EB",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 18,
    borderBottomRightRadius: 4,
  },
  theirBubble: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 18,
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: "#EFECEF",
  },
  myMessageText: {
    fontSize: 14,
    lineHeight: 20,
    color: "#FFFFFF",
  },
  theirMessageText: {
    fontSize: 14,
    lineHeight: 20,
    color: "#1F1A24",
  },
  myTimeText: {
    fontSize: 10,
    color: "#DBEAFE",
    marginTop: 4,
    alignSelf: "flex-end",
  },
  theirTimeText: {
    fontSize: 10,
    color: "#9CA3AF",
    marginTop: 4,
    alignSelf: "flex-end",
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    overflow: "hidden",
  },
  avatarImage: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  galleryContainer: {
    marginTop: 8,
  },
  galleryContent: {
    gap: 8,
  },
  galleryImage: {
    width: 120,
    height: 160,
    borderRadius: 14,
    backgroundColor: "#E5E7EB",
  },
  inputDock: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: "#EFECEF",
  },
  dockIconBtn: {
    padding: 6,
  },
  inputField: {
    flex: 1,
    backgroundColor: "#F7F5F8",
    height: 38,
    borderRadius: 19,
    paddingHorizontal: 14,
    fontSize: 14,
    color: "#1F1A24",
    marginHorizontal: 4,
  },
  sendBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 4,
  },
  sendBtnActive: {
    backgroundColor: "#1D4ED8",
  },
});
