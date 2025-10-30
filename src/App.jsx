import styled from "styled-components";
import ProfileCard from "./components/ProfileCard";

const Wrapper = styled.main`
  display: grid;
  place-items: center;
  height: 100%;
  padding: 1rem;

  /* fundo pontual como no design */
  background: var(--bg, #141414);
`;

export default function App() {
  return (
    <Wrapper>
      <ProfileCard />
    </Wrapper>
  );
}
