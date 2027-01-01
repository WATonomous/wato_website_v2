import Head from "next/head";
import Image from "next/image";
import ContentPane from "../../components/ContentPane";
import Hero from "../../components/Hero";
import CTASection from "../../components/CTASection";
import TeamRoster from "../../components/TeamRoster";
import { SponsorCardProps } from "../../components/Sponsor/SponsorCard";

import { PIONEER_TERMS } from "../../lib/pioneerTeam";

import heroImg from "../../public/imgs/projects/humanoid/humanoid_hero.jpg";
import fullBodyImg from "../../public/imgs/projects/humanoid/pioneer_full_body.jpg";
import vrTeleopImg from "../../public/imgs/projects/humanoid/team_vr_teleop.jpg";
import armAssemblyImg from "../../public/imgs/projects/humanoid/team_arm_assembly.jpg";
import benchTestingImg from "../../public/imgs/projects/humanoid/team_bench_testing.jpg";
import legCadImg from "../../public/imgs/projects/humanoid/leg_cad_full.png";
import legFloorImg from "../../public/imgs/projects/humanoid/leg_floor_layout.jpg";
import legAssemblyImg from "../../public/imgs/projects/humanoid/leg_torso_assembly.jpg";
import imgpane03 from "../../public/imgs/projects/humanoid/hand_22dof.jpg";
import teamArmImg from "../../public/imgs/projects/humanoid/team_arm_handoff.jpg";
import umiGripperImg from "../../public/imgs/projects/humanoid/umi_gripper.jpg";
import clothFoldingImg from "../../public/imgs/projects/humanoid/cloth_folding_sim.jpg";
import imgpane05 from "../../public/imgs/projects/humanoid/hand_22dof_2.jpg";
import handImg03 from "../../public/imgs/projects/humanoid/hand_22dof_3.jpg";
import handImg04 from "../../public/imgs/projects/humanoid/hand_22dof_4.jpg";

import fabworks from "../../public/imgs/sponsors/fabworks.png";
import cubemars from "../../public/imgs/sponsors/cubemars.png";

const PAGE_TITLE = "Pioneer";
const HERO_TEXT = "Building UWaterloo's first humanoid robot, Pioneer: a 14 DOF bimanual arm, 22 DOF hand, and 12 DOF leg, fully custom and built in-house from mechanical design to autonomy stack, bringing human-like mobility and dexterity to real-world environments.";
const DOCS_LINK = "https://watonomous.github.io/humanoid-docs/index.html";

const PROGRESS_TITLE = "Progress in Motion";
const PROGRESS_SUBTITLE = "Build Highlights, Straight from the Lab";
const PROGRESS_CONTENT = `A look at the platform coming together: hardware bring-up, actuator testing, and the humanoid taking shape one iteration at a time.`;

// Shared look of every photo in an overlapping collage.
const COLLAGE_ITEM =
  "absolute overflow-hidden rounded-md border-2 border-white/80 shadow-2xl shadow-black transition duration-300 hover:z-50 hover:rotate-0 hover:scale-105";

// Overlapping collage: `position` places each photo within the collage, first
// for phones and then, from `lg` up, for desktop.
const PROGRESS_PHOTOS = [
  {
    src: vrTeleopImg,
    alt: "Team member wearing a VR headset and using a laptop beside Pioneer's upper body",
    position: "left-0 top-0 z-10 w-[80%] -rotate-2 lg:left-[24%] lg:w-[42%] lg:rotate-1",
  },
  {
    src: fullBodyImg,
    alt: "Pioneer's full body, front view, in the workshop",
    position: "right-0 top-[18%] z-20 w-[66%] rotate-2 lg:left-0 lg:right-auto lg:top-[10%] lg:w-[31%] lg:-rotate-2",
  },
  {
    src: armAssemblyImg,
    alt: "Two team members assembling one of Pioneer's arms",
    position: "left-0 top-[57%] z-30 w-[72%] -rotate-2 lg:left-auto lg:right-0 lg:top-[22%] lg:z-20 lg:w-[40%] lg:rotate-2",
  },
  {
    src: benchTestingImg,
    alt: "Team members working around the dual-arm test stand",
    position: "bottom-0 right-0 z-40 w-[72%] rotate-1 lg:left-[27%] lg:right-auto lg:z-30 lg:w-[40%] lg:-rotate-1",
  },
];

