import styled, { css, useTheme } from "styled-components";
import { useBookableStatuses } from "../hooks/useBookableStatuses";
import type { BookableStatus } from "../types/BookableStatus";
import { FilterCheckBox } from "./atoms/FilterCheckList";
import { FilterGroupHeader } from "./atoms/FilterGroupHeader";

const ChipsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 0 16px 16px;
`;

interface ChipProps {
  $active: boolean;
  $color: string;
}

const Chip = styled.button<ChipProps>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px 5px 10px;
  border-width: 1.5px;
  border-style: solid;
  border-radius: 20px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: box-shadow 0.1s;

  ${(p) =>
    p.$active
      ? css`
          border-color: ${p.$color};
          background-color: ${p.$color}14;
          color: ${p.$color};
        `
      : css`
          border-color: ${p.theme.borderColor};
          background-color: transparent;
          color: ${p.theme.colors.secondary};

          &:hover {
            background-color: ${p.theme.colors.hoverSurface};
          }
        `}
`;

/** The filter lists' checkbox, scaled down and in the chip's own color. */
const ChipCheckBox = styled(FilterCheckBox)`
  box-sizing: border-box;
  width: 14px;
  height: 14px;
  border-width: 1.5px;
  border-color: currentColor;
  background-color: ${(p) => (p.$checked ? "currentColor" : "transparent")};

  &::after {
    box-sizing: border-box;
    width: 8px;
    height: 5px;
    border-color: ${(p) => p.theme.colors.mainSurface};
  }
`;

export const BookableStatusGroup = () => {
  const { bookableStatuses, toggleBookableStatus } = useBookableStatuses();
  const theme = useTheme();

  const options: { label: string; status: BookableStatus; color: string }[] = [
    { label: "Free", status: "free", color: theme.colors.status.free.text },
    {
      label: "Waitlist",
      status: "waitlist",
      color: theme.colors.status.waitlist.text,
    },
    // The status color for "full" is fainter than an unselected chip.
    { label: "Full", status: "full", color: theme.colors.secondary },
  ];

  return (
    <fieldset style={{ border: "none", margin: 0, padding: 0 }}>
      <legend style={{ padding: 0, width: "100%" }}>
        <FilterGroupHeader label="Status" />
      </legend>
      <ChipsRow>
        {options.map((option) => {
          const active = bookableStatuses.includes(option.status);
          return (
            <Chip
              key={option.status}
              type="button"
              $active={active}
              $color={option.color}
              onClick={() => toggleBookableStatus(option.status)}
              aria-pressed={active}
            >
              <ChipCheckBox $checked={active} aria-hidden />
              {option.label}
            </Chip>
          );
        })}
      </ChipsRow>
    </fieldset>
  );
};
