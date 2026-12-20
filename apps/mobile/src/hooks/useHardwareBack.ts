import { useEffect } from "react";
import { BackHandler } from "react-native";

export default function useHardwareBack(onHardwareBack: () => boolean) {
  useEffect(() => {
    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      onHardwareBack,
    );
    return () => subscription.remove();
  }, [onHardwareBack]);
}
