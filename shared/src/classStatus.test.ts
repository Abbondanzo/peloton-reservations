import { describe, expect, it } from "vitest";
import {
  WAITLIST_MAX,
  getBookableStatus,
  getWaitlistMax,
  isFree,
  isWaitlistFull,
} from "./classStatus";
import { buildRawClass } from "./testing/fixtures";

describe("isFree", () => {
  it("is true when the class has a seat and nobody is waiting", () => {
    expect(isFree(buildRawClass({ is_full: false, waiting_count: 0 }))).toBe(
      true
    );
  });

  it("is false when the class is full, even with an empty waitlist", () => {
    expect(isFree(buildRawClass({ is_full: true, waiting_count: 0 }))).toBe(
      false
    );
  });

  it("is false when an open seat is owed to the waitlist", () => {
    expect(isFree(buildRawClass({ is_full: false, waiting_count: 1 }))).toBe(
      false
    );
  });

  it("ignores occupancy, which Peloton always reports at capacity", () => {
    expect(
      isFree(
        buildRawClass({ is_full: false, occupancy: 39, max_occupancy: 39 })
      )
    ).toBe(true);
  });
});

describe("getWaitlistMax", () => {
  const offeringType = buildRawClass().offering_type;

  it("prefers the class's own override", () => {
    expect(
      getWaitlistMax(
        buildRawClass({
          waitlist_max_override: 25,
          offering_type: { ...offeringType, waitlist_max: 10 },
        })
      )
    ).toBe(25);
  });

  it("falls back to the offering type's cap when there is no override", () => {
    expect(
      getWaitlistMax(
        buildRawClass({
          waitlist_max_override: -1,
          offering_type: { ...offeringType, waitlist_max: 15 },
        })
      )
    ).toBe(15);
  });

  it.each([0, null])(
    "falls back to the default when the offering type's cap is %s",
    (waitlistMax) => {
      expect(
        getWaitlistMax(
          buildRawClass({
            waitlist_max_override: -1,
            offering_type: { ...offeringType, waitlist_max: waitlistMax },
          })
        )
      ).toBe(WAITLIST_MAX);
    }
  );
});

describe("isWaitlistFull", () => {
  it("uses the class's own cap rather than the default", () => {
    const offeringType = buildRawClass().offering_type;
    const roomyWaitlist = buildRawClass({
      is_full: true,
      waiting_count: 12,
      offering_type: { ...offeringType, waitlist_max: 15 },
    });

    expect(isWaitlistFull(roomyWaitlist)).toBe(false);
    expect(getBookableStatus(roomyWaitlist)).toBe("waitlist");
  });

  it("is false below the waitlist cap", () => {
    expect(
      isWaitlistFull(buildRawClass({ waiting_count: WAITLIST_MAX - 1 }))
    ).toBe(false);
  });

  it("is true at the waitlist cap", () => {
    expect(isWaitlistFull(buildRawClass({ waiting_count: WAITLIST_MAX }))).toBe(
      true
    );
  });

  it("is true above the waitlist cap", () => {
    expect(
      isWaitlistFull(buildRawClass({ waiting_count: WAITLIST_MAX + 5 }))
    ).toBe(true);
  });
});

describe("getBookableStatus", () => {
  it("reports free when a seat is open and nobody is waiting", () => {
    const rawClass = buildRawClass({ is_full: false, waiting_count: 0 });
    expect(getBookableStatus(rawClass)).toBe("free");
  });

  it("reports waitlist when an open seat is owed to the waitlist", () => {
    const rawClass = buildRawClass({ is_full: false, waiting_count: 3 });
    expect(getBookableStatus(rawClass)).toBe("waitlist");
  });

  it("reports waitlist when the class is sold out but the waitlist has room", () => {
    const rawClass = buildRawClass({
      is_full: true,
      waiting_count: 3,
    });
    expect(getBookableStatus(rawClass)).toBe("waitlist");
  });

  it("reports full when the class and its waitlist are both at capacity", () => {
    const rawClass = buildRawClass({
      is_full: true,
      waiting_count: WAITLIST_MAX,
    });
    expect(getBookableStatus(rawClass)).toBe("full");
  });
});