const PANE1_TITLE = "Toward End-to-End Autonomy";
const PANE1_SUBTITLE = "Isaac Lab Simulation, Real-World Demonstrations";
const PANE1_CONTENT = `Pioneer's autonomy stack combines two complementary approaches: reinforcement learning trains low-level skills like balance and manipulation entirely in NVIDIA Isaac Lab, while imitation learning trains directly on real-world demonstration data collected from the physical robot. Closing the sim-to-real gap between the two is central to our approach, letting us iterate on behavior fast in simulation while grounding it in how the robot actually moves.`;

const PANE3_TITLE = "22 DOF Hand";
const PANE3_SUBTITLE = "Dexterous Manipulation Hardware";
const PANE3_CONTENT = `Our in-house hand packs 22 degrees of freedom, 16 actuated, into a human-sized form factor. It's the manipulation endpoint for both teleoperation and learned control: precise enough for fine motor tasks, durable enough for daily testing and iteration.`;

const PANE6_TITLE = "Bipedal Locomotion";
const PANE6_SUBTITLE = "Custom Leg, Built from Scratch";
const PANE6_CONTENT = `Every joint is designed and built in-house. Each 6 DOF leg uses a Flexion-Abduction-Rotation hip configuration for compact, biomimetic packaging, paired with custom motor selection per joint, modeled, analyzed, and refined in CAD before a single part is machined. This tight CAD-to-hardware loop lets us tailor hardware to software needs and validate range of motion and structural margins before committing to the physical build.`;

const PANE4_TITLE = "Learning to Manipulate";
const PANE4_SUBTITLE = "From Demonstrations to Policies";
const PANE4_CONTENT = `We teleoperate Pioneer's arms with Meta Quest controllers, both in simulation (MuJoCo and Isaac Sim) and on the real hardware. The headset tracks each controller, and an inverse kinematics solver drives the arms to follow within joint and speed limits. Each recorded take becomes a training episode with joint positions, gripper state, and three camera views, while a handheld UMI gripper lets us collect demonstrations without the robot at all. Through imitation learning, demonstrations train Pioneer-1, our own 256M-parameter policy that turns camera images, joint state, and a plain-language instruction into arm motion. Trained on synthetic demos, it put the object named in the prompt into a bowl in 70% of trials on table layouts it had never seen, and the same architecture is now learning to fold clothes in simulation.`;

const RL_VIDEO_TITLE = "In-Hand Manipulation, Learned with RL";
const RL_VIDEO_SUBTITLE = "PPO Policy, Cube Reorientation Task";
const RL_VIDEO_CONTENT = `Our Isaac Lab policy learns to reorient a cube toward commanded goal poses using only the 16 actuated joints of the hand, no external fixturing or resets between attempts.`;

const TEAM_TITLE = "Meet the Team";

const SPONSORS_TITLE = "Our Sponsors";
const SPONSORS_SUBTITLE = "The Partners Helping Build Pioneer";
const SPONSORS: SponsorCardProps[] = [
  {
    title: "CubeMars",
    image: cubemars,
    url: "https://www.cubemars.com/",
  },
  {
    title: "Fabworks",
    image: fabworks,
    url: "https://www.fabworks.com/",
  },
];

