import { configureStore } from "@reduxjs/toolkit";
import type { RawClass } from "shared";
import { buildRawClass } from "shared/testing";
import { afterEach, describe, expect, it, vi } from "vitest";
import { pelotonApi } from "./pelotonApi";

/** Answers like Peloton does: only the requested fields come back. */
const stubPeloton = (rawClass: RawClass) => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string) => {
      const { searchParams } = new URL(url);
      const requested = [
        ...searchParams.get("fields")!.split(","),
        ...searchParams.get("expand")!.split(","),
      ];
      const result = Object.fromEntries(
        Object.entries(rawClass).filter(([key]) => requested.includes(key))
      );
      return Response.json({ count: 1, next: null, results: [result] });
    })
  );
};

const fetchStatus = async (rawClass: RawClass) => {
  stubPeloton(rawClass);
  const store = configureStore({
    reducer: { [pelotonApi.reducerPath]: pelotonApi.reducer },
    middleware: (getDefault) => getDefault().concat(pelotonApi.middleware),
  });
  const { data } = await store.dispatch(
    pelotonApi.endpoints.getClasses.initiate("7248695")
  );
  return data?.[0].status;
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("getClasses", () => {
  // `image` is set because the discipline mapper reads it.
  const offering_type = {
    ...buildRawClass().offering_type,
    category: {
      id: 5,
      name: "Cycling",
      image: { url: "https://example.com/cycling.png" },
    },
    waitlist_max: 15,
  };

  it("requests the fields needed to tell free and sold out classes apart", async () => {
    expect(
      await fetchStatus(buildRawClass({ offering_type, is_full: false }))
    ).toBe("free");
    expect(
      await fetchStatus(buildRawClass({ offering_type, is_full: true }))
    ).toBe("waitlist");
  });

  it("requests the class's own waitlist cap", async () => {
    expect(
      await fetchStatus(
        buildRawClass({
          offering_type,
          is_full: true,
          waiting_count: 20,
          waitlist_max_override: 30,
        })
      )
    ).toBe("waitlist");
  });
});
