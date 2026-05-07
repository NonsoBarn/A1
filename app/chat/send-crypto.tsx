import { router } from "expo-router";
import { SendCryptoScreen } from "@/src/screens/chat/SendCryptoScreen";

export default function SendCryptoRoute() {
  return <SendCryptoScreen onClose={() => router.back()} />;
}
