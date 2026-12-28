import { captureMessage } from "@sentry/react";
import { getBookableStatus } from "shared";
import type { Class } from "../types/Class";
import type { Discipline } from "../types/Discipline";
import type { Instructor } from "../types/Instructor";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const mapInstructor = (rawInstructor: any): Instructor => {
  return {
    id: String(rawInstructor.id),
    name: rawInstructor.name,
    imageUrl: rawInstructor.picture_url,
    display: true,
  };
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const mapInstructors = (response: any): Instructor[] => {
  const unsortedInstructors: Instructor[] = response.results.map(mapInstructor);
  return unsortedInstructors.sort((a, b) => a.name.localeCompare(b.name));
};

// Peloton sends `image: null` for categories that have no artwork.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const mapIconUrl = (rawImage: any): Optional<string> => {
  if (!rawImage?.url) {
    return null;
  }
  return rawImage.url
    .replace("{height}", rawImage.original_height || 48)
    .replace("{width}", rawImage.original_width || 48);
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const mapDiscipline = (rawDiscipline: any): Discipline => {
  return {
    id: String(rawDiscipline.id),
    name: rawDiscipline.name,
    iconUrl: mapIconUrl(rawDiscipline.image),
  };
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const mapDisciplines = (response: any): Discipline[] => {
  const unsortedDisciplines: Discipline[] = response.results.map(mapDiscipline);
  return unsortedDisciplines.sort((a, b) => a.name.localeCompare(b.name));
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const mapClass = (rawClass: any): Class => {
  const rawInstructor = rawClass.instructors[0];
  const instructor = rawInstructor
    ? mapInstructor(rawInstructor)
    : { id: "0", name: "Unknown Instructor", imageUrl: "", display: false };

  const status = getBookableStatus(rawClass);

  const start = new Date(rawClass.starts_at);
  const end = new Date(rawClass.ends_at);
  const duration = (end.getTime() - start.getTime()) / 1000;

  if (Number.isNaN(duration)) {
    captureMessage("Computed invalid duration", { extra: { rawClass } });
  }

  return {
    ...rawClass,
    id: String(rawClass.id),
    name: rawClass.name,
    start: rawClass.starts_at,
    end: rawClass.ends_at,
    customerUrl: rawClass.customer_url,
    duration,
    discipline: mapDiscipline(rawClass.offering_type.category),
    instructor,
    status,
  };
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const mapClasses = (response: any): Class[] => {
  return response.results.map(mapClass);
};
