import { captureException } from "@sentry/react";
import { useCallback, useEffect, useState } from "react";
import { getServiceWorkerRegistration } from "../operators/getServiceWorkerRegistration";

export const UPDATE_CHECK_INTERVAL_MS = 60 * 60 * 1000;

/**
 * Tracks whether a newer version of the app has been downloaded.
 *
 * A new service worker waits until every window running the old version has
 * closed. An installed app is rarely closed, only sent to the background, so
 * it has to look for new versions itself and ask the waiting worker to take
 * over.
 */
export const useAppUpdate = () => {
  const [waitingWorker, setWaitingWorker] =
    useState<Optional<ServiceWorker>>(null);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    const abortController = new AbortController();
    const { signal } = abortController;

    const watch = (registration: ServiceWorkerRegistration) => {
      const showWaitingWorker = () => {
        // With no active worker this is the first install, not an update.
        if (registration.active && registration.waiting) {
          setWaitingWorker(registration.waiting);
        }
      };
      const watchInstallingWorker = () => {
        registration.installing?.addEventListener(
          "statechange",
          showWaitingWorker,
          { signal }
        );
      };
      const checkForUpdate = () => {
        if (document.visibilityState !== "visible") return;
        // Fails whenever the device is offline. The next check will catch up.
        registration.update().catch(() => {});
      };

      // The new version may have been found before this ran.
      showWaitingWorker();
      watchInstallingWorker();
      registration.addEventListener("updatefound", watchInstallingWorker, {
        signal,
      });
      document.addEventListener("visibilitychange", checkForUpdate, { signal });
      const interval = setInterval(checkForUpdate, UPDATE_CHECK_INTERVAL_MS);
      signal.addEventListener("abort", () => clearInterval(interval));
    };

    getServiceWorkerRegistration()
      .then((registration) => {
        if (!signal.aborted) watch(registration);
      })
      .catch((error) => {
        captureException(error);
      });
    return () => abortController.abort();
  }, []);

  const applyUpdate = useCallback(() => {
    if (!waitingWorker) return;
    // Another window may have already switched to the new version.
    if (waitingWorker.state !== "installed") {
      window.location.reload();
      return;
    }
    navigator.serviceWorker.addEventListener(
      "controllerchange",
      () => window.location.reload(),
      { once: true }
    );
    waitingWorker.postMessage({ type: "SKIP_WAITING" });
  }, [waitingWorker]);

  /** Hides the update until an even newer version is found. */
  const dismissUpdate = useCallback(() => setWaitingWorker(null), []);

  return { hasUpdate: waitingWorker !== null, applyUpdate, dismissUpdate };
};
