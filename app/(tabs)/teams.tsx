import { useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Header from "@/components/Header";
import { TeamItem } from "@/constants/mockData";
import { useChat } from "@/context/ChatContext";

export default function TeamsScreen() {
  const router = useRouter();
  const { teams, markChannelAsRead } = useChat();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    t1: true,
    t2: true,
  });

  const toggleExpand = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleChannelPress = (channelId: string, chatId: string) => {
    markChannelAsRead(channelId);
    router.push(`/chat/${chatId}` as any);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Teams" />

      <FlatList
        data={teams}
        keyExtractor={(item) => item.id}
        renderItem={({ item }: { item: TeamItem }) => {
          const isExpanded = expanded[item.id];
          return (
            <View style={styles.teamContainer}>
              <Pressable
                style={styles.teamHeader}
                onPress={() => toggleExpand(item.id)}
              >
                <Ionicons
                  name={isExpanded ? "chevron-down" : "chevron-forward"}
                  size={16}
                  color="#8E8896"
                  style={styles.arrowIcon}
                />
                <View style={[styles.teamBadge, { backgroundColor: item.color }]}>
                  <Text style={styles.teamBadgeText}>
                    {item.name.substring(0, 2).toUpperCase()}
                  </Text>
                </View>
                <View style={styles.teamTitleWrapper}>
                  <Text style={styles.teamName}>{item.name}</Text>
                  <View style={styles.membersAvatarsRow}>
                    {item.members.slice(0, 5).map((member, idx) => (
                      <Image
                        key={member.id}
                        source={{ uri: member.avatar }}
                        style={[
                          styles.memberAvatarCircle,
                          { marginLeft: idx > 0 ? -6 : 0 },
                        ]}
                      />
                    ))}
                    <Text style={styles.memberCountText}>
                      {item.members.length} members
                    </Text>
                  </View>
                </View>
                <Pressable style={styles.moreBtn}>
                  <Ionicons name="ellipsis-horizontal" size={16} color="#8E8896" />
                </Pressable>
              </Pressable>

              {isExpanded &&
                item.channels.map((channel) => (
                  <Pressable
                    key={channel.id}
                    style={styles.channelRow}
                    onPress={() =>
                      handleChannelPress(channel.id, channel.chatId)
                    }
                  >
                    <Text
                      style={[
                        styles.hashtag,
                        channel.unread && styles.unreadHashtag,
                      ]}
                    >
                      #
                    </Text>
                    <Text
                      style={[
                        styles.channelName,
                        channel.unread && styles.unreadChannelName,
                      ]}
                    >
                      {channel.name}
                    </Text>
                    {channel.unread && <View style={styles.unreadDot} />}
                  </Pressable>
                ))}
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F5F8",
  },
  teamContainer: {
    backgroundColor: "#FFFFFF",
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#EFECEF",
  },
  teamHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  arrowIcon: {
    marginRight: 8,
  },
  teamBadge: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  teamBadgeText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  teamTitleWrapper: {
    flex: 1,
  },
  teamName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1F1A24",
    marginBottom: 2,
  },
  membersAvatarsRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  memberAvatarCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: "#FFFFFF",
  },
  memberCountText: {
    fontSize: 11,
    color: "#8E8896",
    marginLeft: 6,
  },
  moreBtn: {
    padding: 4,
  },
  channelRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: 56,
    paddingRight: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: "#EFECEF",
  },
  hashtag: {
    fontSize: 15,
    color: "#8E8896",
    marginRight: 10,
    fontWeight: "600",
  },
  unreadHashtag: {
    color: "#2B8CFF",
    fontWeight: "700",
  },
  channelName: {
    fontSize: 14,
    color: "#5C5666",
    flex: 1,
  },
  unreadChannelName: {
    fontWeight: "700",
    color: "#1F1A24",
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#2B8CFF",
  },
});
