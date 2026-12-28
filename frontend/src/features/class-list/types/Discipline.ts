export interface Discipline {
  id: string;
  name: string;
  /** Null when Peloton has no artwork for the discipline. */
  iconUrl: Optional<string>;
}
