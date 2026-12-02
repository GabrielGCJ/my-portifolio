import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y } from "swiper/modules";
import "swiper/css/pagination";
import "swiper/css";
import { CaretLeft, CaretRight } from "phosphor-react";

import {
  ProjectCard,
  ProjectImage,
  ProjectContent,
  ProjectMeta,
  ProjectTags,
  ProjectActions,
  SliderComponentContainer,
  SliderAndTextComponent,
  SliderComponentGlobalContainer,
  SliderControls,
} from "./styles";
import { usePortfolio } from "../../hooks/usePortfolio";

type Project = {
  name: string;
  category: string;
  image: string;
  imageAlt: string;
  descriptionPt: string;
  descriptionEn: string;
  technologies: string[];
  demo?: string;
  repository: string;
  featured?: boolean;
};

const projects: Project[] = [
  {
    name: "FinanceFlow",
    category: "Aplicação web · Finanças pessoais",
    image: "/projects/finance-flow.svg",
    imageAlt: "Painel financeiro FinanceFlow com resumo de receitas, despesas e gráficos",
    descriptionPt: "Aplicação para organizar as finanças pessoais em um só lugar. Reúne dashboard, gestão de receitas e despesas, categorias, orçamentos e relatórios com comparativos por período, gráficos e detalhamento de movimentações.",
    descriptionEn: "An application for managing personal finances in one place. It brings together a dashboard, income and expense management, categories, budgets, and reports with period comparisons, charts, and transaction details.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Recharts", "date-fns", "Zod", "React Hook Form", "React Router", "Vitest"],
    demo: "https://finance-flow-demo.surge.sh/",
    repository: "https://github.com/GabrielGCJ/finance-flow",
  },
  {
    name: "Don Burguer",
    category: "E-commerce · Gastronomia",
    image: "/projects/don-burguer.jpg",
    imageAlt: "Página do Don Burguer com fotografia de hambúrguer artesanal",
    descriptionPt: "Site de hamburgueria com cardápio de lanches, acompanhamentos e bebidas. O carrinho permite adicionar produtos, ajustar quantidades e acompanhar o subtotal, mantendo o pedido salvo no navegador.",
    descriptionEn: "A burger restaurant website with a menu of burgers, sides, and drinks. Its cart lets customers add products, adjust quantities, and track the subtotal, with the order saved in the browser.",
    technologies: ["React", "TypeScript", "Vite", "CSS"],
    demo: "https://don-burguer-demo.surge.sh/",
    repository: "https://github.com/GabrielGCJ/don_burguer",
    featured: true,
  },
  {
    name: "Coffee Delivery",
    category: "E-commerce · Café",
    image: "https://github.com/GabrielGCJ/d-02-react-js-rocketseat-coffee-delivery/assets/91347602/deaa5363-4397-4a03-82e2-66b8974336d6",
    imageAlt: "Interface do projeto Coffee Delivery",
    descriptionPt: "Experiência de pedido de café com seleção de produtos, carrinho e fluxo de entrega.",
    descriptionEn: "A coffee ordering experience with product selection, a cart, and a delivery flow.",
    technologies: ["React", "TypeScript"],
    demo: "https://coffee-delivery.surge.sh/",
    repository: "https://github.com/GabrielGCJ/d-02-react-js-rocketseat-coffee-delivery",
  },
  {
    name: "GitHub Blog",
    category: "Aplicação web · API",
    image: "https://github.com/GabrielGCJ/d-03-react-js-ts-rocketseat-git-hub-blog/assets/91347602/292b40e4-667a-4958-b00d-d5da2c697a96",
    imageAlt: "Interface do projeto GitHub Blog",
    descriptionPt: "Blog integrado à API do GitHub para consultar perfil e exibir conteúdos em uma página de leitura.",
    descriptionEn: "A blog connected to the GitHub API to look up a profile and display content in a reading view.",
    technologies: ["React", "TypeScript", "GitHub API"],
    repository: "https://github.com/GabrielGCJ/d-03-react-js-ts-rocketseat-git-hub-blog",
  },
  {
    name: "Ignite Timer",
    category: "Produtividade · Timer",
    image: "https://github.com/GabrielGCJ/ignite-02-timer/assets/91347602/7d171ff9-87ba-4ba9-8d56-e039498c5a89",
    imageAlt: "Interface do projeto Ignite Timer",
    descriptionPt: "Temporizador para organizar ciclos de foco e acompanhar tarefas em andamento.",
    descriptionEn: "A timer for organizing focus cycles and tracking ongoing tasks.",
    technologies: ["React", "TypeScript"],
    demo: "https://gb-project-timer.surge.sh/",
    repository: "https://github.com/GabrielGCJ/ignite-02-timer",
  },
  {
    name: "To-do List",
    category: "Produtividade · Organização",
    image: "https://github.com/GabrielGCJ/desafio-01-react-js-rocketseat/assets/91347602/96cad20c-8c79-4fb0-b372-9a8b0031e496",
    imageAlt: "Interface do projeto To-do List",
    descriptionPt: "Lista de tarefas para criar atividades, acompanhar o que já foi concluído e manter a rotina organizada.",
    descriptionEn: "A task list for adding activities, tracking completed work, and keeping a routine organized.",
    technologies: ["React", "TypeScript"],
    demo: "https://gb-todo-list.surge.sh/",
    repository: "https://github.com/GabrielGCJ/desafio-01-react-js-rocketseat",
  },
];

