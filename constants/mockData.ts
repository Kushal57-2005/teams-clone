export type UserItem = {
  id: string;
  name: string;
  avatar: string;
  role?: string;
  status?: string;
  online?: boolean;
};

export type ChatItem = {
  id: string;
  name: string;
  avatar: string;
  message: string;
  time: string;
  unread: number;
  online: boolean;
  isGroup?: boolean;
  members?: UserItem[];
};

export type MessageItem = {
  id: string;
  senderId: string;
  senderName?: string;
  senderAvatar?: string;
  text: string;
  time: string;
  isMe: boolean;
  images?: string[];
};

export type ChannelItem = {
  id: string;
  name: string;
  unread?: boolean;
  chatId: string;
};

export type TeamItem = {
  id: string;
  name: string;
  color: string;
  members: UserItem[];
  channels: ChannelItem[];
};

export type MeetingItem = {
  id: string;
  title: string;
  time: string;
  duration: string;
  organizer: string;
  organizerAvatar: string;
  color: string;
  isNow?: boolean;
};

export type CallItem = {
  id: string;
  name: string;
  avatar: string;
  color: string;
  type: "incoming" | "outgoing" | "missed";
  isVideo: boolean;
  time: string;
};

export type ActivityItem = {
  id: string;
  user: string;
  color: string;
  type: "mention" | "reply" | "reaction" | "call";
  target: string;
  time: string;
};

export const MEMBERS: UserItem[] = [
  {
    id: "1",
    name: "Ethan Williams",
    avatar: "https://randomuser.me/api/portraits/men/22.jpg",
    role: "Senior Software Engineer",
    status: "Available",
    online: true,
  },
  {
    id: "2",
    name: "Emily Johnson",
    avatar: "https://randomuser.me/api/portraits/women/43.jpg",
    role: "Lead Product Designer",
    status: "In a meeting",
    online: true,
  },
  {
    id: "3",
    name: "Michael Anderson",
    avatar: "https://randomuser.me/api/portraits/men/5.jpg",
    role: "Backend Developer",
    status: "Away",
    online: false,
  },
  {
    id: "4",
    name: "Olivia Martinez",
    avatar: "https://randomuser.me/api/portraits/women/11.jpg",
    role: "UX Researcher",
    status: "Offline",
    online: false,
  },
  {
    id: "5",
    name: "Daniel Thompson",
    avatar: "https://randomuser.me/api/portraits/men/11.jpg",
    role: "DevOps Lead",
    status: "Available",
    online: true,
  },
  {
    id: "6",
    name: "Sophia Chen",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    role: "Product Manager",
    status: "Available",
    online: true,
  },
  {
    id: "7",
    name: "Alex Morgan",
    avatar: "https://randomuser.me/api/portraits/men/46.jpg",
    role: "QA Engineer",
    status: "Busy",
    online: true,
  },
];

export const CHATS: ChatItem[] = [
  {
    id: "1",
    name: "Ethan Williams",
    avatar: "https://randomuser.me/api/portraits/men/22.jpg",
    message: "Hey, are we still meeting at 3 PM?",
    time: "10:32 AM",
    unread: 1,
    online: true,
  },
  {
    id: "2",
    name: "Emily Johnson",
    avatar: "https://randomuser.me/api/portraits/women/43.jpg",
    message: "I updated the design specs on Figma.",
    time: "9:45 AM",
    unread: 0,
    online: true,
  },
  {
    id: "3",
    name: "Michael Anderson",
    avatar: "https://randomuser.me/api/portraits/men/5.jpg",
    message: "I updated the API for the project.",
    time: "Yesterday",
    unread: 1,
    online: false,
  },
  {
    id: "4",
    name: "Olivia Martinez",
    avatar: "https://randomuser.me/api/portraits/women/11.jpg",
    message: "Thanks for sharing the presentation deck!",
    time: "Yesterday",
    unread: 0,
    online: false,
  },
  {
    id: "5",
    name: "Daniel Thompson",
    avatar: "https://randomuser.me/api/portraits/men/11.jpg",
    message: "Can you review the PRD when you get a chance?",
    time: "Monday",
    unread: 0,
    online: true,
  },
];

