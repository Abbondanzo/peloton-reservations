import type { Ref } from "react";
import styled, { keyframes } from "styled-components";
import { mediaMobile } from "../../theme/constants/queries";
import { SETTLE_TRANSITION } from "../hooks/useSwipeToRefresh";

const SIZE = 28;

/**
 * The ring's arcs. While pulling, they fan out to `angle`, which is where each
 * one sits on the first frame of the spin given its `delay`, so letting go
 * carries straight on into the animation.
 */
const ARCS = [
  { delay: -0.45, angle: 96 },
  { delay: -0.3, angle: 38 },
  { delay: -0.15, angle: 8 },
];

const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const Ring = styled.div`
  position: relative;
  width: ${SIZE}px;
  height: ${SIZE}px;
  transform: rotate(calc(var(--pull-progress) * 360deg));
`;

const Arc = styled.div<{ $angle: number; $delay: number }>`
  box-sizing: border-box;
  position: absolute;
  inset: 0;
  border: 4px solid transparent;
  border-top-color: ${(p) => p.theme.colors.accent};
  border-radius: 50%;
  transform: rotate(calc(var(--pull-progress) * ${(p) => p.$angle}deg));
  animation-delay: ${(p) => p.$delay}s;
`;

/**
 * Sits in the middle of the gap that opens between the navbar and the content.
 * useSwipeToRefresh drives it through the --pull-* properties.
 */
const Wrapper = styled.div`
  --pull-offset: 0px;
  --pull-progress: 0;

  position: absolute;
  top: 10px;
  left: 50%;
  margin: -${SIZE / 2}px 0 0 -${SIZE / 2}px;
  pointer-events: none;
  opacity: calc(var(--pull-progress) * 2);
  transform: translateY(calc(var(--pull-offset) / 2))
    scale(calc(0.6 + var(--pull-progress) * 0.4));

  ${mediaMobile`
    top: 6px;
  `}

  &[data-settling],
  &[data-settling] ${Ring}, &[data-settling] ${Arc} {
    transition:
      transform ${SETTLE_TRANSITION},
      opacity ${SETTLE_TRANSITION};
  }

  &[data-spinning] ${Ring} {
    transform: none;
    transition: none;
  }

  &[data-spinning] ${Arc} {
    animation-name: ${spin};
    animation-duration: 1.2s;
    animation-timing-function: cubic-bezier(0.5, 0, 0.5, 1);
    animation-iteration-count: infinite;
  }
`;

interface Props {
  ref: Ref<HTMLDivElement>;
}

export const RefreshSpinner = ({ ref }: Props) => (
  <Wrapper ref={ref} aria-hidden="true">
    <Ring>
      {ARCS.map(({ angle, delay }) => (
        <Arc key={angle} $angle={angle} $delay={delay} />
      ))}
    </Ring>
  </Wrapper>
);