const Humanoid = () => {
  return (
    <>
      <Head>
        <title>UWaterloo's First Humanoid Robot - Pioneer | WATonomous</title>
        <meta
          name="description"
          content="Pioneer is UWaterloo's first humanoid robot, built by WATonomous - 22 DOF hand, bimanual arm, and 12 DOF legs."
        />
      </Head>
      <Hero
        image={heroImg}
        title={PAGE_TITLE}
        subtitle={HERO_TEXT}
        cta={"See More"}
        link={"#info"}
        secondaryCta={"Visit Our Documentation ↗"}
        secondaryLink={DOCS_LINK}
        fixed
      />
      <div id="info">
        <div className="relative flex flex-col items-center bg-black bg-opacity-90 py-32 lg:bg-opacity-80">
          <div className="relative z-10 flex w-full max-w-[95rem] flex-col items-center px-8 text-center text-white md:px-16 lg:w-[85vw] lg:px-0">
            <div className="text-3xl font-black lg:text-4xl">
              {PROGRESS_TITLE}&nbsp;<span className="text-wato-teal">{"//"}</span>
            </div>
            <div className="mb-6 mt-2 text-base italic text-wato-teal lg:text-lg">
              {PROGRESS_SUBTITLE}
            </div>
            <p className="mb-8 max-w-3xl text-sm lg:text-base">{PROGRESS_CONTENT}</p>
            <div className="relative mt-4 aspect-[100/233] w-full max-w-6xl lg:aspect-[100/57]">
              {PROGRESS_PHOTOS.map(({ src, alt, position }) => (
                <div
                  key={alt}
                  className={`${COLLAGE_ITEM} ${position}`}
                >
                  <Image alt={alt} src={src} sizes="(min-width: 1024px) 500px, 80vw" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <ContentPane
          title={PANE1_TITLE}
          subtitle={PANE1_SUBTITLE}
          video="/imgs/projects/humanoid/pioneer_sneak_peek.mp4"
          leftOriented={true}
        >
          {PANE1_CONTENT}
        </ContentPane>
      </div>

      <div className="relative flex flex-col items-center bg-black bg-opacity-90 py-32 lg:bg-opacity-80">
        <div className="relative z-10 flex w-full max-w-[95rem] flex-col gap-x-16 px-8 md:px-16 lg:w-[85vw] lg:flex-row lg:px-0">
          <div className="flex flex-col justify-center text-white max-lg:items-center lg:w-[51%]">
            <div className="text-3xl font-black max-lg:text-center lg:text-4xl">
              {PANE3_TITLE}&nbsp;<span className="text-wato-teal">{"//"}</span>
            </div>
            <div className="text-base italic text-wato-teal max-lg:text-center lg:mb-6 lg:mt-2 lg:text-lg">
              {PANE3_SUBTITLE}
            </div>
            <div className="max-lg:py-8 max-lg:text-sm">{PANE3_CONTENT}</div>
          </div>
          <div className="grid w-4/5 grid-cols-2 gap-4 self-center lg:w-[45%]">
            <Image alt="22 DOF hand, dorsal view with thumb extended" src={handImg03} className="rounded-md" />
            <Image alt="22 DOF hand, dorsal view with fingers spread" src={handImg04} className="rounded-md" />
            <Image alt="22 DOF hand, palm view with gripper joint detail" src={imgpane03} className="rounded-md" />
            <Image alt="22 DOF hand, dorsal view resting on test rig" src={imgpane05} className="rounded-md" />
          </div>
        </div>
      </div>

      <div className="relative flex flex-col items-center bg-black bg-opacity-90 py-32 lg:bg-opacity-80">
        <div className="relative z-10 flex w-full max-w-[95rem] flex-col gap-x-16 px-8 md:px-16 lg:w-[85vw] lg:flex-row-reverse lg:px-0">
          <div className="flex flex-col justify-center text-white max-lg:items-center lg:w-[51%]">
            <div className="text-3xl font-black max-lg:text-center lg:text-4xl">
              {PANE6_TITLE}&nbsp;<span className="text-wato-teal">{"//"}</span>
            </div>
            <div className="text-base italic text-wato-teal max-lg:text-center lg:mb-6 lg:mt-2 lg:text-lg">
              {PANE6_SUBTITLE}
            </div>
            <div className="max-lg:py-8 max-lg:text-sm">{PANE6_CONTENT}</div>
          </div>
          <div className="relative aspect-square w-full max-w-2xl self-center lg:w-[45%]">
            <div className={`${COLLAGE_ITEM} right-0 top-[47%] z-10 w-[72%] rotate-1`}>
              <Image alt="Team member assembling Pioneer's torso, with the legs attached" src={legAssemblyImg} sizes="(min-width: 1024px) 470px, 72vw" />
            </div>
            <div className={`${COLLAGE_ITEM} right-[4%] top-0 z-20 w-[45%] rotate-2`}>
              <Image alt="Pioneer laid out on the lab floor during assembly" src={legFloorImg} sizes="(min-width: 1024px) 320px, 48vw" />
            </div>
            <div className={`${COLLAGE_ITEM} left-[3%] top-[6%] z-30 w-[42%] -rotate-3`}>
              <Image alt="CAD render of Pioneer's hips and legs" src={legCadImg} sizes="(min-width: 1024px) 280px, 42vw" />
            </div>
          </div>
        </div>
      </div>

      <div className="relative flex flex-col items-center bg-black bg-opacity-90 py-32 lg:bg-opacity-80">
        <div className="relative z-10 flex w-full max-w-[95rem] flex-col gap-x-16 px-8 md:px-16 lg:w-[85vw] lg:flex-row-reverse lg:px-0">
          <div className="flex flex-col justify-center text-white max-lg:items-center lg:w-[51%]">
            <div className="text-3xl font-black max-lg:text-center lg:text-4xl">
              {PANE4_TITLE}&nbsp;<span className="text-wato-teal">{"//"}</span>
            </div>
            <div className="text-base italic text-wato-teal max-lg:text-center lg:mb-6 lg:mt-2 lg:text-lg">
              {PANE4_SUBTITLE}
            </div>
            <div className="max-lg:py-8 max-lg:text-sm">{PANE4_CONTENT}</div>
          </div>
          <div className="relative aspect-square w-full max-w-2xl self-center lg:w-[45%]">
            <div className={`${COLLAGE_ITEM} left-0 top-0 z-10 w-[74%] -rotate-2`}>
              <Image alt="Three team members holding one of Pioneer's arms" src={teamArmImg} sizes="(min-width: 1024px) 480px, 75vw" />
            </div>
            <div className={`${COLLAGE_ITEM} right-0 top-[19%] z-20 w-[38%] rotate-3`}>
              <Image alt="Handheld UMI gripper with a Quest controller mounted on it" src={umiGripperImg} sizes="(min-width: 1024px) 250px, 40vw" />
            </div>
            <div className={`${COLLAGE_ITEM} left-[3%] top-[50%] z-30 w-[46%] rotate-1`}>
              <video
                autoPlay
                playsInline
                muted
                loop
                aria-label="Pioneer's arms being teleoperated in simulation to put blocks in a drawer"
                className="aspect-square w-full object-cover"
              >
                <source src="/imgs/projects/humanoid/teleop_drawer_stow.mp4" type="video/mp4" />
              </video>
            </div>
            <div className={`${COLLAGE_ITEM} right-0 top-[67%] z-40 w-[62%] -rotate-2`}>
              <Image alt="Pioneer's arms folding a pair of pants in simulation, from two camera angles" src={clothFoldingImg} sizes="(min-width: 1024px) 400px, 62vw" />
            </div>
          </div>
        </div>
      </div>

      <div className="relative flex flex-col items-center bg-black bg-opacity-90 py-32 lg:bg-opacity-80">
        <div className="relative z-10 flex w-full max-w-[95rem] flex-col items-center px-8 text-center text-white md:px-16 lg:w-[85vw] lg:px-0">
          <div className="text-3xl font-black lg:text-4xl">
            {RL_VIDEO_TITLE}&nbsp;<span className="text-wato-teal">{"//"}</span>
          </div>
          <div className="mb-6 mt-2 text-base italic text-wato-teal lg:text-lg">
            {RL_VIDEO_SUBTITLE}
          </div>
          <p className="mb-8 max-w-3xl text-sm lg:text-base">{RL_VIDEO_CONTENT}</p>
          <video autoPlay playsInline muted loop className="w-full max-w-4xl rounded-md">
            <source src="/imgs/projects/humanoid/inhand_rl.mp4" type="video/mp4" />
          </video>
        </div>
      </div>

      <div className="relative flex flex-col items-center bg-black bg-opacity-90 py-32 lg:bg-opacity-80">
        <div className="relative z-10 flex w-full max-w-[95rem] flex-col items-center px-8 text-center text-white md:px-16 lg:w-[85vw] lg:px-0">
          <div className="mb-6 text-3xl font-black lg:text-4xl">
            {TEAM_TITLE}&nbsp;<span className="text-wato-teal">{"//"}</span>
          </div>
          <TeamRoster terms={PIONEER_TERMS} />
        </div>
      </div>

      <div className="relative flex flex-col items-center bg-black bg-opacity-90 py-32 lg:bg-opacity-80">
        <div className="relative z-10 flex w-full max-w-[95rem] flex-col items-center px-8 text-center text-white md:px-16 lg:w-[85vw] lg:px-0">
          <div className="text-3xl font-black lg:text-4xl">
            {SPONSORS_TITLE}&nbsp;<span className="text-wato-teal">{"//"}</span>
          </div>
          <div className="mb-8 mt-2 text-base italic text-wato-teal lg:text-lg">
            {SPONSORS_SUBTITLE}
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {SPONSORS.map((sponsor) => (
              <a
                key={sponsor.title}
                href={sponsor.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={sponsor.title}
                className="flex h-32 w-56 items-center justify-center rounded-lg border border-wato-teal/20 bg-[#161c24] p-5 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_24px_rgba(102,221,200,0.35)]"
              >
                <Image
                  src={sponsor.image}
                  alt={`${sponsor.title} sponsor logo`}
                  className="max-h-full max-w-full object-contain"
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      <CTASection
        title="Interested in joining?"
        description="Help build the future of humanoid robotics"
        ctaText="Apply Here"
        ctaLink="/careers"
      />
    </>
  );
};

export default Humanoid;