export const GROUP_CHATS: Record<string, ChatItem> = {
  c1: {
    id: "c1",
    name: "# General (Core Eng)",
    avatar:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=200&q=80",
    message: "Daniel: Team deployment pipeline is ready.",
    time: "11:00 AM",
    unread: 3,
    online: true,
    isGroup: true,
    members: MEMBERS,
  },
  c2: {
    id: "c2",
    name: "# Architecture (Core Eng)",
    avatar:
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=200&q=80",
    message: "Michael: Proposed database migration plan.",
    time: "10:15 AM",
    unread: 1,
    online: true,
    isGroup: true,
    members: MEMBERS,
  },
  c5: {
    id: "c5",
    name: "# General (Product Design)",
    avatar:
      "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=200&q=80",
    message: "Emily: New UI kit components finalized.",
    time: "Yesterday",
    unread: 0,
    online: true,
    isGroup: true,
    members: [MEMBERS[1], MEMBERS[3], MEMBERS[0]],
  },
};

export const INITIAL_MESSAGES: Record<string, MessageItem[]> = {
  "1": [
    {
      id: "m1",
      senderId: "1",
      senderName: "Ethan Williams",
      senderAvatar: "https://randomuser.me/api/portraits/men/22.jpg",
      text: "Hi! How is the project update coming along?",
      time: "10:28 AM",
      isMe: false,
    },
    {
      id: "m2",
      senderId: "me",
      text: "Almost ready! Finalizing the API integration now.",
      time: "10:30 AM",
      isMe: true,
    },
    {
      id: "m3",
      senderId: "1",
      senderName: "Ethan Williams",
      senderAvatar: "https://randomuser.me/api/portraits/men/22.jpg",
      text: "Hey, are we still meeting at 3 PM for project review?",
      time: "10:32 AM",
      isMe: false,
    },
  ],
  "2": [
    {
      id: "m2_1",
      senderId: "2",
      senderName: "Emily Johnson",
      senderAvatar: "https://randomuser.me/api/portraits/women/43.jpg",
      text: "I updated the design specs on Figma.",
      time: "9:45 AM",
      isMe: false,
    },
  ],
  "3": [
    {
      id: "m3_1",
      senderId: "3",
      senderName: "Michael Anderson",
      senderAvatar: "https://randomuser.me/api/portraits/men/5.jpg",
      text: "I updated the API for the project.",
      time: "Yesterday",
      isMe: false,
    },
  ],
  "4": [
    {
      id: "m4_1",
      senderId: "4",
      senderName: "Olivia Martinez",
      senderAvatar: "https://randomuser.me/api/portraits/women/11.jpg",
      text: "Thanks for sharing the presentation deck!",
      time: "Yesterday",
      isMe: false,
    },
  ],
  "5": [
    {
      id: "m5_1",
      senderId: "5",
      senderName: "Daniel Thompson",
      senderAvatar: "https://randomuser.me/api/portraits/men/11.jpg",
      text: "Can you review the PRD when you get a chance?",
      time: "Monday",
      isMe: false,
    },
  ],
  c1: [
    {
      id: "g1",
      senderId: "1",
      senderName: "Ethan Williams",
      senderAvatar: "https://randomuser.me/api/portraits/men/22.jpg",
      text: "Good morning team! Let me know when everyone is ready for standup.",
      time: "10:00 AM",
      isMe: false,
    },
    {
      id: "g2",
      senderId: "2",
      senderName: "Emily Johnson",
      senderAvatar: "https://randomuser.me/api/portraits/women/43.jpg",
      text: "Ready! I've published the latest Figma design updates.",
      time: "10:02 AM",
      isMe: false,
    },
    {
      id: "g3",
      senderId: "3",
      senderName: "Michael Anderson",
      senderAvatar: "https://randomuser.me/api/portraits/men/5.jpg",
      text: "Backend API endpoints are deployed to staging environment.",
      time: "10:05 AM",
      isMe: false,
    },
    {
      id: "g4",
      senderId: "me",
      text: "Great work everyone! I'll test the staging build now.",
      time: "10:08 AM",
      isMe: true,
    },
    {
      id: "g5",
      senderId: "5",
      senderName: "Daniel Thompson",
      senderAvatar: "https://randomuser.me/api/portraits/men/11.jpg",
      text: "Team deployment pipeline is ready for testing.",
      time: "11:00 AM",
      isMe: false,
    },
  ],
  c2: [
    {
      id: "a1",
      senderId: "3",
      senderName: "Michael Anderson",
      senderAvatar: "https://randomuser.me/api/portraits/men/5.jpg",
      text: "Here is the proposed database schema migration plan.",
      time: "10:15 AM",
      isMe: false,
    },
    {
      id: "a2",
      senderId: "4",
      senderName: "Olivia Martinez",
      senderAvatar: "https://randomuser.me/api/portraits/women/11.jpg",
      text: "Looks solid! Checked the indexing strategy.",
      time: "10:20 AM",
      isMe: false,
    },
  ],
};

