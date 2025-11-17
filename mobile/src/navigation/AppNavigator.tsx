import React, { useEffect, useState } from "react";
import AuthNavigator from "./AuthNavigator";
import MainNavigator from "./MainNavigator";
import { useAuthStore } from "@store/authStore";
import SplashScreen from "@screens/auth/SplashScreen";

const AppNavigator = () => {
  const { isLoggedIn, bootstrap } = useAuthStore();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    (async () => {
      await bootstrap();
      setIsReady(true);
    })();
  }, [bootstrap]);

  if (!isReady) {
    return <SplashScreen />;
  }

  return isLoggedIn ? <MainNavigator /> : <AuthNavigator />;
};

export default AppNavigator;
