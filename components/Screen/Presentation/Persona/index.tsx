import ButtonLink from "components/Button/Link";
import Logo from "components/Logo";
import Screen from "components/Screen";
import Content from "components/Screen/Presentation/Content";
import SlotTrack from "components/Slot/Track";
import Socials from "components/Socials";
import H3 from "components/Typography/H3";
import P from "components/Typography/P";
import SpanUnderline from "components/Typography/SpanUnderline";
import { EMAIL, ZCAL_MONTAGE, ZCAL_PHOTO, ZCAL_VIDEO } from "constants/links";
import cn from "helpers/cn";
import logoShapeGreen from "public/logo-shape-green.svg";
import logoShapeLightGreen from "public/logo-shape-light-green.svg";
import logoShapeOrange from "public/logo-shape-orange.svg";
import logoShapeTeal from "public/logo-shape-teal.svg";
import presentationMontage from "public/presentation-montage.webp";
import presentationPhoto from "public/presentation-photo.webp";
import presentationTournage from "public/presentation-tournage.webp";

// CONSTANTS
const PRESENTATION_SOCIAL_SOURCES = {
  instagram: true,
  linkedin: false,
  portfolio: true,
  youtube: false,
};

const ScreenPresentationPersona = () => {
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
              Un tournage sur-mesure pour les spots vidéo de ton entreprise
              <Logo
                alt=""
                aria-hidden
                placeholder="empty"
                src={logoShapeGreen}
                className="absolute top-0 left-0 translate-y-full pointer-events-none select-none"
              />
            </span>
          }
          summary={[
            <P key={1} className="relative">
              Je crée de A à Z différents formats audiovisuels et des
              reportages.
              <br />
              Nous rédigeons ensemble le script. Je réalise le tournage puis le
              montage et enfin, l&apos;étalonnage pour plus d&apos;authenticité
              et de réalisme.
              <Logo
                alt=""
                aria-hidden
                placeholder="empty"
                src={logoShapeTeal}
                className="absolute bottom-0 right-0 translate-y-full pointer-events-none select-none"
              />
            </P>,
          ]}
          catcher={
            <div className="relative">
              <Logo
                alt=""
                aria-hidden
                placeholder="empty"
                src={logoShapeLightGreen}
                className="absolute top-0 left-0 -translate-y-full rotate-180 pointer-events-none select-none"
              />
              Retranscrire les émotions, partager les expériences,{" "}
              <SpanUnderline variant="secondary">
                capturer l&apos;instant
              </SpanUnderline>{" "}
              !
            </div>
          }
          cta={
            <div className="flex flex-col items-center self-center gap-4 relative">
              <P className="text-text/80 text-center">
                Parlons de ton projet audiovisuel !
              </P>
              <Logo
                alt=""
                aria-hidden
                placeholder="empty"
                src={logoShapeOrange}
                className="absolute right-0 top-0 translate-x-full pointer-events-none select-none"
              />
              <SlotTrack name="click presentation cta interview">
                <ButtonLink
                  variant="contained"
                  color="primary"
                  href={ZCAL_VIDEO}
                >
                  Je prends rendez-vous
                </ButtonLink>
              </SlotTrack>
            </div>
          }
          src={presentationTournage}
          alt="Retranscrire les émotions, partager les expériences, capturer l'instant !"
        >
          <P>
            Autodidacte et proactive, je me suis formée aux domaines de la photo
            et du montage vidéo pour{" "}
            <span className="font-bold">
              retranscrire les émotions, partager les expériences, capturer
              l&apos;instant !
            </span>
          </P>
          <P>
            Ensemble, capturons avec authenticité ton récit.
            <br />
            Vue de la terre ou vue du ciel, grâce à mon drone, je fais de la
            nature un cadre idyllique pour tes contenus.
          </P>
          <P className="relative">
            Je crée de A à Z différents formats audiovisuels et des reportages.
            <br />
            Nous rédigeons ensemble le script. Je réalise le tournage puis le
            montage et enfin, l&apos;étalonnage pour plus d&apos;authenticité et
            de réalisme.
            <Logo
              alt=""
              aria-hidden
              placeholder="empty"
              src={logoShapeLightGreen}
              className="absolute bottom-0 right-0 translate-y-full pointer-events-none select-none"
            />
          </P>
          <H3 className="mb-2 mt-6">
            Raconter <SpanUnderline>ton histoire</SpanUnderline> pour faire
            vibrer ton audience
          </H3>
          <P className="relative">
            Je saisis l&apos;instant pour mettre en avant ton activité avec des
            images qui reflètent ta personnalité et tes ambitions.
            <br />
            Ton vécu et ton parcours en vidéo pour toucher l&apos;audience qui
            sera sensible à ton travail et tes centres d&apos;intérêt.
            <Logo
              alt=""
              aria-hidden
              placeholder="empty"
              src={logoShapeTeal}
              className="absolute bottom-0 left-0 translate-y-full pointer-events-none select-none"
            />
          </P>
          <H3 className="mb-2 mt-6">
            Partager <SpanUnderline>tes valeurs</SpanUnderline>
          </H3>
          <P>
            L&apos;audiovisuel est aujourd&apos;hui le meilleur moyen de
            transmettre à ton audience tes valeurs, tes ambitions et tes
            connaissances.
            <br />
            La demande de contenus vidéo est en constante augmentation.
          </P>
          <P>
            Pour créer ensemble les contenus qui feront écho auprès de ton
            public, j&apos;ai besoin d&apos;en apprendre un maximum sur ton
            projet et ton parcours !
          </P>
        </Content>
        <Content
          title={
            <span className="relative">
              En solo ou en renfort d&apos;équipe ! Je monte et transforme tes
              rushs en vidéos pour les réseaux !
              <Logo
                alt=""
                aria-hidden
                placeholder="empty"
                src={logoShapeLightGreen}
                className="absolute bottom-0 right-0 translate-y-full rotate-135 pointer-events-none select-none"
              />
            </span>
          }
          catcher={
            <div className="relative">
              Je porte une attention particulière{" "}
              <SpanUnderline variant="secondary">aux couleurs</SpanUnderline> et
              ambiances que dégagent mes réalisations.
              <Logo
                alt=""
                aria-hidden
                placeholder="empty"
                src={logoShapeTeal}
                className="absolute top-0 right-0 -translate-y-full pointer-events-none select-none"
              />
            </div>
          }
          summary={[
            <P key={1}>
              Du short, à la vidéo courte, en passant par le reportage, je sais
              orchestrer le tempo qui convient à ton besoin et au style de tes
              contenus.
            </P>,
            <P key={2} className="relative">
              Besoin d&apos;une aide temporaire pour assurer tes délais de
              livraisons ? Je suis celle qu&apos;il te faut !
              <Logo
                alt=""
                aria-hidden
                placeholder="empty"
                src={logoShapeOrange}
                className="absolute top-0 left-0 -translate-y-full pointer-events-none select-none"
              />
            </P>,
            <P key={3}>
              Réactive et proactive, j&apos;aime relever des défis et travailler
              en équipe.
            </P>,
          ]}
          src={presentationMontage}
          cta={
            <div className="flex flex-col items-center gap-4">
              <P className="text-text/80 text-center relative">
                Parlons de tes besoins en montage !
                <Logo
                  alt=""
                  aria-hidden
                  placeholder="empty"
                  src={logoShapeGreen}
                  className="absolute top-0 left-0 -translate-x-full rotate-90 pointer-events-none select-none"
                />
              </P>
              <SlotTrack name="click presentation cta montage">
                <ButtonLink
                  variant="contained"
                  color="primary"
                  href={ZCAL_MONTAGE}
                >
                  Je prends rendez-vous
                </ButtonLink>
              </SlotTrack>
            </div>
          }
          alt="Je porte une attention particulière aux couleurs et ambiances que dégagent mes réalisations"
        >
          <P>
            Après une formation en montage vidéo destinée aux réseaux sociaux,
            j&apos;ai choisi d&apos;explorer d&apos;autres styles de montage.
          </P>
          <P>
            Du short, à la vidéo courte, en passant par le reportage, je sais
            orchestrer le tempo qui convient à ton besoin et au style de tes
            contenus.
          </P>
          <P>
            Adepte des belles images,{" "}
            <span className="font-bold">
              je porte une attention particulière aux couleurs et ambiances que
              dégagent mes réalisations.
            </span>
            <br />
            J&apos;ai l&apos;habitude d&apos;étalonner des rushs tournés en{" "}
            <span className="italic">Log</span> ou des images capturées en{" "}
            <span className="italic">RAW</span> !
          </P>
          <H3 className="mb-2 mt-6">Je prête main-forte à ton équipe</H3>
          <P className="relative">
            Sur les routes une partie du temps, je propose mes services de
            monteuse vidéo freelance pour renforcer ton équipe technique en
            place.
            <Logo
              alt=""
              aria-hidden
              placeholder="empty"
              src={logoShapeTeal}
              className="absolute top-0 left-0 -translate-x-full pointer-events-none select-none"
            />
          </P>
          <P>
            Besoin d&apos;une aide temporaire pour assurer tes délais de
            livraisons ou traiter une plus grande charge de travail ? Je suis
            celle qu&apos;il te faut !
          </P>
          <P>
            Réactive et proactive, j&apos;aime relever des défis et travailler
            en équipe.
            <br />À l&apos;écoute et force de proposition, je participe à ton
            brainstorming pour un travail efficace et au rendu professionnel.
          </P>
          <H3 className="mb-2 mt-6 relative flex self-center">
            Je monte tes vidéos pour les réseaux sociaux
            <Logo
              alt=""
              aria-hidden
              placeholder="empty"
              src={logoShapeOrange}
              className="absolute top-0 right-0 translate-y-full translate-x-full pointer-events-none select-none"
            />
          </H3>
          <P>
            Tu es YouTubeur ou YouTubeuse et tu cherches des mains expertes pour
            monter tes vidéos de manière dynamique et percutante pour les
            réseaux ?
          </P>
          <P>
            Issue de la formation <span className="italic">Editing+</span> de
            Armand LesRoux (Armand Pohu), je suis en mesure de réaliser des
            vidéos courtes et punchy pour captiver ton audience !
          </P>
          <P>
            Passionnée par l&apos;étalonnage, je suis capable de créer une
            ambiance visuelle qui reflète ton tempérament et à la hauteur de ta
            créativité.
          </P>
          <P>
            Offrons à ton travail la visibilité qu&apos;il mérite sur les
            réseaux !
          </P>
        </Content>
        <Content
          title={
            <span className="relative">
              Tu prendras bien un shot de photo ?
              <Logo
                alt=""
                aria-hidden
                placeholder="empty"
                src={logoShapeTeal}
                className="absolute top-0 left-0 -translate-y-full pointer-events-none select-none"
              />
              <Logo
                alt=""
                aria-hidden
                placeholder="empty"
                src={logoShapeLightGreen}
                className="absolute top-0 right-0 -translate-y-full rotate-90 pointer-events-none select-none"
              />
              <Logo
                alt=""
                aria-hidden
                placeholder="empty"
                src={logoShapeOrange}
                className="absolute bottom-0 left-0 translate-y-full rotate-270 pointer-events-none select-none"
              />
              <Logo
                alt=""
                aria-hidden
                placeholder="empty"
                src={logoShapeGreen}
                className="absolute bottom-0 right-0 translate-y-full rotate-180 pointer-events-none select-none"
              />
            </span>
          }
          cta={
            <div className="flex flex-col items-center gap-4">
              <P className="text-text/80 text-center relative">
                Parlons de ton projet photo !
                <Logo
                  alt=""
                  aria-hidden
                  placeholder="empty"
                  src={logoShapeGreen}
                  className="absolute top-0 right-0 translate-x-full -translate-y-full rotate-180 pointer-events-none select-none"
                />
              </P>
              <SlotTrack name="click presentation cta photo">
                <ButtonLink
                  variant="contained"
                  color="primary"
                  href={ZCAL_PHOTO}
                >
                  Je prends rendez-vous
                </ButtonLink>
              </SlotTrack>
            </div>
          }
          summary={[
            <P key={1}>
              Transmettre un message et une émotion est le rôle essentiel de mes
              photographies.
            </P>,
            <P key={2}>
              Je capture les portraits qui te mettront en valeur, ainsi que ton
              cadre quotidien.
            </P>,
            <P key={3}>
              <span className="font-bold">Passe ta commande</span>, en tant que
              digital nomade, je suis en mesure de prendre tes clichés sur la
              route !
            </P>,
            <P key={4} className="relative">
              Mes images sont aussi disponibles à l&apos;achat individuel ou
              groupé.
              <Logo
                alt=""
                aria-hidden
                placeholder="empty"
                src={logoShapeOrange}
                className="absolute bottom-0 right-0 translate-y-full rotate-225 pointer-events-none select-none"
              />
            </P>,
          ]}
          catcher={
            <div className="relative">
              <Logo
                alt=""
                aria-hidden
                placeholder="empty"
                src={logoShapeTeal}
                className="absolute bottom-0 left-0 translate-y-full rotate-180 pointer-events-none select-none"
              />
              Des photos de qualité qui te ressemblent, afin de mettre en avant{" "}
              <SpanUnderline variant="secondary">ta personnalité</SpanUnderline>
            </div>
          }
          src={presentationPhoto}
          alt="Des photos de qualité qui te ressemblent, afin de mettre en avant ta personnalité"
        >
          <P>
            Voyager grâce à une photo de paysage, ressentir des émotions
            intenses à la vue d&apos;un simple cliché.
            <br />
            Voilà ce qui, pour moi, définit une photo réussie.
            <br />
            Transmettre un message et une émotion est le rôle essentiel de mes
            photographies.
          </P>
          <H3 className="mb-2 mt-6">Shooting</H3>
          <P>
            Tu souhaites présenter{" "}
            <span className="font-bold">
              des photos de qualité qui te ressemblent, afin de mettre en avant
              ta personnalité
            </span>{" "}
            ?
          </P>
          <P>
            Je capture les portraits qui te mettront en valeur, ainsi que ton
            cadre quotidien.
            <br />
            Je t&apos;accompagne et couvre tes évènements, sur toute la France
            et l&apos;Europe.
          </P>
          <H3 className="mb-2 mt-6 relative inline-flex self-center">
            Des images&nbsp;<SpanUnderline>à ta demande</SpanUnderline>
            <Logo
              alt=""
              aria-hidden
              placeholder="empty"
              src={logoShapeLightGreen}
              className="absolute bottom-0 left-0 -translate-x-full translate-y-full rotate-180 pointer-events-none select-none"
            />
          </H3>
          <P>
            Tu as un besoin spécifique et tu aimerais acquérir des photos
            personnalisées, mais tu ne peux pas te déplacer ?
            <br />
            <span className="font-bold">Passe ta commande</span>, en tant que
            digital nomade, je suis à même de prendre ces clichés sur la route !
          </P>

          <H3 className="mb-2 mt-6 relative flex self-center">
            Mes images à la revente
            <Logo
              alt=""
              aria-hidden
              placeholder="empty"
              src={logoShapeOrange}
              className="absolute top-0 right-0 translate-x-full -translate-y-full rotate-90 pointer-events-none select-none"
            />
          </H3>
          <P>
            À l&apos;affût du moindre recoin de nature, j&apos;aime
            photographier la plénitude et l&apos;immensité des paysages.
            <br />
            Grâce à mon boîtier, qui ne me quitte jamais et mon drone, je prends
            plaisir à documenter mes voyages et mes passions.
          </P>
          <P className="relative">
            Tu peux d&apos;ores et déjà retrouver mes photos sur mes réseaux ou
            mon portfolio !
            <Logo
              alt=""
              aria-hidden
              placeholder="empty"
              src={logoShapeTeal}
              className="absolute bottom-0 left-0 translate-y-full rotate-90 pointer-events-none select-none"
            />
          </P>
          <div className="flex w-full justify-center">
            <Socials sources={PRESENTATION_SOCIAL_SOURCES} />
          </div>
          <P>
            Certaines de mes images te font de l&apos;oeil ?
            <br />
            Elles sont disponibles à l&apos;achat individuel ou groupé, je
            t&apos;invite à{" "}
            <ButtonLink inline href={EMAIL} target="_blank">
              m&apos;écrire
            </ButtonLink>{" "}
            pour en savoir plus.
          </P>
        </Content>
      </div>
    </Screen>
  );
};

export default ScreenPresentationPersona;
