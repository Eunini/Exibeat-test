import { IUser } from "@/models/user";
import useUserStore from "@/store/user";
// TODO: Candidate will implement actual API calls

const endpoint = "users/";
export enum FetchUsersKey {
  PROFILE = "users/profile",
  FOLLOW = "users/follow",
  FOLLOW_STATUS = "users/follow/status",
}
class UserService {
  get userId() {
    console.log("this.endpoint", useUserStore.getState());
    return useUserStore.getState().user?._id;
  }

  get endpoint() {
    return `${endpoint}${this.userId}`;
  }

  fetchProfile(userId: string, _headers?: RequestInit["headers"]) {
    // TODO: Candidate should call GET /api/users/:userId
    return Promise.resolve(useUserStore.getState().user as IUser);
  }

  async updateProfile(
    userId: string,
    data: any,
    headers?: RequestInit["headers"]
  ) {
    // TODO: Candidate should call PATCH /api/users/:userId
    return Promise.resolve(useUserStore.getState().user as IUser);
  }

  async follow(userId: string) {
    // TODO: Candidate should call POST /api/users/:userId/follow
    return Promise.resolve({ success: true });
  }

  async unfollow(userId: string) {
    // TODO: Candidate should call DELETE /api/users/:userId/follow
    return Promise.resolve({ success: true });
  }

  async countFollowQuota(userId: string) {
    // TODO: Candidate should call GET /api/users/:userId/follow/count-quota
    return Promise.resolve({ followers: 0, following: 0 });
  }

  async checkFollow(userId: string) {
    // TODO: Candidate should call GET /api/users/:userId/follow/status
    return Promise.resolve({ following: false });
  }

  async fetchFollowers(
    userId: string,
    type: "followers" | "following",
    page: number = 1,
    limit: number = 20,
    onlyDj?: boolean
  ) {
    // TODO: Candidate should call GET /api/users/:userId/follow?type=followers|following
    return Promise.resolve({
      data: [],
      pagination: { total: 0, hasNextPage: false, page, limit },
    });
  }

  async fetchUsersGroupedByGenres(): Promise<Record<string, IUser[]>> {
    // TODO: Candidate should call GET /api/users/genres
    return Promise.resolve({} as Record<string, IUser[]>);
  }
  async searchUsers(
    q: string,
    page: number = 1,
    limit: number = 20,
    onlyDj?: boolean
  ) {
    // TODO: Candidate should call GET /api/users/search
    return Promise.resolve({
      data: [],
      pagination: { total: 0, hasNextPage: false, page, limit },
    });
  }
}

export const userService = new UserService();
