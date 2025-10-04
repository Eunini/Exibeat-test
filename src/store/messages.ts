"use client";

// Avoid importing server DB models in client code
type IMessage = any;
type IUser = any;
import type {} from "@redux-devtools/extension";
import { create } from "zustand";
import { devtools } from "zustand/middleware";

interface IConversation {
  _id: string;
  participants: string[];
  lastMessage: IMessage & {
    sender: IUser;
    receiver: IUser;
    trackRequests?: any[];
  };
  unreadCount: number;
  hasNewMessages: boolean;
}

interface MessagesState {
  conversations: IConversation[];
  currentConversation: IMessage[];
  unreadCount: number;
  isConnected: boolean;
  eventSource: EventSource | null;

  // Actions
  setConversations: (conversations: IConversation[]) => void;
  setCurrentConversation: (messages: IMessage[]) => void;
  addMessage: (message: IMessage) => void;
  setUnreadCount: (count: number) => void;
  markConversationAsRead: (userId: string) => void;
  refreshUnreadCount: () => Promise<void>;
  connectToSSE: (accessToken: string) => void;
  disconnectFromSSE: () => void;
  refreshConversations: () => void;
  updateMessagesReadStatus: (messageIds: string[]) => void;

  // UI State
  isNewMessageModalOpen: boolean;
  setNewMessageModalOpen: (open: boolean) => void;
  selectedConversationUserId: string | null;
  setSelectedConversationUserId: (userId: string | null) => void;
}

const useMessagesStore = create<MessagesState>()(
  devtools(
    (set, get) => ({
      conversations: [],
      currentConversation: [],
      unreadCount: 0,
      isConnected: false,
      eventSource: null,
      isNewMessageModalOpen: false,
      selectedConversationUserId: null,

      setConversations: (conversations) =>
        set({ conversations }, false, "setConversations"),

      setCurrentConversation: (messages) => {
        const prev = get().currentConversation;
        if (prev === messages) return;
        if (Array.isArray(prev) && Array.isArray(messages)) {
          if (prev.length === messages.length) {
            let same = true;
            for (let i = 0; i < prev.length; i++) {
              const a = (prev[i] as any)?._id ?? prev[i];
              const b = (messages[i] as any)?._id ?? messages[i];
              if (String(a) !== String(b)) {
                same = false;
                break;
              }
            }
            if (same) return;
          }
        }
        set({ currentConversation: messages }, false, "setCurrentConversation");
      },

      addMessage: (message) => {
        const { currentConversation, selectedConversationUserId } = get();

        if (selectedConversationUserId) {
          const senderId =
            typeof message.sender === "string"
              ? message.sender
              : message.sender?._id?.toString();
          const receiverId =
            typeof message.receiver === "string"
              ? message.receiver
              : message.receiver?._id?.toString();

          const messageBelongsToCurrentConversation =
            senderId === selectedConversationUserId ||
            receiverId === selectedConversationUserId;

          if (messageBelongsToCurrentConversation) {
            set(
              {
                currentConversation: [...currentConversation, message],
              },
              false,
              "addMessage"
            );
          } else {
            console.log("Message not for current conversation, skipping");
          }
        }
      },

      setUnreadCount: (count) =>
        set({ unreadCount: count }, false, "setUnreadCount"),

      markConversationAsRead: (userId) => {
        const { conversations } = get();
        const updatedConversations = conversations.map((conv) => {
          const otherUserId = conv.participants.find((p) => p !== userId);
          if (otherUserId === userId) {
            return { ...conv, unreadCount: 0, hasNewMessages: false };
          }
          return conv;
        });

        const totalUnread = updatedConversations.reduce(
          (total, conv) => total + (conv.unreadCount || 0),
          0
        );

        set(
          {
            conversations: updatedConversations,
            unreadCount: totalUnread,
          },
          false,
          "markConversationAsRead"
        );
      },

      refreshUnreadCount: async () => {
        try {
          const { messagesService } = await import("@/queries/messages");
          const { unreadCount } = await messagesService.getUnreadCount();
          set({ unreadCount }, false, "refreshUnreadCount");
        } catch (error) {
          console.error("Failed to refresh unread count:", error);
        }
      },

      connectToSSE: () => {
        set({ isConnected: true }, false, "polling-connected");
      },

      disconnectFromSSE: () => {
        const { eventSource } = get();
        if (eventSource) {
          eventSource.close();
          set(
            {
              eventSource: null,
              isConnected: false,
            },
            false,
            "disconnectFromSSE"
          );
        }
      },

      setNewMessageModalOpen: (open) =>
        set({ isNewMessageModalOpen: open }, false, "setNewMessageModalOpen"),

      setSelectedConversationUserId: (userId) =>
        set(
          { selectedConversationUserId: userId },
          false,
          "setSelectedConversationUserId"
        ),

      refreshConversations: () => {
        // Trigger refresh - this will be handled by SWR mutate in components
        console.log("🔄 Triggering conversations refresh");
      },

      updateMessagesReadStatus: (messageIds) => {
        const { currentConversation } = get();

        const updatedConversation = [...currentConversation];
        updatedConversation.forEach((message) => {
          const messageId =
            typeof message._id === "string"
              ? message._id
              : message._id?.toString() || "";
          if (messageIds.includes(messageId)) {
            (message as any).isRead = true;
          }
        });

        set(
          { currentConversation: updatedConversation },
          false,
          "updateMessagesReadStatus"
        );
      },
    }),
    { name: "messages-store" }
  )
);

export default useMessagesStore;
