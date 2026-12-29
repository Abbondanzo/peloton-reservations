const register = async () => {
  if (!("serviceWorker" in navigator)) {
    throw new Error("Service workers are not supported");
  }
  return navigator.serviceWorker.register(
    import.meta.env.MODE === "production"
      ? `${import.meta.env.BASE_URL}messaging-sw.js`
      : "/dev-sw.js?dev-sw",
    { type: import.meta.env.MODE === "production" ? "classic" : "module" }
  );
};

let asyncServiceWorkerRegistration = register();

export const getServiceWorkerRegistration = async () => {
  try {
    return await asyncServiceWorkerRegistration;
  } catch (error) {
    console.error("Failed to register service worker. Trying again...", error);
    asyncServiceWorkerRegistration = register();
    return asyncServiceWorkerRegistration;
  }
};
