// Mock user data for candidate test case
// This replaces the authentication system

export const MOCK_USERS = [
  {
    _id: "user1",
    name: "John Doe",
    email: "john@example.com",
    profilePicture: "/default-avatar.png",
    bio: "Electronic music producer",
    location: "Berlin, Germany",
    genres: ["Techno", "House"],
    followersCount: 150,
    followingCount: 89,
    isFollowing: false,
  },
  {
    _id: "user2",
    name: "Jane Smith",
    email: "jane@example.com",
    profilePicture: "/default-avatar.png",
    bio: "DJ and music enthusiast",
    location: "London, UK",
    genres: ["Deep House", "Minimal"],
    followersCount: 203,
    followingCount: 134,
    isFollowing: true,
  },
  {
    _id: "user3",
    name: "Alex Johnson",
    email: "alex@example.com",
    profilePicture: "/default-avatar.png",
    bio: "Producer and sound designer",
    location: "Amsterdam, Netherlands",
    genres: ["Techno", "Ambient"],
    followersCount: 89,
    followingCount: 67,
    isFollowing: false,
  },
];

// Current logged-in user (user1 is always the "logged in" user)
export const CURRENT_USER = MOCK_USERS[0];

// Helper function to get mock user by ID
export function getMockUserById(userId: string) {
  return MOCK_USERS.find((user) => user._id === userId) || CURRENT_USER;
}

// Helper function to get all mock users except current
export function getOtherUsers() {
  return MOCK_USERS.filter((user) => user._id !== CURRENT_USER._id);
}

// Mock conversations for messages page
export const MOCK_CONVERSATIONS = [
  {
    _id: "conv1",
    participants: ["user1", "user2"],
    lastMessage: {
      _id: "msg1",
      text: "Hey! Love your latest track!",
      sender: MOCK_USERS[0], // Sarah Chen
      receiver: CURRENT_USER,
      createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 min ago
      isRead: false,
    },
    unreadCount: 1,
    hasNewMessages: true,
  },
  {
    _id: "conv2",
    participants: ["user1", "user3"],
    lastMessage: {
      _id: "msg2",
      text: "Thanks for the feedback on my mix!",
      sender: CURRENT_USER,
      receiver: MOCK_USERS[1], // Marcus Webb
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
      isRead: true,
    },
    unreadCount: 0,
    hasNewMessages: false,
  },
] as any; // Using 'as any' to avoid type errors with mock data

// Mock messages for a conversation
export function getMockMessages(userId: string) {
  return [
    {
      _id: "msg1",
      text: "Hey! How are you?",
      sender: getMockUserById(userId),
      receiver: CURRENT_USER,
      createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
      isRead: true,
    },
    {
      _id: "msg2",
      text: "I'm doing great! Working on a new track.",
      sender: CURRENT_USER,
      receiver: getMockUserById(userId),
      createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
      isRead: true,
    },
  ] as any; // Using 'as any' to avoid type errors with mock data
}
