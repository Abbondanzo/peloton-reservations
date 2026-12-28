import * as Sentry from "@sentry/react";
import { memo, useCallback, useMemo } from "react";
import styled, { css } from "styled-components";
import { useAppSelector } from "../../store/hooks/useStore";
import { mediaMobile } from "../../theme/constants/queries";
import { getLocalTime } from "../operators/getLocalTime";
import { selectStudio } from "../selectors/selectStudio";
import type { Class } from "../types/Class";
import { DisciplineIcon } from "./DisciplineIcon";
import { InstructorIcon } from "./InstructorIcon";

type BookStatus = "free" | "waitlist" | "full";

const STATUS_CONFIG: Record<BookStatus, { label: string }> = {
  free: { label: "Book" },
  waitlist: { label: "Waitlist" },
  full: { label: "Full" },
};

interface StatusProps {
  $status: BookStatus;
  $interactive: boolean;
}

const ItemAnchor = styled.a<StatusProps>`
  display: flex;
  align-items: center;
  gap: 14px;
  text-decoration: none;
  color: inherit;
  background-color: ${(p) => p.theme.colors.mainSurface};
  border: 1px solid ${(p) => p.theme.borderColor};
  border-left: 4px solid
    ${(p) =>
      p.$status === "free"
        ? p.theme.colors.status.free.text
        : p.$status === "waitlist"
          ? p.theme.colors.status.waitlist.text
          : p.theme.colors.status.full.text};
  border-radius: ${(p) => p.theme.borderRadius};
  padding: 14px 18px;
  transition: box-shadow 0.15s;
  opacity: ${(p) => (p.$interactive ? 1 : 0.55)};

  ${(p) =>
    p.$interactive &&
    css`
      cursor: pointer;
      &:hover {
        box-shadow: rgba(0, 0, 0, 0.06) 0px 2px 12px;
      }
    `}

  ${(p) =>
    !p.$interactive &&
    css`
      pointer-events: none;
    `}

  ${mediaMobile`
    padding: 10px 12px;
    gap: 10px;
  `}
`;

const TimeColumn = styled.div`
  flex-shrink: 0;
  width: 84px;
  ${mediaMobile`
    width: 70px;
  `}
`;

const TimeText = styled.div`
  font-weight: 600;
  font-size: 16px;
  color: ${(p) => p.theme.colors.main};
  white-space: nowrap;
  ${mediaMobile`
    font-size: 13px;
  `}
`;

const DurationText = styled.div`
  font-size: 13px;
  color: ${(p) => p.theme.colors.secondary};
  margin-top: 2px;
  ${mediaMobile`
    font-size: 11px;
  `}
`;

const IconsColumn = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  ${mediaMobile`
    display: none;
  `}
`;

const Meta = styled.div`
  flex: 1;
  min-width: 0;
  overflow: hidden;
`;

const ClassName = styled.div`
  font-size: 16px;
  font-weight: 500;
  color: ${(p) => p.theme.colors.main};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  ${mediaMobile`
    font-size: 13px;
  `}
`;

const DOT_SPACE = 14;

/**
 * Items wrap onto their own line when they don't fit side by side. Each leads
 * with a dot. The negative margin pushes a dot that starts a line outside Meta,
 * which clips it.
 */
const ClassSubtitle = styled.div`
  display: flex;
  flex-wrap: wrap;
  row-gap: 2px;
  font-size: 14px;
  color: ${(p) => p.theme.colors.secondary};
  margin: 3px 0 0 -${DOT_SPACE}px;
  ${mediaMobile`
    font-size: 12px;
  `}
`;

const SubtitleItem = styled.div`
  display: flex;
  align-items: center;
  max-width: 100%;
  box-sizing: border-box;
  white-space: nowrap;

  &::before {
    content: "·";
    flex-shrink: 0;
    width: ${DOT_SPACE}px;
    text-align: center;
  }
`;

const SubtitleText = styled.span`
  overflow: hidden;
  text-overflow: ellipsis;
`;

const MobileDisciplineIcon = styled.div`
  display: none;
  margin-left: 6px;
  ${mediaMobile`
    display: flex;
    align-items: center;
  `}
`;

const ActionButton = styled.button<{ $status: BookStatus }>`
  flex-shrink: 0;
  border: 1px solid
    ${(p) =>
      p.$status === "free"
        ? p.theme.colors.accent
        : p.$status === "waitlist"
          ? p.theme.colors.status.waitlist.text
          : p.theme.colors.status.full.text};
  border-radius: ${(p) => p.theme.borderRadius};
  background-color: ${(p) =>
    p.$status === "free" ? p.theme.colors.accent : "transparent"};
  color: ${(p) =>
    p.$status === "free"
      ? "#fff"
      : p.$status === "waitlist"
        ? p.theme.colors.status.waitlist.text
        : p.theme.colors.status.full.text};
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  padding: 7px 18px;
  cursor: ${(p) => (p.$status === "full" ? "default" : "pointer")};
  white-space: nowrap;
  transition: filter 0.1s;

  &:hover:not(:disabled) {
    filter: ${(p) => (p.$status === "free" ? "brightness(94%)" : "none")};
  }

  ${mediaMobile`
    font-size: 12px;
    padding: 5px 10px;
  `}
`;

interface Props {
  clazz: Class;
}

export const ClassListItem = memo(({ clazz }: Props) => {
  const studio = useAppSelector(selectStudio);
  const status = clazz.status as BookStatus;
  const interactive = status === "free" || status === "waitlist";

  const reservationUrl = useMemo(() => {
    if (!clazz.customerUrl) {
      Sentry.captureMessage("Missing customer URL", { extra: { clazz } });
      return "";
    }
    return new URL(clazz.customerUrl, "https://schedule.studio.onepeloton.com")
      .href;
  }, [clazz]);

  // In PWA standalone mode, target="_blank" is intercepted by the PWA window
  // on iOS. Using window.open() from a click handler reliably opens the system
  // browser instead.
  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (!reservationUrl) return;
      e.preventDefault();
      window.open(reservationUrl, "_blank", "noopener,noreferrer");
    },
    [reservationUrl]
  );

  const time = useMemo(() => {
    return getLocalTime(clazz.start, studio?.timezone);
  }, [clazz.start, studio?.timezone]);

  const config = STATUS_CONFIG[status] ?? STATUS_CONFIG.full;

  return (
    <ItemAnchor
      $status={status}
      $interactive={interactive}
      href={reservationUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      aria-label={`${config.label} ${clazz.name} at ${time}`}
    >
      <TimeColumn>
        <TimeText>{time}</TimeText>
        <DurationText>{clazz.duration / 60} min</DurationText>
      </TimeColumn>

      <IconsColumn>
        <InstructorIcon instructor={clazz.instructor} size={44} />
        <DisciplineIcon discipline={clazz.discipline} size={36} />
      </IconsColumn>

      <Meta>
        <ClassName>{clazz.name}</ClassName>
        <ClassSubtitle>
          <SubtitleItem>
            <SubtitleText>{clazz.instructor.name}</SubtitleText>
          </SubtitleItem>
          <SubtitleItem>
            <SubtitleText>{clazz.discipline.name}</SubtitleText>
            <MobileDisciplineIcon>
              <DisciplineIcon discipline={clazz.discipline} size={20} />
            </MobileDisciplineIcon>
          </SubtitleItem>
        </ClassSubtitle>
      </Meta>

      <ActionButton $status={status} disabled={!interactive} tabIndex={-1}>
        {config.label}
      </ActionButton>
    </ItemAnchor>
  );
});
