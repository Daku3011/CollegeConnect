import { AuthContext } from "@/constants/AuthContext";
import { Redirect } from "expo-router";
import { useContext } from "react";

export default function Index() {
  const { userToken } = useContext(AuthContext);

  return userToken ? <Redirect href="/(tabs)/home" /> : <Redirect href="/(auth)/login" />;
}
