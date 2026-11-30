import styled from "styled-components";

export const SliderComponentGlobalContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 3rem 0 3.5rem;
  overflow: hidden;
  background: #000;
  color: #fff;

  h1 {
    margin: 0;
    padding: 0.35rem 10vw;
    background: #1d1d1d;
    border-top: 3px solid rgba(160, 0, 17, 0.9);
    border-bottom: 3px solid rgb(0, 135, 95);
    font-family: ${({ theme }) => theme.fonts.roboto};
    font-size: 2rem;
  }

  .projects-intro {
    max-width: 80vw;
    margin: 0 auto;
    color: #bdbdbd;
    font-size: 0.95rem;
    align-self: flex-start;
  }
`;

export const SliderAndTextComponent = styled.div`
  display: flex;
  justify-content: center;
  padding: 0 0 1.5rem;

  .swiper { padding: 0.5rem 0 3rem; }
  .swiper-button-next, .swiper-button-prev { color: #00a879; }
  .swiper-pagination-bullet { background: #fff; opacity: 0.55; }
  .swiper-pagination-bullet-active { background: #00a879; opacity: 1; }
`;

export const SliderComponentContainer = styled.div`
  width: min(80vw, 1160px);

  @media (max-width: 750px) { width: 82vw; }
`;

export const ProjectCard = styled.article<{ $featured: boolean }>`
  height: 100%;
  min-height: 520px;
  overflow: hidden;
  border: 1px solid ${({ $featured }) => $featured ? "rgba(0, 168, 121, .72)" : "#333"};
  border-radius: 14px;
  background: #151515;
  box-shadow: 0 16px 40px rgba(0, 0, 0, .25);
  display: flex;
  flex-direction: column;
`;

export const ProjectImage = styled.div`
  height: 220px;
  position: relative;
  overflow: hidden;
  background: #26221e;

  img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .35s ease; }
  article:hover & img { transform: scale(1.035); }
  > span { position: absolute; top: 14px; left: 14px; padding: 7px 10px; border-radius: 100px; background: #00875f; color: white; font-size: .68rem; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; }
`;

export const ProjectContent = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  padding: 1.35rem 1.4rem 1.45rem;

  h2 { margin: .35rem 0 .65rem; font-size: 1.55rem; }
  p { min-height: 5rem; margin: 0 0 1.15rem; color: #c7c7c7; font-size: .88rem; line-height: 1.65; }
`;

export const ProjectMeta = styled.span`
  color: #52c6a2;
  font-size: .68rem;
  font-weight: 700;
  letter-spacing: .11em;
  text-transform: uppercase;
`;

export const ProjectTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: .45rem;
  margin: auto 0 1.15rem;

  span { padding: .35rem .65rem; border: 1px solid #414141; border-radius: 100px; color: #ddd; font-size: .68rem; }
`;

export const ProjectActions = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  gap: .65rem;

  a { display: inline-flex; align-items: center; gap: .65rem; padding: .75rem .9rem; border: 1px solid #555; border-radius: 6px; color: white; font-size: .76rem; font-weight: 700; text-decoration: none; transition: background .2s, border-color .2s; }
  a:first-child { border-color: #00875f; background: #00875f; }
  a:hover { border-color: #00a879; background: #006f4e; }
`;
