// TODO: Candidate will implement actual API calls
// Using lightweight local types to avoid importing server DB models
type IMessage = any;

export enum FetchMessagesKey {
  CONVERSATIONS = "conversations",
  CONVERSATION = "conversation",
  UNREAD_COUNT = "unread-count",
}

interface SendDirectMessageData {
  receiverId: string;
  text: string;
  senderRole?: string;
  receiverRole?: string;
  trackRequestId?: string;
  singleTrack?: string;
}

export const messagesService = {
  async readMessage(_id: string): Promise<IMessage[]> {
    // TODO: Candidate should call PATCH /api/messages/:id
    return [];
  },
  async getConversations(): Promise<any[]> {
    // TODO: Candidate should call GET /api/messages
    return [];
  },
  async getConversation(_userId: string): Promise<any[]> {
    // TODO: Candidate should call GET /api/messages/conversations/:userId
    return [];
  },
  async sendDirectMessage(_data: SendDirectMessageData) {
    // TODO: Candidate should call POST /api/messages
    return { success: true };
  },
  async markConversationAsRead(_userId: string) {
    // TODO: Candidate should call PATCH /api/messages/conversations/:userId
    return { success: true };
  },
  async getUnreadCount(): Promise<{ unreadCount: number }> {
    // TODO: Candidate should call GET /api/messages/unread-count
    return { unreadCount: 0 };
  },
};
