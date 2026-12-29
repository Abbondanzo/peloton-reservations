import { getMessaging, getToken } from "firebase/messaging";
import { getServiceWorkerRegistration } from "../../service-worker/operators/getServiceWorkerRegistration";
import { safeInit } from "../operators/safeInit";
import { app } from "./app";

export const messaging = safeInit(() => getMessaging(app));

const hasNotificationSupport =
  "serviceWorker" in navigator &&
  "PushManager" in window &&
  "Notification" in window &&
  "fetch" in window;

export const getAppToken = async () => {
  if (!messaging) {
    throw new Error("Messaging is not set up");
  }
  if (!hasNotificationSupport) {
    throw new Error("Browser environment does not allow messaging");
  }
  const registration = await getServiceWorkerRegistration();
  console.log("Registered service worker successfully");
  return getToken(messaging, {
    vapidKey:
      "BO9hF0_u2BKehXtAWTxtm7RtvIUGIEA5GT_jGycvCfUEW0yZZkLvtRB1Y8R_5KKBEODsLufyDkcBXn9rx5dHY5g",
    serviceWorkerRegistration: registration,
  });
};
