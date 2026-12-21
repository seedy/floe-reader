import Logo from "components/Logo";
import Screen from "components/Screen";
import Content from "components/Screen/Presentation/Content";
import Socials from "components/Socials";
import H2 from "components/Typography/H2";
import H3 from "components/Typography/H3";
import P from "components/Typography/P";
import SpanUnderline from "components/Typography/SpanUnderline";
import cn from "helpers/cn";
import logoShapeGreen from "public/logo-shape-green.svg";
import logoShapeLightGreen from "public/logo-shape-light-green.svg";
import logoShapeOrange from "public/logo-shape-orange.svg";
import logoShapeTeal from "public/logo-shape-teal.svg";
import presentationAudiovisuel from "public/presentation-audiovisuel.webp";
import presentationMoi from "public/presentation-moi.webp";

const ScreenPresentationMe = () => {
  return (
    <Screen className="flex flex-col gap-32">
      <div
        className={cn(
          "mx-5 lg:mx-10",
          "flex flex-col lg:grid lg:grid-cols-[auto_1fr]",
          "gap-x-10",
          "gap-y-16 lg:gap-y-32",
        )}
      >
        <Content
          title={
            <span className="relative">
              À propos de moi
              <Logo
                alt=""
                aria-hidden
                placeholder="empty"
                src={logoShapeTeal}
                className="absolute top-0 right-0 -translate-y-full pointer-events-none select-none"
              />
              <Logo
                alt=""
                aria-hidden
                placeholder="empty"
                src={logoShapeOrange}
                className="absolute bottom-0 left-0 translate-y-full rotate-180 pointer-events-none select-none"
              />
            </span>
          }
          src={presentationMoi}
          catcher={
            <div className="relative">
              <Logo
                alt=""
                aria-hidden
                placeholder="empty"
                src={logoShapeGreen}
                className="absolute top-0 left-0 -translate-y-full pointer-events-none select-none"
              />
              Si la vidéo est un vrai terrain de jeu, c&apos;est finalement{" "}
              <SpanUnderline variant="secondary">
                la photo qui m&apos;a conquise
              </SpanUnderline>
              <Logo
                alt=""
                aria-hidden
                placeholder="empty"
                src={logoShapeOrange}
                className="absolute bottom-0 right-0 -translate-x-full translate-y-full pointer-events-none select-none"
              />
            </div>
          }
          summary={[
            <H3 key={1} className="mb-2 mt-6 relative">
              Il était une fois : voyage initiatique et{" "}
              <SpanUnderline>reconversion</SpanUnderline>
              <Logo
                alt=""
                aria-hidden
                placeholder="empty"
                src={logoShapeTeal}
                className="absolute bottom-0 left-0 translate-y-full rotate-90 pointer-events-none select-none"
              />
            </H3>,
            <P key={2}>
              Après deux ans comme attachée commerciale, j&apos;ai quitté la
              France pour un voyage initiatique au Québec !
            </P>,
            <P key={3}>
              De retour en France, j&apos;avais besoin d&apos;un nouveau départ.
              C&apos;est à ce moment-là que j&apos;ai entamé ma reconversion.
            </P>,
            <H3 key={4} className="mb-2 mt-6">
              Du son à l&apos;image
            </H3>,
            <P key={5}>
              Tout a commencé avec des projets de podcast. J&apos;ai ensuite
              développé mes compétences en vidéo et en photo.
            </P>,
            <P key={6} className="relative">
              Aujourd&apos;hui, je propose des séances photo aux professionnels
              comme aux particuliers.
              <Logo
                alt=""
                aria-hidden
                placeholder="empty"
                src={logoShapeLightGreen}
                className="absolute bottom-0 right-0 translate-y-full pointer-events-none select-none"
              />
            </P>,
          ]}
          alt="Si la vidéo est un vrai terrain de jeu, c'est finalement la photo qui m'a conquise"
        >
          <H3 className="mb-2 mt-6 relative">
            Il était une fois : voyage initiatique et{" "}
            <SpanUnderline>reconversion</SpanUnderline>
            <Logo
              alt=""
              aria-hidden
              placeholder="empty"
              src={logoShapeTeal}
              className="absolute bottom-0 left-0 translate-y-full rotate-90 pointer-events-none select-none"
            />
          </H3>
          <P>
            Après deux ans comme attachée commerciale dans
            l&apos;agroalimentaire, j&apos;ai quitté la France pour un voyage
            initiatique au Québec, comme j&apos;en avais toujours rêvé !
          </P>
          <P>
            Et quel voyage !
            <br />
            J&apos;ai aménagé un van pour sillonner le Québec, puis le reste du
            Canada.
            <br />
            J&apos;y ai fait de nombreuses rencontres, qui m&apos;ont beaucoup
            appris sur moi-même et m&apos;ont aidée à dépasser mes limites.
          </P>
          <P>
            De retour en France, j&apos;avais besoin d&apos;un nouveau départ.
            C&apos;est à ce moment-là que j&apos;ai entamé ma reconversion.
          </P>
          <P>
            J&apos;ai investi dans un appareil photo hybride, mon Fujifilm
            X-S10, qui me suit partout depuis.
            <br />
            J&apos;ai toujours adoré les photos qui suscitent l&apos;émotion !
          </P>
          <H3 className="mb-2 mt-6 flex self-center relative">
            Mon parcours
            <Logo
              alt=""
              aria-hidden
              placeholder="empty"
              src={logoShapeGreen}
              className="absolute top-0 right-0 -translate-y-full pointer-events-none select-none"
            />
            <Logo
              alt=""
              aria-hidden
              placeholder="empty"
              src={logoShapeOrange}
              className="absolute bottom-0 left-0 translate-y-full pointer-events-none select-none"
            />
          </H3>
          <P>
            Tout a commencé avec des projets de podcast : il m&apos;a vite fallu
            m&apos;équiper pour la prise de son.
            <br />
            J&apos;ai fait mon premier enregistrement avec mon tout premier
            micro. Une amie m&apos;y racontait l&apos;un des voyages les plus
            fous de sa vie : sa première navigation, à bord d&apos;un voilier en
            partance pour l&apos;Antarctique.
          </P>
          <P>
            Au fil des podcasts, j&apos;ai pris conscience que j&apos;avais
            envie de réaliser des interviews.
            <br />
            J&apos;ai alors associé un micro à mon appareil hybride.
            J&apos;étais fin prête !
          </P>
          <H3 className="mb-2 mt-6">Du son à l&apos;image</H3>
          <P>
            J&apos;ai ensuite développé mes compétences en vidéo et en photo.
            <br />
            J&apos;ai eu la chance de réaliser des vidéos corporate pour des
            entreprises, et des vidéos de présentation pour des artisans et des
            agriculteurs. Ce sont des projets qui me tenaient particulièrement à
            cœur.
          </P>
          <P>
            <span className="font-bold relative">
              Si la vidéo est un vrai terrain de jeu, c&apos;est finalement la
              photo qui m&apos;a conquise.
              <Logo
                alt=""
                aria-hidden
                placeholder="empty"
                src={logoShapeLightGreen}
                className="absolute bottom-0 right-0 translate-x-full rotate-90 pointer-events-none select-none"
              />
            </span>
            <br />
            Aujourd&apos;hui, je propose des séances photo aux professionnels
            comme aux particuliers. En parallèle, je mène des projets personnels
            qui me permettent de repousser mes limites et de développer ma
            créativité.
          </P>
        </Content>
        <Content
          title={
            <span className="relative">
              <Logo
                alt=""
                aria-hidden
                placeholder="empty"
                src={logoShapeTeal}
                className="absolute top-0 left-0 -translate-y-full rotate-270 pointer-events-none select-none"
              />
              <Logo
                alt=""
                aria-hidden
                placeholder="empty"
                src={logoShapeGreen}
                className="absolute top-0 right-0 -translate-y-full rotate-180 pointer-events-none select-none"
              />
              Un nouveau départ
            </span>
          }
          summary={[
            <P key={1} className="relative">
              En mars 2026, j&apos;ai quitté la région lyonnaise pour me
              rapprocher des Pyrénées. Installée à Siradan, dans la Barousse
              commingeoise, je vis ce nouveau chapitre avec joie et curiosité.
              <Logo
                alt=""
                aria-hidden
                placeholder="empty"
                src={logoShapeLightGreen}
                className="absolute top-0 right-0 -translate-y-full rotate-270 pointer-events-none select-none"
              />
            </P>,
            <H3 key={2} className="mb-2 mt-6 relative flex self-center">
              Une thérapie libératrice
              <Logo
                alt=""
                aria-hidden
                placeholder="empty"
                src={logoShapeGreen}
                className="absolute bottom-0 left-0 translate-y-full rotate-180 pointer-events-none select-none"
              />
              <Logo
                alt=""
                aria-hidden
                placeholder="empty"
                src={logoShapeLightGreen}
                className="absolute bottom-0 right-0 translate-y-full rotate-180 pointer-events-none select-none"
              />
            </H3>,
            <P key={3}>
              J&apos;ai moi-même suivi plusieurs formes de thérapie. C&apos;est
              ce cheminement qui m&apos;a amenée à m&apos;intéresser de près à
              la photo-thérapie.
            </P>,
            <P key={4}>
              Je me suis ensuite formée auprès d&apos;Élodie Sueur-Monsenert, et
              je continue d&apos;apprendre.
            </P>,
            <P key={5}>
              J&apos;ai aussi créé de A à Z une exposition photo autour du
              handicap, qui met en lumière les travailleurs et travailleuses de
              l&apos;ESAT Les Ateliers du Comminges.<br/>Elle est disponible à la
              location.
            </P>,
          ]}
          catcher={
            <div className="relative">
              Je veux accompagner à mon tour celles et ceux qui souhaitent{" "}
              <SpanUnderline variant="secondary">
                avancer plus librement
              </SpanUnderline>{" "}
              malgré leurs blessures
              <Logo
                alt=""
                aria-hidden
                placeholder="empty"
                src={logoShapeOrange}
                className="absolute bottom-0 left-0 translate-y-full pointer-events-none select-none"
              />
            </div>
          }
          src={presentationAudiovisuel}
          alt="Je veux accompagner à mon tour celles et ceux qui souhaitent avancer plus librement malgré leurs blessures"
        >
          <P className="relative">
            <Logo
              alt=""
              aria-hidden
              placeholder="empty"
              src={logoShapeLightGreen}
              className="absolute top-0 left-0 -translate-y-full rotate-135 pointer-events-none select-none"
            />
            En mars 2026, j&apos;ai quitté la région lyonnaise pour me
            rapprocher des Pyrénées. Cette terre me fascine par ses montagnes,
            sa vie rurale et locale si accueillante, et sa proximité avec
            l&apos;océan.
            <br />
            Installée à Siradan, dans la Barousse commingeoise, je vis ce
            nouveau chapitre avec joie et curiosité.
          </P>
          <P>
            En plus de mon travail de photographe, j&apos;ai eu envie de
            développer d&apos;autres compétences, toujours en lien avec
            l&apos;image.
          </P>
          <H3 className="mb-2 mt-6 flex self-center relative">
            Une thérapie libératrice
            <Logo
              alt=""
              aria-hidden
              placeholder="empty"
              src={logoShapeGreen}
              className="absolute top-0 left-0 -translate-y-full -translate-x-full rotate-90 pointer-events-none select-none"
            />
            <Logo
              alt=""
              aria-hidden
              placeholder="empty"
              src={logoShapeLightGreen}
              className="absolute bottom-0 right-0 translate-x-full rotate-270 pointer-events-none select-none"
            />
          </H3>
          <P>
            Une photo prise lors d&apos;une séance raconte un moment de vie :
            une phase, un passage, une humeur. Mais j&apos;ai découvert
            qu&apos;elle pouvait révéler bien plus. Elle peut refléter qui nous
            avons été et qui nous sommes aujourd&apos;hui, avec nos blessures et
            nos traumatismes passés.
          </P>
          <P>
            J&apos;ai moi-même suivi plusieurs formes de thérapie, et je
            continue, pour mieux me comprendre, me connaître et m&apos;aimer.
            C&apos;est ce cheminement qui m&apos;a amenée à m&apos;intéresser de
            près à la photo-thérapie.
          </P>
          <P>
            Je me suis tournée vers Élodie Sueur-Monsenert pour explorer cette
            part de moi que je ne comprenais pas. Elle me pesait au quotidien,
            sans que je parvienne à la saisir. Qu&apos;est-ce qui
            m&apos;empêchait vraiment d&apos;avancer sereinement ?
            <br />
            En mettant le doigt sur des blessures liées à mon enfance, j&apos;ai
            pu reprendre mon chemin vers des jours plus apaisés.
          </P>
          <P>
            Je me suis ensuite formée auprès d&apos;Élodie, et je continue
            d&apos;apprendre.{" "}
            <span className="font-bold">
              Je veux accompagner à mon tour celles et ceux qui, comme moi,
              souhaitent avancer plus librement malgré leurs blessures.
            </span>
          </P>
          <P className="relative">
            Mon installation dans le Comminges et mon intérêt pour la
            photo-thérapie m&apos;ont aussi offert une belle chance : créer de A
            à Z une exposition photo autour du handicap. Elle met en lumière les
            travailleurs et travailleuses de l&apos;ESAT (Établissement ou
            service d&apos;accompagnement par le travail) Les Ateliers du
            Comminges, à Saint-Gaudens.<br/>L&apos;exposition est disponible à la
            location, pour être vue par le plus grand nombre.
            <Logo
              alt=""
              aria-hidden
              placeholder="empty"
              src={logoShapeOrange}
              className="absolute bottom-0 left-0 translate-y-full pointer-events-none select-none"
            />
          </P>
        </Content>
      </div>
      <div className="flex grow flex-col items-center gap-2.5 text-center p-6 border-y border-primary">
        <H2>Rejoins mes réseaux pour suivre mes actualités</H2>
        <Socials />
      </div>
    </Screen>
  );
};

export default ScreenPresentationMe;
