import { act, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { renderWithTheme } from "../../../test/renderWithTheme";
import { UPDATE_CHECK_INTERVAL_MS } from "../hooks/useAppUpdate";
import { getServiceWorkerRegistration } from "../operators/getServiceWorkerRegistration";
import { UpdateBanner } from "./UpdateBanner";

vi.mock("../operators/getServiceWorkerRegistration", () => ({
  getServiceWorkerRegistration: vi.fn(),
}));

class FakeWorker extends EventTarget {
  state: ServiceWorkerState = "installing";
  postMessage = vi.fn();
}

class FakeRegistration extends EventTarget {
  active: FakeWorker | null = null;
  waiting: FakeWorker | null = null;
  installing: FakeWorker | null = null;
  update = vi.fn(() => Promise.resolve());

  /** Finds a new worker and downloads it, as a browser does after a deploy. */
  install() {
    const worker = new FakeWorker();
    this.installing = worker;
    this.dispatchEvent(new Event("updatefound"));
    this.installing = null;
    this.waiting = worker;
    worker.state = "installed";
    worker.dispatchEvent(new Event("statechange"));
    return worker;
  }
}

const setVisibility = (state: DocumentVisibilityState) => {
  vi.spyOn(document, "visibilityState", "get").mockReturnValue(state);
  document.dispatchEvent(new Event("visibilitychange"));
};

const updateButton = () => screen.queryByRole("button", { name: "Update" });

describe("UpdateBanner", () => {
  let registration: FakeRegistration;
  let container: EventTarget;
  const reload = vi.fn();

  const renderBanner = async () => {
    const view = renderWithTheme(<UpdateBanner />);
    // Let the registration promise settle.
    await act(async () => {});
    return view;
  };

  beforeEach(() => {
    registration = new FakeRegistration();
    registration.active = new FakeWorker();
    container = new EventTarget();
    vi.stubGlobal("navigator", { ...navigator, serviceWorker: container });
    vi.stubGlobal("location", { ...window.location, reload });
    reload.mockReset();
    vi.mocked(getServiceWorkerRegistration).mockResolvedValue(
      registration as unknown as ServiceWorkerRegistration
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it("stays hidden while the app is up to date", async () => {
    await renderBanner();
    expect(updateButton()).not.toBeInTheDocument();
  });

  it("appears once a new version has been downloaded", async () => {
    await renderBanner();
    act(() => void registration.install());
    expect(updateButton()).toBeInTheDocument();
  });

  it("appears for a version downloaded before the app loaded", async () => {
    registration.waiting = new FakeWorker();
    await renderBanner();
    expect(updateButton()).toBeInTheDocument();
  });

  it("stays hidden for the very first install", async () => {
    registration.active = null;
    await renderBanner();
    act(() => void registration.install());
    expect(updateButton()).not.toBeInTheDocument();
  });

  it("switches to the new version before reloading", async () => {
    await renderBanner();
    let worker!: FakeWorker;
    act(() => void (worker = registration.install()));

    await userEvent.click(updateButton()!);
    expect(worker.postMessage).toHaveBeenCalledWith({ type: "SKIP_WAITING" });
    expect(reload).not.toHaveBeenCalled();

    container.dispatchEvent(new Event("controllerchange"));
    expect(reload).toHaveBeenCalledOnce();
  });

  it("only reloads when another window already switched versions", async () => {
    await renderBanner();
    let worker!: FakeWorker;
    act(() => void (worker = registration.install()));
    worker.state = "activated";

    await userEvent.click(updateButton()!);
    expect(worker.postMessage).not.toHaveBeenCalled();
    expect(reload).toHaveBeenCalledOnce();
  });

  it("never reloads on its own", async () => {
    await renderBanner();
    act(() => void registration.install());
    container.dispatchEvent(new Event("controllerchange"));
    expect(reload).not.toHaveBeenCalled();
  });

  it("stays dismissed until an even newer version is found", async () => {
    await renderBanner();
    act(() => void registration.install());
    await userEvent.click(
      screen.getByRole("button", { name: "Dismiss update" })
    );
    expect(updateButton()).not.toBeInTheDocument();

    act(() => void registration.install());
    expect(updateButton()).toBeInTheDocument();
  });

  it("checks for a new version when the app returns to the foreground", async () => {
    await renderBanner();
    setVisibility("hidden");
    expect(registration.update).not.toHaveBeenCalled();
    setVisibility("visible");
    expect(registration.update).toHaveBeenCalledOnce();
  });

  it("checks periodically until it unmounts", async () => {
    vi.useFakeTimers();
    const { unmount } = await renderBanner();
    vi.advanceTimersByTime(UPDATE_CHECK_INTERVAL_MS);
    expect(registration.update).toHaveBeenCalledOnce();

    unmount();
    vi.advanceTimersByTime(UPDATE_CHECK_INTERVAL_MS);
    setVisibility("visible");
    expect(registration.update).toHaveBeenCalledOnce();
  });

  it("keeps working when a check fails offline", async () => {
    registration.update.mockRejectedValueOnce(new TypeError("offline"));
    await renderBanner();
    setVisibility("visible");
    await act(async () => {});
    act(() => void registration.install());
    expect(updateButton()).toBeInTheDocument();
  });
});
