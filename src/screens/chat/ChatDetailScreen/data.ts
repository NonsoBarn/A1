import { Send2, Image } from "iconsax-react-native";

import { Message } from "./types";

export const MESSAGES: Message[] = [
  { id: "1", text: "hello", time: "8:04 am", fromMe: false },
  { id: "2", text: "Hi", time: "8:04 am", fromMe: true },
  { id: "3", text: "How're you doing today?", time: "8:04 am", fromMe: false },
  { id: "4", text: "Very well, thank you", time: "", fromMe: true },
  { id: "5", text: "wbu?", time: "8:04 am", fromMe: true },
  { id: "6", text: "I'm doing great too, thank you", time: "8:04 am", fromMe: false },
  { id: "7", text: "How can I help you?", time: "8:04 am", fromMe: true },
  { id: "8", text: "Is there a reason why you decided to chat me up?", time: "8:06 am", fromMe: true },
];

export const MENU_ITEMS = [
  { id: "crypto", label: "Send crypto",    Icon: Send2 },
  { id: "nfts",   label: "Flaunt your NFTs", Icon: Image },
];
