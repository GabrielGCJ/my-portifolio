import styled from "styled-components";

export const SliderComponentGlobalContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 3.5rem 0 4rem;
  overflow: hidden;
  background: #000;
  color: #fff;

  .projects-heading {
    position: relative;
    isolation: isolate;
    width: 100%;
    padding: 1.5rem 10vw 1.65rem;
    overflow: hidden;
    border-block: 1px solid rgba(255, 255, 255, .075);
    background:
      radial-gradient(ellipse at 14% 50%, rgba(0, 168, 121, .12), transparent 42%),
      linear-gradient(100deg, #171b18 0%, #101211 55%, #171717 100%);
  }

  .projects-heading::before {
    position: absolute;
    z-index: -1;
    top: -45%;
    right: 10%;
    width: 310px;
    height: 190%;
    border: 1px solid rgba(167, 240, 106, .08);
    border-radius: 50%;
    box-shadow: 0 0 0 24px rgba(167, 240, 106, .018), 0 0 0 48px rgba(167, 240, 106, .012);
    content: "";
    transform: rotate(-18deg);
  }

  .projects-heading::after {
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    height: 2px;
    background: linear-gradient(90deg, #a00011 0%, #60331c 24%, #00875f 68%, #a7f06a 100%);
    content: "";
    opacity: .8;
  }

  .projects-heading-inner {
    display: flex;
    width: min(100%, 1160px);
    align-items: flex-end;
    justify-content: space-between;
    gap: 1rem;
    margin: 0 auto;
  }

  .projects-heading-copy { display: grid; gap: .25rem; }

  .projects-heading-kicker {
    color: #75d9b1;
    font-size: .59rem;
    font-weight: 700;
    letter-spacing: .22em;
  }

  .projects-heading h1 {
    margin: 0;
    color: #f5f7f5;
    font-family: 'Protest Strike', sans-serif;
    font-size: clamp(2.65rem, 5.5vw, 4.5rem);
    font-weight: 400;
    letter-spacing: .015em;
    line-height: .98;
    text-shadow: 0 7px 28px rgba(0, 0, 0, .5);
  }

  .projects-heading-period { color: #a7f06a; }

  .projects-heading-count {
    display: inline-flex;
    align-items: center;
    gap: .6rem;
    margin-bottom: .35rem;
    padding: .45rem .8rem .45rem .55rem;
    border: 1px solid rgba(167, 240, 106, .22);
    border-radius: 100px;
    background: rgba(8, 16, 11, .6);
    color: #9aa89e;
    font-size: .66rem;
    letter-spacing: .04em;
    backdrop-filter: blur(8px);
  }

  .projects-heading-count strong {
    display: grid;
    width: 29px;
    height: 29px;
    place-items: center;
    border-radius: 50%;
    background: #a7f06a;
    color: #112017;
    font-size: .7rem;
  }

  .projects-copy {
    position: relative;
    width: min(80vw, 1160px);
    margin: .25rem auto .5rem;
    padding: .35rem 1.25rem .5rem 1.4rem;
    border-left: 2px solid #00a879;
  }

  .projects-copy::before {
    position: absolute;
    z-index: 0;
    top: 0;
    left: -2px;
    width: 2px;
    height: 100%;
    background: #a7f06a;
    box-shadow: 0 0 16px rgba(167, 240, 106, .6);
    content: "";
  }

  .projects-kicker {
    display: block;
    margin-bottom: .55rem;
    color: #70d7ad;
    font-size: .62rem;
    font-weight: 700;
    letter-spacing: .2em;
  }

  .projects-intro {
    display: flex;
    flex-direction: column;
    gap: .05em;
    margin: 0;
    color: #f2f5f2;
    font-family: 'Protest Strike', sans-serif;
    font-size: clamp(1.55rem, 3.1vw, 2.7rem);
    font-weight: 400;
    letter-spacing: .015em;
    line-height: 1.13;
    text-wrap: balance;
  }

  .projects-intro span:last-child {
    color: #a7f06a;
    text-shadow: 0 0 24px rgba(167, 240, 106, .15);
  }

  @media (max-width: 750px) {
    .projects-heading { padding: 1.35rem 9vw 1.5rem; }
    .projects-heading-kicker { font-size: .5rem; letter-spacing: .17em; }
    .projects-heading h1 { font-size: clamp(2.5rem, 10vw, 3.5rem); }
    .projects-heading-count { gap: .4rem; padding: .35rem .65rem .35rem .4rem; font-size: .58rem; }
    .projects-heading-count strong { width: 25px; height: 25px; }
    .projects-copy { width: 82vw; padding-left: 1rem; }
    .projects-kicker { font-size: .56rem; letter-spacing: .16em; }
    .projects-intro { font-size: clamp(1.45rem, 5.2vw, 2.1rem); }
  }
`;

export const SliderAndTextComponent = styled.div`
  display: flex;
  justify-content: center;
  padding: 0 0 1rem;

  .swiper {
    height: auto;
    padding: 0.65rem 0.35rem 3.5rem;
  }

  .swiper-slide { display: flex; height: auto; }
  .swiper-pagination { bottom: 0.75rem !important; }
  .swiper-pagination-bullet { width: 7px; height: 7px; background: #829087; opacity: .55; transition: width .2s, opacity .2s, background .2s; }
  .swiper-pagination-bullet-active { width: 22px; border-radius: 8px; background: #00a879; opacity: 1; }
`;

export const SliderComponentContainer = styled.div`
  position: relative;
  width: min(80vw, 1160px);

  @media (max-width: 750px) { width: 82vw; }
`;

export const SliderControls = styled.div`
  position: absolute;
  z-index: 5;
  inset: 0 -28px 3rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  pointer-events: none;

  button {
    display: grid;
    width: 52px;
    height: 52px;
    place-items: center;
    border: 1px solid rgba(167, 240, 106, .5);
    border-radius: 50%;
    background: rgba(13, 20, 15, .92);
    color: #c5f58c;
    box-shadow: 0 8px 25px rgba(0, 0, 0, .42), inset 0 0 0 4px rgba(167, 240, 106, .055);
    cursor: pointer;
    pointer-events: auto;
    backdrop-filter: blur(10px);
    transition: transform .2s ease, color .2s ease, background .2s ease, box-shadow .2s ease;
  }

  button:hover:not(.swiper-button-disabled) {
    transform: scale(1.08);
    background: #a7f06a;
    color: #102017;
    box-shadow: 0 0 26px rgba(167, 240, 106, .27);
  }

  button:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
  button.swiper-button-disabled { opacity: .38; cursor: default; }

  @media (max-width: 800px) { inset-inline: -18px; button { width: 44px; height: 44px; } }
  @media (max-width: 520px) { inset-inline: -13px; button { width: 38px; height: 38px; } }
`;

export const ProjectCard = styled.article<{ $featured: boolean }>`
  display: flex;
  width: 100%;
  height: 100%;
  min-height: 550px;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid ${({ $featured }) => $featured ? "rgba(0, 168, 121, .72)" : "#303a33"};
  border-radius: 17px;
  background: linear-gradient(155deg, #191e1b 0%, #101211 100%);
  box-shadow: 0 18px 45px rgba(0, 0, 0, .3);
  transition: transform .25s ease, border-color .25s ease, box-shadow .25s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: ${({ $featured }) => $featured ? "rgba(0, 168, 121, .95)" : "#4a6556"};
    box-shadow: 0 24px 55px rgba(0, 0, 0, .42);
  }

  @media (max-width: 520px) { min-height: 535px; }
`;

export const ProjectImage = styled.div`
  position: relative;
  flex: 0 0 215px;
  height: 215px;
  overflow: hidden;
  background: radial-gradient(ellipse at 50% 20%, #26372b 0%, #171d19 72%);

  img { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform .45s ease; }
  article:hover & img { transform: scale(1.045); }
  > span { position: absolute; top: 14px; left: 14px; padding: 7px 10px; border: 1px solid rgba(255,255,255,.18); border-radius: 100px; background: rgba(0, 119, 84, .92); color: white; font-size: .64rem; font-weight: 700; letter-spacing: .055em; text-transform: uppercase; backdrop-filter: blur(8px); }

  @media (max-width: 520px) { flex-basis: 190px; height: 190px; }
`;

export const ProjectContent = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  padding: 1.2rem 1.35rem 1.35rem;

  h2 { margin: .4rem 0 .6rem; color: #f5f7f5; font-size: 1.5rem; letter-spacing: -.025em; }
  p { display: -webkit-box; min-height: 5.3rem; margin: 0 0 1rem; overflow: hidden; color: #b9c2bc; font-size: .84rem; line-height: 1.6; -webkit-box-orient: vertical; -webkit-line-clamp: 4; }

  @media (max-width: 520px) { padding: 1.05rem 1.1rem 1.2rem; h2 { font-size: 1.35rem; } p { min-height: 5rem; font-size: .8rem; } }
`;

export const ProjectMeta = styled.span`
  color: #70d7ad;
  font-size: .64rem;
  font-weight: 700;
  letter-spacing: .105em;
  text-transform: uppercase;
`;

export const ProjectTags = styled.div`
  display: flex;
  min-height: 53px;
  flex-wrap: wrap;
  align-content: flex-start;
  gap: .4rem;
  margin: auto 0 1rem;

  span { padding: .34rem .62rem; border: 1px solid #36443a; border-radius: 100px; background: rgba(255,255,255,.025); color: #d4ddd6; font-size: .64rem; line-height: 1.15; white-space: nowrap; }
  .technology-more { border-color: rgba(0,168,121,.45); color: #78dcb3; }
`;

export const ProjectActions = styled.div`
  display: flex;
  width: 100%;
  min-height: 40px;
  flex-wrap: wrap;
  gap: .6rem;

  a { display: inline-flex; align-items: center; justify-content: center; gap: .55rem; min-height: 39px; padding: 0 .85rem; border: 1px solid #49534c; border-radius: 7px; color: #f4f6f4; font-size: .7rem; font-weight: 700; text-decoration: none; transition: background .2s, border-color .2s, transform .2s; }
  a:first-child { border-color: #00875f; background: #00875f; }
  a:hover { transform: translateY(-1px); border-color: #00a879; background: #006f4e; }
  a:focus-visible { outline: 2px solid #a7f06a; outline-offset: 3px; }
`;
