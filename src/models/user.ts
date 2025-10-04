export enum UserRole {
  Producer = "producer",
  Dj = "dj",
}

export interface IRoleSpecificProfile {
  name?: string;
  profilePicture?: string;
  bio?: string;
  genres?: string[];
  lovedArtists?: string[];
  lovedLabels?: string[];
  instagramLink?: string;
  soundcloudLink?: string;
  bandCampLink?: string;
}

export interface IUser {
  _id: string;
  name: string;
  profilePicture?: string;
  country: string;
  city: string;
  gender?: string;
  genres: string[];
  role: UserRole;
  roles?: UserRole[];
  activeRole?: UserRole;
  lovedArtists?: string[];
  lovedLabels?: string[];
  bio?: string;
  soundcloudLink?: string;
  instagramLink?: string;
  bandCampLink?: string;
  // Role-specific profile data
  djProfile?: IRoleSpecificProfile;
  producerProfile?: IRoleSpecificProfile;
  provider?: "local" | "google";
  emailVerified: Date;
  email: string;
  profileCompleted: boolean;
}

export interface UserRegisterForm extends Omit<IUser, "_id"> {
  email: string;
  password: string;
}

export interface IFollow {
  user: IUser;
  following: IUser;
}
