import { PROFILE_IMAGES } from "@/src/shared/constants";
import { Chat } from "./types";

export const CHATS: Chat[] = [
  {
    id: "1",
    name: "Frame Pivot Base",
    preview: "You: The ETH merge is going to ch...",
    time: "at 8:04 am",
    initials: "FP",
    avatarColor: "#C4B5FD",
    image: PROFILE_IMAGES[0],
    online: true,
    encrypted: true,
  },
  {
    id: "2",
    name: "#web3",
    preview: "You: The ETH merge is going to ch...",
    time: "at 8:04 am",
    initials: "W",
    avatarColor: "#86EFAC",
    image: PROFILE_IMAGES[1],
  },
  {
    id: "3",
    name: "#nfts",
    preview: "You: The ETH merge is going to ch...",
    time: "at 8:04 am",
    initials: "N",
    avatarColor: "#86EFAC",
    image: PROFILE_IMAGES[2],
  },
  {
    id: "4",
    name: "Dark Heck Vector",
    preview: "You: The ETH merge is going to ch...",
    time: "at 8:04 am",
    initials: "DH",
    avatarColor: "#FCA5A5",
    image: PROFILE_IMAGES[3],
    online: true,
    encrypted: true,
  },
];
