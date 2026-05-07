import { Colors, PROFILE_IMAGES } from "@/src/shared/constants";
import { AudioRoom, Post } from "./types";

const STOCK_IMAGES = {
  bitcoin: require("@/assets/images/Stock/Rectangle 4.png"),
  crypto: require("@/assets/images/Stock/Rectangle 4 copy.png"),
};

export const POSTS: Post[] = [
  {
    id: "1",
    username: "Associate antling tissue",
    timeAgo: "15s ago",
    channel: "#web3",
    title: "Web3 in its infancy",
    body: "While several Web3 dapps exist, there is no broad Web3 infrastructure like the current internet. Significant widespread development, consolidation and accessibility...",
    comments: 129,
    upvotes: 58,
    avatarColor: Colors.avatarGreen,
    avatarInitials: "AA",
    avatarImage: PROFILE_IMAGES[4],
    image: STOCK_IMAGES.bitcoin,
  },
  {
    id: "2",
    username: "Demograph dancing bone",
    timeAgo: "2h ago",
    channel: "#Bear Market",
    title: "Is this markekt crash the end of crypto?",
    body: "The recent downturn has many investors questioning their positions. Historically, bear markets have always preceded major bull runs, but this cycle feels different to many traders.",
    comments: 84,
    upvotes: 212,
    avatarColor: Colors.avatarRed,
    avatarInitials: "DB",
    avatarImage: PROFILE_IMAGES[5],
    image: STOCK_IMAGES.crypto,
    link: { title: "Earn crypto for free: 10 proven ways", url: "https://frnli.es/24fcr3" },
  },
  {
    id: "3",
    username: "Lunar Orbit Finance",
    timeAgo: "4h ago",
    channel: "#DeFi",
    title: "The future of decentralised lending",
    body: "Lending protocols have grown 400% in total value locked over the past year. Here's why the next wave of innovation will be driven by under-collateralised loans and reputation scoring.",
    comments: 47,
    upvotes: 133,
    avatarColor: Colors.avatarPurple,
    avatarInitials: "LO",
    avatarImage: PROFILE_IMAGES[6],
  },
];

const SHARED_PARTICIPANTS = [
  { name: "Demograph...", avatarColor: Colors.avatarRed,    avatarInitials: "DD", role: "Listening" as const, image: PROFILE_IMAGES[4] },
  { name: "Demograph...", avatarColor: Colors.avatarGreen,  avatarInitials: "DG", role: "Listening" as const, image: PROFILE_IMAGES[5] },
  { name: "Demograph...", avatarColor: Colors.avatarBlue,   avatarInitials: "DB", role: "Listening" as const, image: PROFILE_IMAGES[6] },
  { name: "Demograph...", avatarColor: Colors.avatarPurple, avatarInitials: "DP", role: "Listening" as const, image: PROFILE_IMAGES[7] },
  { name: "Demograph...", avatarColor: Colors.avatarOrange, avatarInitials: "DO", role: "Listening" as const, image: PROFILE_IMAGES[8] },
  { name: "Demograph...", avatarColor: Colors.avatarGreen,  avatarInitials: "DL", role: "Listening" as const, image: PROFILE_IMAGES[9] },
  { name: "Demograph...", avatarColor: Colors.avatarRed,    avatarInitials: "DR", role: "Listening" as const, image: PROFILE_IMAGES[10] },
  { name: "Demograph...", avatarColor: Colors.avatarBlue,   avatarInitials: "DX", role: "Listening" as const, image: PROFILE_IMAGES[11] },
  { name: "Demograph...", avatarColor: Colors.avatarPurple, avatarInitials: "DY", role: "Listening" as const, image: PROFILE_IMAGES[12] },
  { name: "Demograph...", avatarColor: Colors.avatarOrange, avatarInitials: "DZ", role: "Listening" as const, image: PROFILE_IMAGES[13] },
  { name: "Demograph...", avatarColor: Colors.avatarGreen,  avatarInitials: "DA", role: "Listening" as const, image: PROFILE_IMAGES[14] },
  { name: "Demograph...", avatarColor: Colors.avatarRed,    avatarInitials: "DC", role: "Listening" as const, image: PROFILE_IMAGES[15] },
];

