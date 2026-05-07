import { ImageSourcePropType } from "react-native";

export type Chat = {
  id: string;
  name: string;
  preview: string;
  time: string;
  initials: string;
  avatarColor: string;
  image?: ImageSourcePropType;
  online?: boolean;
  encrypted?: boolean;
};
