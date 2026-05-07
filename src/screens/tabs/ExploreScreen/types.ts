import { ImageSourcePropType } from "react-native";

export type Post = {
  id: string;
  username: string;
  timeAgo: string;
  channel: string;
  title: string;
  body: string;
  image?: ImageSourcePropType;
  avatarImage?: ImageSourcePropType;
  link?: { title: string; url: string };
  comments: number;
  upvotes: number;
  avatarColor: string;
  avatarInitials: string;
};

export type FeedTab = "feeds" | "audio";

export type Participant = {
  name: string;
  avatarColor: string;
  avatarInitials: string;
  image?: ImageSourcePropType;
  role: "Host" | "Listening";
};

export type AudioRoom = {
  id: string;
  title: string;
  liveCount: string;
  cardBg: string;
  lightText: boolean;
  host: {
    name: string;
    channel: string;
    avatarColor: string;
    avatarInitials: string;
    image?: ImageSourcePropType;
  };
  listenerAvatars: { color: string; initials: string; image?: ImageSourcePropType }[];
  participants: Participant[];
};