export const SliderComponent = () => {
  const { language } = usePortfolio();
  const isPortuguese = language === "portuguese";

  return (
    <SliderComponentGlobalContainer>
      <div className="projects-heading">
        <div className="projects-heading-inner">
          <div className="projects-heading-copy">
            <span className="projects-heading-kicker">{isPortuguese ? "PORTFÓLIO · TRABALHOS SELECIONADOS" : "PORTFOLIO · SELECTED WORK"}</span>
            <h1>{isPortuguese ? "Projetos" : "Projects"}<span className="projects-heading-period">.</span></h1>
          </div>
          <span className="projects-heading-count"><strong>{String(projects.length).padStart(2, "0")}</strong><span>{isPortuguese ? "projetos" : "projects"}</span></span>
        </div>
      </div>
      <div className="projects-copy">
        <span className="projects-kicker">{isPortuguese ? "DO CONCEITO À EXPERIÊNCIA" : "FROM CONCEPT TO EXPERIENCE"}</span>
        <p className="projects-intro">
          {isPortuguese ? <><span>Ideias que saíram do papel,</span><span>da interface ao funcionamento.</span></> : <><span>Ideas brought to life,</span><span>from interface to implementation.</span></>}
        </p>
      </div>
      <SliderAndTextComponent>
        <SliderComponentContainer>
          <Swiper
            modules={[Navigation, Pagination, A11y]}
            spaceBetween={20}
            slidesPerView={1}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 1.25, spaceBetween: 20 },
              900: { slidesPerView: 2, spaceBetween: 24 },
              1250: { slidesPerView: 2.25, spaceBetween: 28 },
            }}
            navigation={{ prevEl: ".projects-swiper-prev", nextEl: ".projects-swiper-next" }}
          >
            {projects.map((project) => (
              <SwiperSlide key={project.name}>
                <ProjectCard $featured={Boolean(project.featured)}>
                  <ProjectImage>
                    <img src={project.image} alt={project.imageAlt} loading="lazy" />
                    {project.featured && <span>{isPortuguese ? "Projeto em destaque" : "Featured project"}</span>}
                  </ProjectImage>
                  <ProjectContent>
                    <ProjectMeta>{project.category}</ProjectMeta>
                    <h2>{project.name}</h2>
                    <p>{isPortuguese ? project.descriptionPt : project.descriptionEn}</p>
                    <ProjectTags aria-label={isPortuguese ? "Tecnologias" : "Technologies"}>
                      {project.technologies.slice(0, 6).map((technology) => <span key={technology}>{technology}</span>)}
                      {project.technologies.length > 6 && <span className="technology-more">+{project.technologies.length - 6}</span>}
                    </ProjectTags>
                    <ProjectActions>
                      {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">{isPortuguese ? "Ver projeto" : "Live demo"}<span aria-hidden="true">↗</span></a>}
                      <a href={project.repository} target="_blank" rel="noreferrer">{isPortuguese ? "Código no GitHub" : "Source code"}<span aria-hidden="true">↗</span></a>
                    </ProjectActions>
                  </ProjectContent>
                </ProjectCard>
              </SwiperSlide>
            ))}
          </Swiper>
          <SliderControls aria-label={isPortuguese ? "Navegação dos projetos" : "Project navigation"}>
            <button className="projects-swiper-prev" type="button" aria-label={isPortuguese ? "Projeto anterior" : "Previous project"}><CaretLeft size={23} weight="bold" /></button>
            <button className="projects-swiper-next" type="button" aria-label={isPortuguese ? "Próximo projeto" : "Next project"}><CaretRight size={23} weight="bold" /></button>
          </SliderControls>
        </SliderComponentContainer>
      </SliderAndTextComponent>
    </SliderComponentGlobalContainer>
  );
};

