import { IUser } from './user'

export interface ProfileInfo {
  userInfo: IUser
}

export interface TokensPair {
  accessToken: string
  refreshToken: string
}
