import styled from "styled-components";
import { CloseButton } from "../../theme/components/CloseButton";
import { useAppUpdate } from "../hooks/useAppUpdate";

const Wrapper = styled.div`
  position: fixed;
  left: 0;
  right: 0;
  bottom: calc(16px + env(safe-area-inset-bottom, 0px));
  /* Above the page, below the navbar and the filter and navigation drawers. */
  z-index: 1;
  box-sizing: border-box;
  width: calc(100% - 24px);
  max-width: 420px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 4px 6px 16px;
  background-color: ${(props) => props.theme.colors.mainSurface};
  color: ${(props) => props.theme.colors.main};
  border: 1px solid ${(props) => props.theme.borderColor};
  border-radius: ${(props) => props.theme.borderRadius};
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
`;

const Message = styled.p`
  flex: 1;
  font-size: 14px;
  font-weight: 500;
`;

const UpdateButton = styled.button`
  flex-shrink: 0;
  min-height: 40px;
  padding: 8px 16px;
  border: none;
  border-radius: ${(props) => props.theme.borderRadius};
  background-color: ${(props) => props.theme.colors.accent};
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: filter 0.15s;

  &:hover {
    filter: brightness(92%);
  }
`;

const DismissButton = styled(CloseButton).attrs({
  "aria-label": "Dismiss update",
})`
  flex-shrink: 0;
  width: 40px;
  height: 40px;

  &:before,
  &:after {
    height: 16px;
  }
`;

export const UpdateBanner = () => {
  const { hasUpdate, applyUpdate, dismissUpdate } = useAppUpdate();
  if (!hasUpdate) return null;

  return (
    <Wrapper>
      <Message role="status">A new version is available</Message>
      <UpdateButton type="button" onClick={applyUpdate}>
        Update
      </UpdateButton>
      <DismissButton onClick={dismissUpdate} />
    </Wrapper>
  );
};