export const AUDIO_ROOMS: AudioRoom[] = [
  {
    id: "1",
    title: "Web3 in its infancy",
    liveCount: "27 frens listening",
    cardBg: Colors.cardPurple,
    lightText: true,
    host: { name: "Popular cotton bold", channel: "#web3", avatarColor: Colors.avatarGreen, avatarInitials: "PC", image: PROFILE_IMAGES[7] },
    listenerAvatars: [
      { color: Colors.avatarGreen,  initials: "A", image: PROFILE_IMAGES[8] },
      { color: Colors.avatarRed,    initials: "B", image: PROFILE_IMAGES[9] },
      { color: Colors.avatarPurple, initials: "C", image: PROFILE_IMAGES[10] },
      { color: Colors.avatarBlue,   initials: "D", image: PROFILE_IMAGES[11] },
    ],
    participants: [
      { name: "Popular cotton bold", avatarColor: Colors.avatarGreen, avatarInitials: "PC", role: "Host", image: PROFILE_IMAGES[7] },
      ...SHARED_PARTICIPANTS,
    ],
  },
  {
    id: "2",
    title: "Earn free Stable coins and NFT Airdrops",
    liveCount: "12k frens listening",
    cardBg: Colors.cardYellow,
    lightText: false,
    host: { name: "Demograph dancing...", channel: "#Bear Market", avatarColor: Colors.avatarRed, avatarInitials: "DD", image: PROFILE_IMAGES[0] },
    listenerAvatars: [
      { color: Colors.avatarGreen,  initials: "E", image: PROFILE_IMAGES[1] },
      { color: Colors.avatarOrange, initials: "F", image: PROFILE_IMAGES[2] },
      { color: Colors.avatarBlue,   initials: "G", image: PROFILE_IMAGES[3] },
    ],
    participants: [
      { name: "Demograph dancing...", avatarColor: Colors.avatarRed, avatarInitials: "DD", role: "Host", image: PROFILE_IMAGES[0] },
      ...SHARED_PARTICIPANTS,
    ],
  },
  {
    id: "3",
    title: "Is this market crash the end of crypto?",
    liveCount: "9k frens listening",
    cardBg: Colors.cardGreen,
    lightText: false,
    host: { name: "Popular cotton bold", channel: "#crypto", avatarColor: Colors.avatarGreen, avatarInitials: "PC", image: PROFILE_IMAGES[7] },
    listenerAvatars: [
      { color: Colors.avatarPurple, initials: "H", image: PROFILE_IMAGES[12] },
      { color: Colors.avatarRed,    initials: "I", image: PROFILE_IMAGES[13] },
      { color: Colors.avatarBlue,   initials: "J", image: PROFILE_IMAGES[14] },
    ],
    participants: [
      { name: "Popular cotton bold", avatarColor: Colors.avatarGreen, avatarInitials: "PC", role: "Host", image: PROFILE_IMAGES[7] },
      ...SHARED_PARTICIPANTS,
    ],
  },
  {
    id: "4",
    title: "There's a lot to look forward to with Crypto loans",
    liveCount: "684k frens listening",
    cardBg: Colors.fabGreen,
    lightText: true,
    host: { name: "Demograph dancing...", channel: "#Bear", avatarColor: Colors.avatarRed, avatarInitials: "DD", image: PROFILE_IMAGES[0] },
    listenerAvatars: [
      { color: Colors.avatarOrange, initials: "K", image: PROFILE_IMAGES[1] },
      { color: Colors.avatarGreen,  initials: "L", image: PROFILE_IMAGES[2] },
      { color: Colors.avatarPurple, initials: "M", image: PROFILE_IMAGES[3] },
    ],
    participants: [
      { name: "Demograph dancing...", avatarColor: Colors.avatarRed, avatarInitials: "DD", role: "Host", image: PROFILE_IMAGES[0] },
      ...SHARED_PARTICIPANTS,
    ],
  },
  {
    id: "5",
    title: "DeFi summer is coming back stronger",
    liveCount: "3.2k frens listening",
    cardBg: Colors.cardYellow,
    lightText: false,
    host: { name: "Lunar Orbit Finance", channel: "#DeFi", avatarColor: Colors.avatarBlue, avatarInitials: "LO", image: PROFILE_IMAGES[16] },
    listenerAvatars: [
      { color: Colors.avatarRed,    initials: "N", image: PROFILE_IMAGES[4] },
      { color: Colors.avatarGreen,  initials: "O", image: PROFILE_IMAGES[5] },
      { color: Colors.avatarPurple, initials: "P", image: PROFILE_IMAGES[6] },
    ],
    participants: [
      { name: "Lunar Orbit Finance", avatarColor: Colors.avatarBlue, avatarInitials: "LO", role: "Host", image: PROFILE_IMAGES[16] },
      ...SHARED_PARTICIPANTS,
    ],
  },
  {
    id: "6",
    title: "NFT market outlook for Q4",
    liveCount: "1.8k frens listening",
    cardBg: Colors.cardPurple,
    lightText: true,
    host: { name: "Associate antling tissue", channel: "#NFTs", avatarColor: Colors.avatarGreen, avatarInitials: "AA", image: PROFILE_IMAGES[8] },
    listenerAvatars: [
      { color: Colors.avatarOrange, initials: "Q", image: PROFILE_IMAGES[9] },
      { color: Colors.avatarBlue,   initials: "R", image: PROFILE_IMAGES[10] },
      { color: Colors.avatarRed,    initials: "S", image: PROFILE_IMAGES[11] },
      { color: Colors.avatarPurple, initials: "T", image: PROFILE_IMAGES[12] },
    ],
    participants: [
      { name: "Associate antling tissue", avatarColor: Colors.avatarGreen, avatarInitials: "AA", role: "Host", image: PROFILE_IMAGES[8] },
      ...SHARED_PARTICIPANTS,
    ],
  },
];