export const TEAMS: TeamItem[] = [
  {
    id: "t1",
    name: "Core Engineering",
    color: "#2563EB",
    members: MEMBERS,
    channels: [
      { id: "c1", name: "General", chatId: "c1" },
      { id: "c2", name: "Architecture", unread: true, chatId: "c2" },
      { id: "c3", name: "Bugs & Issues", chatId: "c1" },
      { id: "c4", name: "Release Notes", chatId: "c1" },
    ],
  },
  {
    id: "t2",
    name: "Product Design",
    color: "#0284C7",
    members: [MEMBERS[1], MEMBERS[3], MEMBERS[0]],
    channels: [
      { id: "c5", name: "General", chatId: "c5" },
      { id: "c6", name: "UI Components", chatId: "c5" },
      { id: "c7", name: "User Research", chatId: "c5" },
    ],
  },
  {
    id: "t3",
    name: "Marketing & Growth",
    color: "#10B981",
    members: [MEMBERS[3], MEMBERS[4], MEMBERS[2]],
    channels: [
      { id: "c8", name: "General", chatId: "c1" },
      { id: "c9", name: "Campaigns 2026", chatId: "c1" },
    ],
  },
];

export const MEETINGS: MeetingItem[] = [
  {
    id: "m1",
    title: "Daily Standup Meeting",
    time: "10:00 AM - 10:30 AM",
    duration: "30m",
    organizer: "Ethan Williams",
    organizerAvatar: "https://randomuser.me/api/portraits/men/22.jpg",
    color: "#2563EB",
    isNow: true,
  },
  {
    id: "m2",
    title: "Product Roadmap Planning",
    time: "2:00 PM - 3:00 PM",
    duration: "1h",
    organizer: "Emily Johnson",
    organizerAvatar: "https://randomuser.me/api/portraits/women/43.jpg",
    color: "#0284C7",
  },
  {
    id: "m3",
    title: "Design System Sync",
    time: "4:30 PM - 5:00 PM",
    duration: "30m",
    organizer: "Olivia Martinez",
    organizerAvatar: "https://randomuser.me/api/portraits/women/11.jpg",
    color: "#8B5CF6",
  },
];

export const CALLS: CallItem[] = [
  {
    id: "c1",
    name: "Ethan Williams",
    avatar: "https://randomuser.me/api/portraits/men/22.jpg",
    color: "#2563EB",
    type: "incoming",
    isVideo: true,
    time: "Today, 11:15 AM",
  },
  {
    id: "c2",
    name: "Emily Johnson",
    avatar: "https://randomuser.me/api/portraits/women/43.jpg",
    color: "#DC2626",
    type: "missed",
    isVideo: false,
    time: "Today, 9:20 AM",
  },
  {
    id: "c3",
    name: "Michael Anderson",
    avatar: "https://randomuser.me/api/portraits/men/5.jpg",
    color: "#8B5CF6",
    type: "outgoing",
    isVideo: true,
    time: "Yesterday, 4:45 PM",
  },
  {
    id: "c4",
    name: "Olivia Martinez",
    avatar: "https://randomuser.me/api/portraits/women/11.jpg",
    color: "#0284C7",
    type: "incoming",
    isVideo: true,
    time: "Aug 18, 2:00 PM",
  },
];

export const ACTIVITIES: ActivityItem[] = [
  {
    id: "a1",
    user: "Ethan Williams",
    color: "#2563EB",
    type: "mention",
    target: "mentioned you in Core Engineering > Architecture",
    time: "10m ago",
  },
  {
    id: "a2",
    user: "Emily Johnson",
    color: "#DC2626",
    type: "reaction",
    target: "reacted 👍 to your message in Product Design",
    time: "45m ago",
  },
  {
    id: "a3",
    user: "Vikram Patel",
    color: "#8B5CF6",
    type: "reply",
    target: "replied to your thread in General",
    time: "2h ago",
  },
  {
    id: "a4",
    user: "Ethan Williams",
    color: "#2563EB",
    type: "call",
    target: "tried to start a video call with you",
    time: "3h ago",
  },
];
