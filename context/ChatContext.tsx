import React, { createContext, useContext, useState } from "react";
import {
  CHATS,
  GROUP_CHATS,
  INITIAL_MESSAGES,
  TEAMS,
  ChatItem,
  MessageItem,
  TeamItem,
  UserItem,
} from "@/constants/mockData";

type ChatContextType = {
  chats: ChatItem[];
  teams: TeamItem[];
  messages: Record<string, MessageItem[]>;
  markAsRead: (chatId: string) => void;
  markChannelAsRead: (channelId: string) => void;
  sendMessage: (chatId: string, text: string) => void;
  addMessage: (chatId: string, message: MessageItem) => void;
  startOrGetChat: (user: UserItem) => ChatItem;
  totalUnreadChatsCount: number;
  totalUnreadMessagesCount: number;
  totalUnreadTeamsCount: number;
};

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [chats, setChats] = useState<ChatItem[]>(CHATS);
  const [teams, setTeams] = useState<TeamItem[]>(TEAMS);
  const [messages, setMessages] =
    useState<Record<string, MessageItem[]>>(INITIAL_MESSAGES);

  const startOrGetChat = (user: UserItem): ChatItem => {
    const existing = chats.find((c) => c.id === user.id);
    if (existing) {
      return existing;
    }

    const newChat: ChatItem = {
      id: user.id,
      name: user.name,
      avatar: user.avatar,
      message: "Start a conversation...",
      time: "Just now",
      unread: 0,
      online: user.online ?? true,
    };

    setChats((prevChats) => [newChat, ...prevChats]);
    return newChat;
  };

  const markAsRead = (chatId: string) => {
    setChats((prevChats) =>
      prevChats.map((c) => (c.id === chatId ? { ...c, unread: 0 } : c))
    );

    setTeams((prevTeams) =>
      prevTeams.map((team) => ({
        ...team,
        channels: team.channels.map((ch) =>
          ch.chatId === chatId ? { ...ch, unread: false } : ch
        ),
      }))
    );
  };

  const markChannelAsRead = (channelId: string) => {
    setTeams((prevTeams) =>
      prevTeams.map((team) => {
        const targetChannel = team.channels.find((ch) => ch.id === channelId);
        if (targetChannel && targetChannel.chatId) {
          markAsRead(targetChannel.chatId);
        }
        return {
          ...team,
          channels: team.channels.map((ch) =>
            ch.id === channelId ? { ...ch, unread: false } : ch
          ),
        };
      })
    );
  };

  const addMessage = (chatId: string, newMessage: MessageItem) => {
    setMessages((prev) => ({
      ...prev,
      [chatId]: [...(prev[chatId] || []), newMessage],
    }));

    setChats((prevChats) =>
      prevChats.map((c) => {
        if (c.id === chatId) {
          return {
            ...c,
            message: newMessage.text,
            time: newMessage.time,
          };
        }
        return c;
      })
    );
  };

  const sendMessage = (chatId: string, text: string) => {
    const time = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    const newMessage: MessageItem = {
      id: Date.now().toString(),
      senderId: "me",
      text,
      time,
      isMe: true,
    };
    addMessage(chatId, newMessage);
  };

  const totalUnreadChatsCount = chats.filter((c) => c.unread > 0).length;
  const totalUnreadMessagesCount = chats.reduce(
    (acc, c) => acc + (c.unread || 0),
    0
  );
  const totalUnreadTeamsCount = teams.reduce(
    (acc, team) =>
      acc + team.channels.filter((ch) => ch.unread === true).length,
    0
  );

  return (
    <ChatContext.Provider
      value={{
        chats,
        teams,
        messages,
        markAsRead,
        markChannelAsRead,
        sendMessage,
        addMessage,
        startOrGetChat,
        totalUnreadChatsCount,
        totalUnreadMessagesCount,
        totalUnreadTeamsCount,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error("useChat must be used within a ChatProvider");
  }
  return context;
};
