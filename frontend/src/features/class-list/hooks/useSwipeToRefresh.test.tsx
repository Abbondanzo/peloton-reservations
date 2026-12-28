import { act, fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { renderWithTheme } from "../../../test/renderWithTheme";
import { RefreshSpinner } from "../components/RefreshSpinner";
import {
  REST_OFFSET,
  TRIGGER_OFFSET,
  useSwipeToRefresh,
} from "./useSwipeToRefresh";

const refresh = vi.fn<() => Promise<void>>();

const Harness = ({ disabled }: { disabled?: boolean }) => {
  const { swipeRef, contentRef, spinnerRef } = useSwipeToRefresh({
    refresh,
    disabled,
  });
  return (
    <div ref={swipeRef} data-testid="area">
      <RefreshSpinner ref={spinnerRef} />
      <div ref={contentRef} data-testid="content" />
    </div>
  );
};

const area = () => screen.getByTestId("area");
const isSpinning = () => area().querySelector("[data-spinning]") !== null;
/** How far the content currently sits below its resting place. */
const offset = () =>
  Number(
    /translateY\((.+)px\)/.exec(
      screen.getByTestId("content").style.transform
    )?.[1] ?? 0
  );

const at = (clientY: number, clientX = 100) => ({
  touches: [{ clientX, clientY }],
});
const press = (y = 100) => fireEvent.touchStart(area(), at(y));
/** Returns whether the browser was kept from scrolling. */
const drag = (y: number, x?: number) => !fireEvent.touchMove(area(), at(y, x));
const lift = () => fireEvent.touchEnd(area(), { touches: [] });
const advance = (ms: number) =>
  act(() => vi.advanceTimersByTimeAsync(ms) as unknown as Promise<void>);

beforeEach(() => {
  vi.useFakeTimers();
  // Only home screen apps need this; browsers have their own.
  vi.stubGlobal("navigator", { ...navigator, standalone: true });
  refresh.mockResolvedValue(undefined);
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  document.documentElement.scrollTop = 0;
});

describe("useSwipeToRefresh", () => {
  it("moves the content with the finger, resisting more the further it goes", () => {
    renderWithTheme(<Harness />);
    press();
    expect(drag(200)).toBe(true);
    const first = offset();
    drag(300);
    const second = offset() - first;

    expect(first).toBeGreaterThan(0);
    expect(first).toBeLessThan(100);
    expect(second).toBeLessThan(first);
  });

  it("refreshes after a pull past the trigger and rests until it is done", async () => {
    let finish = () => {};
    refresh.mockReturnValue(new Promise((resolve) => (finish = resolve)));
    renderWithTheme(<Harness />);

    press();
    drag(350);
    expect(offset()).toBeGreaterThan(TRIGGER_OFFSET);
    expect(refresh).not.toHaveBeenCalled();
    lift();
    expect(refresh).toHaveBeenCalledOnce();
    expect(offset()).toBe(REST_OFFSET);
    expect(isSpinning()).toBe(true);

    await advance(2_000);
    expect(offset()).toBe(REST_OFFSET);

    finish();
    await advance(0);
    expect(offset()).toBe(0);
    await advance(1_000);
    expect(isSpinning()).toBe(false);
  });

  it("returns without refreshing when released short of the trigger", () => {
    renderWithTheme(<Harness />);
    press();
    drag(180);
    expect(offset()).toBeLessThan(TRIGGER_OFFSET);
    lift();

    expect(offset()).toBe(0);
    expect(refresh).not.toHaveBeenCalled();
  });

  it("can be backed out of by pushing back up", () => {
    renderWithTheme(<Harness />);
    press();
    drag(350);
    drag(120);
    lift();

    expect(refresh).not.toHaveBeenCalled();
  });

  it("does not refresh when the touch is interrupted", () => {
    renderWithTheme(<Harness />);
    press();
    drag(350);
    fireEvent.touchCancel(area());

    expect(offset()).toBe(0);
    expect(refresh).not.toHaveBeenCalled();
  });

  it("ignores a touch that started part-way down the list", () => {
    renderWithTheme(<Harness />);
    document.documentElement.scrollTop = 300;
    press();
    // The same drag carries the page to the top and keeps going.
    document.documentElement.scrollTop = 0;

    expect(drag(500)).toBe(false);
    expect(offset()).toBe(0);
  });

  it.each([
    ["upward", 40, 100],
    ["sideways", 120, 200],
  ])("leaves an %s drag to the browser", (_, y, x) => {
    renderWithTheme(<Harness />);
    press();

    expect(drag(y, x)).toBe(false);
    drag(350);
    expect(offset()).toBe(0);
  });

  it("ignores pulls while disabled", () => {
    renderWithTheme(<Harness disabled />);
    press();

    expect(drag(350)).toBe(false);
    expect(offset()).toBe(0);
  });

  it("ignores another pull while already refreshing", () => {
    refresh.mockReturnValue(new Promise(() => {}));
    renderWithTheme(<Harness />);
    press();
    drag(350);
    lift();
    press();
    drag(350);
    lift();

    expect(refresh).toHaveBeenCalledOnce();
  });

  it("gives up on a refresh that never finishes", async () => {
    refresh.mockReturnValue(new Promise(() => {}));
    renderWithTheme(<Harness />);
    press();
    drag(350);
    lift();

    await advance(10_000);
    expect(offset()).toBe(0);
  });
});
