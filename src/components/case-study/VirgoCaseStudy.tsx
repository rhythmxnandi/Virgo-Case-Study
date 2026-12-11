'use client';

import { useEffect, useState } from "react";

const ARTBOARD_WIDTH = 1500;
const ARTBOARD_HEIGHT = 26200;

export default function VirgoCaseStudy() {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      setScale(Math.min(window.innerWidth / ARTBOARD_WIDTH, 1));
    };

    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  return (
    <main
      className="virgo-stage"
      style={{ height: `${ARTBOARD_HEIGHT * scale}px` }}
    >
      <div
        className="virgo-canvas"
        style={{ transform: `scale(${scale})` }}
      >
      <p className="text-[#FFF] font-plusJakartaSans text-[31px] w-[658px] h-[83px] absolute left-[121px] top-[392px]">
        Customer Operations &amp; Intelligence<br />Platform
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl w-[576px] h-[53px] absolute left-[121px] top-[503px]">
        A centralized workspace for customer interactions, service management,
        workforce operations and business intelligence.
      </p>
      <div className="rounded-[41px] bg-[#B5F36A] w-[183px] h-[37px] absolute left-[106px] top-[109px]"></div>
      <p className="text-[#000] font-plusJakartaSans text-xl font-bold w-[130px] h-[25px] absolute left-[138px] top-[114px]">
        CASE STUDY
      </p>
      <div className="w-2 h-2 rounded-full bg-[#000] absolute left-[117px] top-[124px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(47,47,47,0.20)100%] w-[1281px] h-[106px] absolute left-[121px] top-[773px]"></div>
      <p className="text-[#FFF] font-plusJakartaSans text-[15px] font-bold opacity-[54%] w-[497px] h-[39px] absolute left-[212px] top-[798px]">
        PROJECT TYPE
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-[15px] font-bold opacity-[54%] w-[497px] h-[27px] absolute left-[572px] top-[798px]">
        TIMELINE
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-[15px] font-bold opacity-[54%] w-[497px] h-[27px] absolute left-[1272px] top-[798px]">
        TOOLS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-[15px] font-bold opacity-[54%] w-[497px] h-[39px] absolute left-[934px] top-[798px]">
        ROLE
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-[15px] font-bold w-[497px] h-[39px] absolute left-[166px] top-[825px]">
        Independent UX&#x2F;UI concept
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-[15px] font-bold w-[497px] h-[39px] absolute left-[554px] top-[825px]">
        Approx. 10 days
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-[15px] font-bold w-[497px] h-[39px] absolute left-[1275px] top-[825px]">
        Figma
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-[15px] font-bold w-[497px] h-[39px] absolute left-[907px] top-[825px]">
        Solo designer
      </p>
      <div className="rounded-lg bg-[#B5F36A] w-[546px] h-[65px] absolute left-[117px] top-[644px]"></div>
      <p className="text-[#000] font-plusJakartaSans text-xl font-bold w-[406px] h-[38px] absolute left-[140px] top-[661px]">
        Explore the Virgo Figma prototype
      </p>
      <svg
        width="12"
        height="21"
        viewBox="0 0 12 21"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-0.5 absolute left-[643px] top-[678px] "
      >
        <path
          d="M8.41406 10.4142L8.41406 11.8284L10.4141 11.8284L10.4141 10.4142L10.4141 9L8.41406 9L8.41406 10.4142ZM11.4141 11.4142C11.9663 10.8619 11.9663 9.9665 11.4141 9.41422L2.41406 0.414215C1.86178 -0.138069 0.966347 -0.138069 0.414063 0.414215C-0.138222 0.9665 -0.138222 1.86193 0.414063 2.41421L8.41406 10.4142L0.414062 18.4142C-0.138222 18.9665 -0.138222 19.8619 0.414062 20.4142C0.966347 20.9665 1.86178 20.9665 2.41406 20.4142L11.4141 11.4142Z"
          fill="black"
        />
      </svg>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[123px] h-[41px] absolute left-[113px] top-[1093px]">
        PROJECT
        <br />
        <span className="text-[#FFF]">OVERVIEW</span>
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[123px] h-[41px] absolute left-[113px] top-[2080px]">
        <span className="text-[#FFF]">THE</span><br />
        CHALLENGE
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[123px] h-[41px] absolute left-[113px] top-[3330px]">
        THE<br />
        <span className="text-[#FFF]">PEOPLE</span>
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[123px] h-[41px] absolute left-[113px] top-[4193px]">
        THE DESIGN<br />
        <span className="text-[#FFF]">DIRECTION</span>
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[163px] h-[41px] absolute left-[113px] top-[5155px]">
        <span className="text-[#FFF]">PRODUCT</span><br />
        ARCHITECTURE
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[163px] h-[41px] absolute left-[113px] top-[6332px]">
        <span className="text-[#FFF]">INFORMATION</span><br />
        ARCHITECTURE
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[163px] h-[41px] absolute left-[113px] top-[7543px]">
        <span className="text-[#FFF]">VISUAL</span><br />
        SYSTEM
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[163px] h-[41px] absolute left-[113px] top-[8830px]">
        <span className="text-[#FFF]">THE</span><br />
        WORKSPACE
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[163px] h-[41px] absolute left-[113px] top-[10475px]">
        <span className="text-[#FFF]">CUSTOMER</span><br />
        EXPERIENCE
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[163px] h-[41px] absolute left-[113px] top-[11855px]">
        <span className="text-[#FFF]">SERVICE</span><br />
        MANAGEMENT
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[163px] h-[41px] absolute left-[113px] top-[13777px]">
        <span className="text-[#FFF]">OPERATIONAL</span><br />
        CONTROL
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[163px] h-[41px] absolute left-[113px] top-[15107px]">
        <span className="text-[#FFF]">OPERATIONAL</span><br />
        INTELLIGENCE
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[232px] h-[41px] absolute left-[113px] top-[17007px]">
        <span className="text-[#FFF]">ADMINISTRATION &amp;</span><br />
        TRANSPARENCY
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[163px] h-[41px] absolute left-[113px] top-[18207px]">
        <span className="text-[#FFF]">INTERACTION</span><br />
        SCOPE
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[206px] h-[41px] absolute left-[113px] top-[19853px]">
        <span className="text-[#FFF]">CURRENT DESIGN</span><br />
        SCOPE
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[206px] h-[41px] absolute left-[113px] top-[21233px]">
        FUTURE<br />
        <span className="text-[#FFF]">DEVELOPMENT</span>
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[206px] h-[41px] absolute left-[113px] top-[22300px]">
        <span className="text-[#FFF]">DEVELOPMENT</span><br />
        ROADMAP
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[206px] h-[41px] absolute left-[113px] top-[23232px]">
        <span className="text-[#FFF]">PRODUCT</span><br />
        POSITIONING
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[206px] h-[41px] absolute left-[113px] top-[24272px]">
        <span className="text-[#FFF]">THE</span><br />
        OUTCOME
      </p>
      <p className="text-[#B5F36A] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[35px] top-[1074px]">
        01
      </p>
      <p className="text-[#B5F36A] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[35px] top-[2062px]">
        02
      </p>
      <p className="text-[#B5F36A] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[35px] top-[3312px]">
        03
      </p>
      <p className="text-[#B5F36A] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[35px] top-[4175px]">
        04
      </p>
      <p className="text-[#B5F36A] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[35px] top-[5138px]">
        05
      </p>
      <p className="text-[#B5F36A] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[35px] top-[6315px]">
        06
      </p>
      <p className="text-[#B5F36A] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[35px] top-[7526px]">
        07
      </p>
      <p className="text-[#B5F36A] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[35px] top-[8813px]">
        08
      </p>
      <p className="text-[#B5F36A] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[35px] top-[10458px]">
        09
      </p>
      <p className="text-[#B5F36A] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[35px] top-[11838px]">
        10
      </p>
      <p className="text-[#B5F36A] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[35px] top-[13760px]">
        11
      </p>
      <p className="text-[#B5F36A] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[35px] top-[15090px]">
        12
      </p>
      <p className="text-[#B5F36A] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[35px] top-[16990px]">
        13
      </p>
      <p className="text-[#B5F36A] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[35px] top-[18192px]">
        14
      </p>
      <p className="text-[#B5F36A] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[35px] top-[19836px]">
        15
      </p>
      <p className="text-[#B5F36A] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[35px] top-[21216px]">
        16
      </p>
      <p className="text-[#B5F36A] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[35px] top-[22283px]">
        17
      </p>
      <p className="text-[#B5F36A] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[35px] top-[23215px]">
        18
      </p>
      <p className="text-[#B5F36A] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[35px] top-[24255px]">
        19
      </p>
      <div className="bg-[#FFF] w-[749px] h-px absolute left-0 top-[1156px]"></div>
      <div className="bg-[#FFF] w-[749px] h-px absolute left-0 top-[2143px]"></div>
      <div className="bg-[#FFF] w-[749px] h-px absolute left-0 top-[3393px]"></div>
      <div className="bg-[#FFF] w-[749px] h-px absolute left-0 top-[4256px]"></div>
      <div className="bg-[#FFF] w-[749px] h-px absolute left-0 top-[5218px]"></div>
      <div className="bg-[#FFF] w-[749px] h-px absolute left-0 top-[6395px]"></div>
      <div className="bg-[#FFF] w-[749px] h-px absolute left-0 top-[7606px]"></div>
      <div className="bg-[#FFF] w-[749px] h-px absolute left-0 top-[8893px]"></div>
      <div className="bg-[#FFF] w-[749px] h-px absolute left-0 top-[10538px]"></div>
      <div className="bg-[#FFF] w-[749px] h-px absolute left-0 top-[11918px]"></div>
      <div className="bg-[#FFF] w-[749px] h-px absolute left-0 top-[13840px]"></div>
      <div className="bg-[#FFF] w-[749px] h-px absolute left-0 top-[15170px]"></div>
      <div className="bg-[#FFF] w-[749px] h-px absolute left-0 top-[17070px]"></div>
      <div className="bg-[#FFF] w-[749px] h-px absolute left-0 top-[18270px]"></div>
      <div className="bg-[#FFF] w-[749px] h-px absolute left-0 top-[19916px]"></div>
      <div className="bg-[#FFF] w-[749px] h-px absolute left-0 top-[21296px]"></div>
      <div className="bg-[#FFF] w-[749px] h-px absolute left-0 top-[22363px]"></div>
      <div className="bg-[#FFF] w-[749px] h-px absolute left-0 top-[23295px]"></div>
      <div className="bg-[#FFF] w-[749px] h-px absolute left-0 top-[24335px]"></div>
      <p className="font-plusJakartaSans text-[63px] leading-[calc(1.5em-2px)] font-extrabold w-[701px] h-[212px] absolute left-[113px] top-[1220px]">
        <span className="text-[#FFF]">One workspace.</span>{" "}
        <span className="text-[#A8F467]">Complete operational visibility.</span>
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-[63px] font-extrabold w-[1310px] h-[172px] absolute left-[113px] top-[2200px]">
        Understanding the fragmented operational <span className="text-[#B5F36A]">experience</span>
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-[63px] font-extrabold w-[1310px] h-[172px] absolute left-[113px] top-[3459px]">
        <span className="text-[#B5F36A]">Understanding the people</span> behind the <span className="relative -top-[6px]">operations</span>
      </p>
      <p className="text-[#A8F467] font-plusJakartaSans text-[63px] font-extrabold w-[1310px] h-[172px] absolute left-[113px] top-[4333px]">
        <span className="text-[#FFF]">Three directions.</span> One operational vision.
      </p>
      <p className="text-[#A8F467] font-plusJakartaSans text-[63px] font-extrabold w-[1341px] h-[172px] absolute left-[113px] top-[5283px]">
        <span className="text-[#FFF]">From disconnected tools to</span> one <span className="relative -top-[4px]">operational ecosystem</span>
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-[63px] font-extrabold w-[1258px] h-[172px] absolute left-[113px] top-[6453px]">
        <span className="text-[#B5F36A]">Building the experience</span> from the ground <span className="relative -top-[7px]">up</span>
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-[63px] font-extrabold w-[1306px] h-[172px] absolute left-[113px] top-[7672px]">
        <span className="text-[#B5F36A]">Designing</span> a visual language for operational intelligence
      </p>
      <p className="text-[#A8F467] font-plusJakartaSans text-[63px] font-extrabold w-[1306px] h-[102px] absolute left-[113px] top-[8963px]">
        <span className="text-[#FFF]">Introducing the </span>Virgo<span className="text-[#FFF]"> workspace</span>
      </p>
      <p className="text-[#A8F467] font-plusJakartaSans text-[63px] font-extrabold w-[1313px] h-[174px] absolute left-[113px] top-[10614px]">
        <span className="text-[#FFF]">Everything about a customer.</span> In one <span className="relative -top-[5px]">place.</span>
      </p>
      <p className="text-[#A8F467] font-plusJakartaSans text-[63px] font-extrabold w-[1240px] h-[170px] absolute left-[113px] top-[12004px]">
        <span className="text-[#FFF]">A </span>more organized way <span className="text-[#FFF]">to handle every </span><span className="relative -top-[5px] text-[#FFF]">interaction</span>
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-[63px] font-extrabold w-[1240px] h-[97px] absolute left-[113px] top-[13926px]">
        <span className="text-[#FFF]">Keeping service </span>commitments<span className="text-[#FFF]"> visible</span>
      </p>
      <p className="text-[#A8F467] font-plusJakartaSans text-[63px] font-extrabold w-[1240px] h-[171px] absolute left-[113px] top-[15256px]">
        <span className="text-[#FFF]">From operational data to</span> meaningful <span className="relative -top-[5px]">decisions</span>
      </p>
      <p className="text-[#A8F467] font-plusJakartaSans text-[63px] font-extrabold w-[1240px] h-[97px] absolute left-[113px] top-[17156px]">
        <span className="text-[#FFF]">Giving teams the</span> right level of control
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-[63px] font-extrabold w-[1240px] h-[180px] absolute left-[113px] top-[18365px]">
        <span className="text-[#FFF]">Beyond individual screens.</span> Designing a <span className="relative -top-[5px]">connected experience</span>
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-[63px] font-extrabold w-[1240px] h-20 absolute left-[113px] top-[20011px]">
        What has been established so far?
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-[63px] font-extrabold w-[1240px] h-20 absolute left-[113px] top-[21391px]">
        <span className="text-[#B5F36A]">Evolving</span> Virgo into an intelligent <span className="relative -top-[5px]">operations platform</span>
      </p>
      <p className="text-[#A8F467] font-plusJakartaSans text-[63px] font-extrabold w-[1240px] h-20 absolute left-[113px] top-[22444px]">
        <span className="text-[#FFF]">A phased vision for</span> growth
      </p>
      <p className="text-[#A8F467] font-plusJakartaSans text-[63px] font-extrabold w-[1240px] h-[173px] absolute left-[113px] top-[23370px]">
        <span className="text-[#FFF]">A </span>broader approach <span className="text-[#FFF]">to customer </span><span className="relative -top-[5px] text-[#FFF]">operations</span>
      </p>
      <p className="text-[#A8F467] font-plusJakartaSans text-[63px] font-extrabold w-[1240px] h-[173px] absolute left-[113px] top-[24410px]">
        <span className="text-[#FFF]">From fragmented customer service to </span><span className="relative -top-[5px]">structured operations</span>
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-[63px] font-extrabold w-[1289px] h-[173px] absolute left-[113px] top-[25830px]">
        <span className="text-[#FFF]">One workspace.</span> Every operation in <span className="relative -top-[12px]">focus</span><span className="relative -top-[12px]">.</span>
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl w-[712px] h-36 absolute left-[114px] top-[1500px]">
        Businesses manage more than customers, they handle conversations,
        service requests, employees, deadlines, performance, and daily
        operations. As these grow, keeping everything connected becomes
        challenging. Virgo explores a centralized approach to customer
        operations, unifying service management into one structured digital
        workspace where every function operates as part of an interconnected
        ecosystem.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl w-[1263px] h-36 absolute left-[118px] top-[2405px]">
        When everything is connected, why does managing it feel so disconnected?
        
Businesses handling large volumes of customer interactions often rely
        on multiple tools to manage different operational activities. Customer
        records live in one place, conversations happen somewhere else, employee
        workloads are monitored separately, while service performance and
        operational reports require yet another system.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl w-[1263px] h-36 absolute left-[118px] top-[3657px]">
        Virgo is designed around the different responsibilities involved in
        delivering customer service. Each role interacts with the same
        operational ecosystem, but requires a different level of information and
        control
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl w-[1253px] h-36 absolute left-[118px] top-[4444px]">
        The central design challenge was balancing two competing requirements:
        Virgo needed to accommodate a substantial amount of operational
        information without making the interface unnecessarily complicated. 

A
        conventional dashboard approach could provide an overview, but the
        product needed to support much more than viewing metrics. It needed to
        accommodate detailed records, customer interactions, management
        workflows, monitoring and administrative controls
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl w-[1253px] h-36 absolute left-[116px] top-[6654px]">
        With multiple operational modules under one product, establishing a
        consistent information architecture was essential.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl w-[1253px] h-36 absolute left-[116px] top-[7882px]">
        A dark workspace with a distinctive identity. 

Virgo's visual identity
        combines a near-black interface with a vibrant lime-green accent. The
        intention was to create a focused environment suitable for
        information-heavy workflows while establishing a recognizable product
        identity
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl w-[1253px] h-36 absolute left-[116px] top-[9089px]">
        The dashboard acts as the primary monitoring environment, bringing
        important operational indicators into one place. 

Rather than requiring
        managers to review individual records, the overview presents a
        consolidated picture of service activity and performance.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl w-[721px] h-36 absolute left-[116px] top-[10815px]">
        Customer profiles and relationship management. 

Customer information
        becomes considerably more useful when it is presented alongside the
        history of interactions and service activity. Virgo's
        customer-management concept brings these details together within an
        individual customer workspace
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl w-[1162px] h-36 absolute left-[115px] top-[12206px]">
        The Unified Inbox provides a consolidated environment for managing
        incoming customer requests.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl w-[1253px] h-36 absolute left-[118px] top-[6120px]">
        A customer submits a complaint <span className="text-[#B5F36A]">→</span> It enters the Unified Inbox <span className="text-[#B5F36A]">→</span> The
        request is categorized and prioritized <span className="text-[#B5F36A]">→</span> An employee is assigned <span className="text-[#B5F36A]">→</span> SLA
        monitoring highlights approaching deadlines <span className="text-[#B5F36A]">→</span> An escalation workflow can
        intervene <span className="text-[#B5F36A]">→</span> The employee resolves the issue <span className="text-[#B5F36A]">→</span> The activity contributes
        to operational analytics.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl w-[1253px] h-[67px] absolute left-[118px] top-[13433px]">
        The individual case-management experience provides a deeper view of a
        selected customer issue. It brings together the issue description,
        customer details, interaction history, internal notes, progress
        information and escalation-related context
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl w-[1253px] h-[67px] absolute left-[118px] top-[14607px]">
        Customer operations depend on the people responsible for handling
        incoming requests. Uneven workloads and limited visibility into employee
        availability can affect both service efficiency and team performance.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl w-[1253px] h-[67px] absolute left-[118px] top-[16659px]">
        Shared operational views and triage queues provide a common environment
        for reviewing incoming requests, identifying urgent cases and
        coordinating team responsibilities.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl w-[1253px] h-[67px] absolute left-[118px] top-[17659px]">
        The customer experience and delivery-tracking concept focuses on making
        ongoing service progress more visible. A structured progression
        interface helps communicate the stages of an ongoing customer-related
        process.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl w-[1253px] h-[67px] absolute left-[118px] top-[15456px]">
        Managing customer operations requires more than tracking individual
        requests. Businesses also need to understand recurring patterns,
        performance changes and areas where operational efficiency is declining.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl w-[1253px] h-[67px] absolute left-[118px] top-[17276px]">
        A multi-user enterprise application requires more than a shared
        workspace. Different employees need different levels of access depending
        on their responsibilities.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl w-[1253px] h-12 absolute left-[118px] top-[18562px]">
        Virgo's design scope extends across multiple operational environments,
        each serving a different purpose within the platform.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl w-[1253px] h-12 absolute left-[118px] top-[20130px]">
        Virgo's design scope extends across multiple operational environments,
        each serving a different purpose within the platform.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl w-[1210px] h-12 absolute left-[118px] top-[21590px]">
        The current design establishes a foundation for a broader product
        vision. The next development stage would focus on making Virgo more
        connected, proactive and intelligent.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl w-[1210px] h-12 absolute left-[118px] top-[22567px]">
        If Virgo were developed into a commercial SaaS product, future work
        could be prioritized in four stages
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl w-[1235px] h-12 absolute left-[118px] top-[23568px]">
        Virgo would operate in a market that includes established
        customer-service and CRM platforms. Its differentiation should therefore
        be framed as a product opportunity, not as a claim of proven competitive
        superiority.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl w-[1235px] h-[167px] absolute left-[118px] top-[25285px]">
        Virgo began with a broader question: what if managing customer
        operations didn't require businesses to constantly move between
        disconnected systems?<br /><br />
        The resulting concept explores an enterprise
        workspace where customer relationships, service delivery, workforce
        management and operational intelligence exist within one connected
        product architecture.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl w-[669px] h-12 absolute left-[116px] top-[19607px]">
        The shared navigation, reusable interface components and recurring
        layout patterns establish a consistent foundation for these different
        experiences.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl w-[1253px] h-[67px] absolute left-[113px] top-[14045px]">
        SLA monitoring and breach prevention. 

Service Level Agreements define
        the response and resolution standards businesses commit to maintaining.
        Virgo gives these commitments a dedicated place within the operational
        experience
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl w-[1253px] h-[49px] absolute left-[118px] top-[5481px]">
        Virgo's product architecture is organized around four interconnected
        layers.
      </p>
      <div className="rounded-2xl bg-linear-[136deg,rgba(115,115,115,0.20)-1.48%,rgba(0,0,0,0.20)100%] shadow-[01px5.7px0rgba(0,0,0,0.37)] w-[550px] h-[753px] absolute left-[873px] top-[1156px]"></div>
      <p className="text-[#FFF] font-plusJakartaSans text-[15px] font-bold opacity-[54%] w-[348px] h-[39px] absolute left-[910px] top-[1200px]">
        CUSTOMER &amp; ACCOUNT MANAGEMENT
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-[15px] font-bold opacity-[54%] w-[348px] h-[39px] absolute left-[910px] top-[1320px]">
        UNIFIED CUSTOMER COMMUNICATION
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-[15px] font-bold opacity-[54%] w-[348px] h-[39px] absolute left-[910px] top-[1440px]">
        SERVICE-LEVEL MONITORING
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-[15px] font-bold opacity-[54%] w-[348px] h-[39px] absolute left-[910px] top-[1560px]">
        WORKFORCE &amp; WORKLOAD
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-[15px] font-bold opacity-[54%] w-[348px] h-[39px] absolute left-[910px] top-[1680px]">
        OPERATIONAL INTELLIGENCE
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-[15px] font-bold opacity-[54%] w-[348px] h-[39px] absolute left-[910px] top-[1800px]">
        WORKFLOW &amp; GOVERNANCE
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-[15px] font-medium w-[497px] h-[39px] absolute left-[910px] top-[1237px]">
        Customer profiles, account context and relationship history.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-[15px] font-medium w-[497px] h-[39px] absolute left-[910px] top-[1357px]">
        A consolidated workspace for incoming interactions and requests.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-[15px] font-medium w-[497px] h-[39px] absolute left-[910px] top-[1477px]">
        Visibility into response commitments, resolution times and SLA risk.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-[15px] font-medium w-[497px] h-[39px] absolute left-[910px] top-[1597px]">
        Employee availability, capacity and distribution of operational work.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-[15px] font-medium w-[497px] h-[39px] absolute left-[910px] top-[1717px]">
        Performance trends, service indicators and management reporting.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-[15px] font-medium w-[497px] h-[39px] absolute left-[910px] top-[1837px]">
        Automation concepts, escalation rules, teams and permissions.
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[671px] h-[41px] absolute left-[114px] top-[1707px]">
        One platform to manage the people, processes and performance behind
        every customer experience.
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[1206px] h-[41px] absolute left-[118px] top-[4026px]">
        The objective isn't to give everyone the same dashboard. It's to provide
        each role with the information and controls relevant to its
        responsibilities while maintaining a consistent product experience.
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[1281px] h-[41px] absolute left-[116px] top-[8664px]">
        The interface should make complex information easier to navigate, not
        simply make complex information look attractive.
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[546px] h-[97px] absolute left-[849px] top-[11614px]">
        Instead of treating every interaction as an isolated request, the
        interface provides the context needed to understand the broader customer
        relationship.
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[1258px] h-[97px] absolute left-[113px] top-[14934px]">
        The objective is to help teams act before service commitments are
        missed, while giving managers a clearer understanding of how work is
        distributed.
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[1206px] h-[41px] absolute left-[118px] top-[6068px]">
        How the ecosystem connects:
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[1206px] h-[41px] absolute left-[118px] top-[13381px]">
        From an incoming request to a resolved case:
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[1206px] h-[41px] absolute left-[118px] top-[14556px]">
        The people behind the performance:
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[1206px] h-[41px] absolute left-[118px] top-[16616px]">
        Making complex workflows easier to manage:
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[1206px] h-[41px] absolute left-[118px] top-[17616px]">
        Making progress easier to understand:
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[666px] h-[41px] absolute left-[118px] top-[18655px]">
        The interface collection explores:
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[666px] h-[41px] absolute left-[118px] top-[20207px]">
        What the current concept demonstrates:
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[666px] h-[41px] absolute left-[118px] top-[20617px]">
        What remains to be developed and validated:
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[1309px] h-[41px] absolute left-[118px] top-[25469px]">
        More than a conventional support dashboard, Virgo approaches customer
        service as an interconnected business operation.
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[1206px] h-[41px] absolute left-[118px] top-[7042px]">
        A reusable layout language
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[337px] h-[41px] absolute left-[118px] top-[12963px]">
        A reusable layout language
      </p>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(0,0,0,0.20)100%] w-[712px] h-[108px] absolute left-[114px] top-[1801px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(0,0,0,0.20)100%] w-[1202px] h-[108px] absolute left-[120px] top-[3080px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(0,0,0,0.20)100%] w-[1202px] h-[92px] absolute left-[120px] top-[4918px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(0,0,0,0.20)100%] w-[1202px] h-[92px] absolute left-[116px] top-[10230px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(0,0,0,0.20)100%] w-[1260px] h-[92px] absolute left-[118px] top-[13531px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(0,0,0,0.20)100%] w-[1260px] h-[107px] absolute left-[118px] top-[16761px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(0,0,0,0.20)100%] w-[598px] h-[214px] absolute left-[113px] top-[22642px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(0,0,0,0.20)100%] w-[598px] h-[220px] absolute left-[113px] top-[22870px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(0,0,0,0.20)100%] w-[598px] h-[214px] absolute left-[733px] top-[22642px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(0,0,0,0.20)100%] w-[598px] h-[220px] absolute left-[733px] top-[22870px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(0,0,0,0.20)100%] w-[1260px] h-[91px] absolute left-[118px] top-[21007px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(0,0,0,0.20)100%] w-[1222px] h-[91px] absolute left-[118px] top-[24057px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(0,0,0,0.20)100%] w-[1221px] h-[110px] absolute left-[118px] top-[26018px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[120px] top-[2565px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[93px] absolute left-[120px] top-[7096px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[120px] top-[13017px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[113px] top-[14190px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[111px] absolute left-[115px] top-[16230px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[756px] top-[13017px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[749px] top-[14190px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[111px] absolute left-[751px] top-[16230px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[93px] absolute left-[120px] top-[7201px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[120px] top-[13122px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[113px] top-[14295px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[115px] top-[16355px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[115px] top-[17368px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[115px] top-[17747px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[115px] top-[20259px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[115px] top-[20669px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[669px] h-[93px] absolute left-[115px] top-[18716px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[669px] h-[93px] absolute left-[115px] top-[19034px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[113px] top-[14689px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[756px] top-[13122px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[749px] top-[14295px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[751px] top-[16355px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[751px] top-[17368px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[751px] top-[17747px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[751px] top-[20259px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[751px] top-[20669px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[749px] top-[14689px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[93px] absolute left-[120px] top-[7306px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[120px] top-[13227px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[113px] top-[14400px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[115px] top-[16460px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[115px] top-[17473px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[115px] top-[17852px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[115px] top-[20364px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[115px] top-[20774px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[115px] top-[20881px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[669px] h-[93px] absolute left-[115px] top-[18821px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[669px] h-[93px] absolute left-[115px] top-[19139px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[669px] h-[93px] absolute left-[115px] top-[19354px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[115px] top-[17958px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[115px] top-[20470px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[669px] h-[93px] absolute left-[115px] top-[18927px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[669px] h-[93px] absolute left-[115px] top-[19245px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[669px] h-[93px] absolute left-[115px] top-[19460px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[113px] top-[14794px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[756px] top-[13227px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[749px] top-[14400px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[751px] top-[16460px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[751px] top-[17473px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[751px] top-[17852px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[751px] top-[20364px]"></div>
      <p className="text-[#B5F36A] font-plusJakartaSans text-[10px] font-bold w-[75px] h-[17px] absolute left-[627px] top-[22832px]">
        FOUNDATION
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-[10px] font-bold w-[75px] h-[17px] absolute left-[627px] top-[23066px]">
        INTELLIGENCE
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-[10px] font-bold w-[75px] h-[17px] absolute left-[1257px] top-[22832px]">
        EXPANSION
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-[10px] font-bold w-[75px] h-[17px] absolute left-[1256px] top-[23063px]">
        ENTERPRISE
      </p>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[751px] top-[20774px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[751px] top-[20881px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[622px] h-[93px] absolute left-[749px] top-[14794px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[118px] top-[3747px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[118px] top-[4625px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[117px] top-[8240px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[117px] top-[21690px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[117px] top-[23668px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[604px] h-[108px] absolute left-[117px] top-[25515px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[604px] h-[108px] absolute left-[735px] top-[25515px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[117px] top-[8360px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[117px] top-[21810px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[117px] top-[23788px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[604px] h-[108px] absolute left-[117px] top-[25635px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[604px] h-[108px] absolute left-[735px] top-[25635px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[117px] top-[23908px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[117px] top-[8480px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[117px] top-[21930px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[117px] top-[22050px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[118px] top-[6735px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[118px] top-[3868px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[118px] top-[4746px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[118px] top-[6856px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[728px] top-[2565px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[93px] absolute left-[728px] top-[7096px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[93px] absolute left-[728px] top-[7201px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[93px] absolute left-[728px] top-[7306px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[726px] top-[3747px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[726px] top-[4625px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[725px] top-[8240px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[725px] top-[21690px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[725px] top-[23668px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[725px] top-[8360px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[725px] top-[21810px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[725px] top-[23788px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[725px] top-[23908px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[725px] top-[8480px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[725px] top-[21930px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[726px] top-[6735px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[726px] top-[3868px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[726px] top-[4746px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[726px] top-[6856px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[120px] top-[2686px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[116px] top-[9821px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[696px] h-[108px] absolute left-[119px] top-[11008px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[696px] h-[108px] absolute left-[119px] top-[11249px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-1.5 h-[107px] absolute left-[114px] top-[1801px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-1.5 h-[107px] absolute left-[120px] top-[3080px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-1.5 h-[91px] absolute left-[120px] top-[4918px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-1.5 h-[91px] absolute left-[116px] top-[10230px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-1.5 h-[91px] absolute left-[118px] top-[13531px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-1.5 h-[106px] absolute left-[118px] top-[16761px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-1.5 h-[212px] absolute left-[113px] top-[22642px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-1.5 h-[218px] absolute left-[113px] top-[22870px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-1.5 h-[212px] absolute left-[733px] top-[22642px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-1.5 h-[218px] absolute left-[733px] top-[22870px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-1.5 h-[90px] absolute left-[118px] top-[21007px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-1.5 h-[90px] absolute left-[118px] top-[24057px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-1.5 h-[109px] absolute left-[118px] top-[26018px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[120px] top-[2566px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[120px] top-[7097px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[120px] top-[13018px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[113px] top-[14191px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[110px] absolute left-[115px] top-[16231px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[756px] top-[13018px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[749px] top-[14191px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[110px] absolute left-[751px] top-[16231px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[120px] top-[7202px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[120px] top-[13123px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[113px] top-[14296px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[115px] top-[16356px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[115px] top-[17369px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[115px] top-[17748px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[115px] top-[20260px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[115px] top-[20670px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[115px] top-[18717px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[115px] top-[19035px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[113px] top-[14690px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[756px] top-[13123px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[749px] top-[14296px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[751px] top-[16356px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[751px] top-[17369px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[751px] top-[17748px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[751px] top-[20260px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[751px] top-[20670px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[749px] top-[14690px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[120px] top-[7307px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[120px] top-[13228px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[113px] top-[14401px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[115px] top-[16461px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[115px] top-[17474px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[115px] top-[17853px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[115px] top-[20365px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[115px] top-[20775px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[115px] top-[20882px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[115px] top-[18822px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[115px] top-[19140px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[115px] top-[19355px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[115px] top-[17959px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[115px] top-[20471px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[115px] top-[18928px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[115px] top-[19246px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[115px] top-[19461px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[113px] top-[14795px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[756px] top-[13228px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[749px] top-[14401px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[751px] top-[16461px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[751px] top-[17474px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[751px] top-[17853px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[751px] top-[20365px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[751px] top-[20775px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[751px] top-[20882px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[749px] top-[14795px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[118px] top-[3748px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[118px] top-[4626px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[117px] top-[8241px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[117px] top-[21691px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[117px] top-[23669px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[117px] top-[25516px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[735px] top-[25516px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[117px] top-[8361px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[117px] top-[21811px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[117px] top-[23789px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[117px] top-[25636px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[735px] top-[25636px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[117px] top-[23909px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[117px] top-[8481px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[117px] top-[21931px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[117px] top-[22051px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[118px] top-[6736px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[118px] top-[3869px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[118px] top-[4747px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[118px] top-[6857px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[728px] top-[2566px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[728px] top-[7097px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[728px] top-[7202px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[92px] absolute left-[728px] top-[7307px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[726px] top-[3748px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[726px] top-[4626px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[725px] top-[8241px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[725px] top-[21691px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[725px] top-[23669px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[725px] top-[8361px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[725px] top-[21811px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[725px] top-[23789px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[725px] top-[23909px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[725px] top-[8481px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[725px] top-[21931px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[726px] top-[6736px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[726px] top-[3869px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[726px] top-[4747px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[726px] top-[6857px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[120px] top-[2687px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[116px] top-[9822px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[119px] top-[11009px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[119px] top-[11250px]"></div>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[296px] h-[41px] absolute left-[141px] top-[1815px]">
        Core value proposition
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[296px] h-[41px] absolute left-[147px] top-[3094px]">
        The underlying problem
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[296px] h-[41px] absolute left-[147px] top-[4932px]">
        Selected direction
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[296px] h-[41px] absolute left-[143px] top-[10244px]">
        Selected direction
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[296px] h-[41px] absolute left-[145px] top-[13545px]">
        Business Value:
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[493px] h-[41px] absolute left-[145px] top-[16775px]">
        Workflow rules and escalations
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[493px] h-[41px] absolute left-[140px] top-[22659px]">
        Phase 01: Workflow rules and escalations
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[493px] h-[41px] absolute left-[140px] top-[22887px]">
        Phase 03: Ai &amp; Predictive Intelligence
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[493px] h-[41px] absolute left-[760px] top-[22659px]">
        Phase 02: Integrations &amp; Connectivity
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[493px] h-[41px] absolute left-[760px] top-[22887px]">
        Phase 04: Enterprise Scalability
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[493px] h-[41px] absolute left-[145px] top-[21021px]">
        A clear distinction:
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[493px] h-[41px] absolute left-[145px] top-[24071px]">
        Positioning:
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[493px] h-[41px] absolute left-[145px] top-[26032px]">
        PROJECT STATUS:
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[665px] h-9 absolute left-[141px] top-[1854px]">
        Virgo transforms fragmented customer-service activities into a
        centralized, measurable and structured operational ecosystem.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[1136px] h-9 absolute left-[147px] top-[3133px]">
        These aren't entirely separate problems. They're interconnected
        consequences of managing customer operations through disconnected
        workflows. The opportunity was to explore a product that could bring
        these activities into one coherent operational environment.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[1136px] h-[18px] absolute left-[147px] top-[4971px]">
        The resulting direction treats Virgo as one interconnected application
        rather than a collection of independent dashboards.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[1136px] h-[18px] absolute left-[143px] top-[10283px]">
        Management can understand the overall health of customer operations
        without manually reviewing individual tickets or employee activities.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[1136px] h-[18px] absolute left-[145px] top-[13584px]">
        Employees can work with the complete context of an issue instead of
        repeatedly asking customers for information they have already provided.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[1213px] h-9 absolute left-[145px] top-[16814px]">
        The proposed workflow experience explores configurable operational
        rules, condition-based actions, predefined request handling, SLA-related
        triggers, escalation conditions and workflow monitoring.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm leading-[1.679em] opacity-[71%] w-[469px] h-36 absolute left-[140px] top-[22694px]">
        • Reliable customer management<br />
        • Ticket lifecycle management<br />
        • SLA configuration<br />
        • Permissions<br />
        • Workflow functionality<br />
        • Accurate analytics.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm leading-[1.679em] opacity-[71%] w-[469px] h-[120px] absolute left-[140px] top-[22922px]">
        •AI ticket classification<br />
        •Response assistance<br />
        •Sentiment analysis<br />
        •Predictive SLA monitoring<br />
        •Conversational analytics and intelligent workload allocation.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm leading-[1.679em] opacity-[71%] w-[469px] h-[120px] absolute left-[760px] top-[22695px]">
        • Email and WhatsApp integrations,<br />
        • CRM connections,<br />
        • An application marketplace,<br />
        • APIs,<br />
        • Webhooks and customer self-service.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm leading-[1.679em] opacity-[71%] w-[469px] h-24 absolute left-[760px] top-[22923px]">
        • Advanced security and compliance,<br />
        • Multi-organization support,<br />
        • Workforce management,<br />
        • Mobile applications and advanced governance.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[1213px] h-[18px] absolute left-[145px] top-[21060px]">
        The current work establishes the product's interface and architectural
        direction, while implementation and real-world validation remain
        separate development stages.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[1213px] h-[18px] absolute left-[145px] top-[24110px]">
        Virgo's strongest potential differentiator is the combination of
        customer support, workforce capacity, SLA governance and operational
        intelligence within one product architecture.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[1213px] h-9 absolute left-[145px] top-[26071px]">
        Virgo is an independent product-design concept. The interfaces represent
        a proposed product experience, not a commercially launched or fully
        functioning SaaS platform. AI capabilities, predictive systems, external
        integrations and other future enhancements are proposed directions
        rather than verified implemented functionality.
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[138px] top-[2577px]">
        1
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[138px] top-[7102px]">
        1
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[138px] top-[13022px]">
        1
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[131px] top-[14195px]">
        1
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[133px] top-[16241px]">
        1
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[774px] top-[13022px]">
        2
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[767px] top-[14195px]">
        2
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[769px] top-[16241px]">
        2
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[138px] top-[7207px]">
        3
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[138px] top-[13127px]">
        3
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[131px] top-[14300px]">
        3
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[133px] top-[16361px]">
        3
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[133px] top-[17373px]">
        1
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[133px] top-[17752px]">
        1
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[133px] top-[20264px]">
        1
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[133px] top-[20674px]">
        1
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[133px] top-[18721px]">
        1
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[133px] top-[19039px]">
        4
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[131px] top-[14694px]">
        1
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[774px] top-[13127px]">
        4
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[767px] top-[14300px]">
        4
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[769px] top-[16361px]">
        4
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[769px] top-[17373px]">
        2
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[769px] top-[17752px]">
        2
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[769px] top-[20264px]">
        2
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[769px] top-[20674px]">
        2
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[767px] top-[14694px]">
        2
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[138px] top-[7312px]">
        5
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[138px] top-[13232px]">
        5
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[131px] top-[14405px]">
        5
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[133px] top-[16465px]">
        5
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[133px] top-[17478px]">
        3
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[133px] top-[17857px]">
        3
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[133px] top-[20369px]">
        3
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[133px] top-[20779px]">
        3
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[133px] top-[20886px]">
        5
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[133px] top-[18826px]">
        2
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[133px] top-[19144px]">
        5
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[133px] top-[19365px]">
        7
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[133px] top-[17963px]">
        5
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[133px] top-[20475px]">
        5
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[133px] top-[18932px]">
        3
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[133px] top-[19250px]">
        6
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[133px] top-[19471px]">
        8
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[131px] top-[14799px]">
        3
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[774px] top-[13232px]">
        6
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[767px] top-[14405px]">
        6
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[769px] top-[16465px]">
        6
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[769px] top-[17478px]">
        4
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[769px] top-[17857px]">
        4
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[769px] top-[20369px]">
        4
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[769px] top-[20779px]">
        4
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[769px] top-[20886px]">
        6
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[767px] top-[14799px]">
        4
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[136px] top-[3758px]">
        1
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[136px] top-[4635px]">
        1
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[135px] top-[8250px]">
        1
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[135px] top-[21700px]">
        1
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[135px] top-[23678px]">
        1
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[135px] top-[25526px]">
        1
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[753px] top-[25526px]">
        2
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[135px] top-[8370px]">
        3
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[135px] top-[21820px]">
        3
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[135px] top-[23798px]">
        3
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[135px] top-[25646px]">
        3
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[753px] top-[25646px]">
        4
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[135px] top-[23918px]">
        5
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[135px] top-[8490px]">
        5
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[135px] top-[21940px]">
        5
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[135px] top-[22060px]">
        7
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[136px] top-[6747px]">
        1
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[136px] top-[3879px]">
        3
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[136px] top-[4754px]">
        3
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[136px] top-[6868px]">
        3
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[746px] top-[2577px]">
        2
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[746px] top-[7102px]">
        2
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[746px] top-[7207px]">
        4
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[746px] top-[7312px]">
        6
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[744px] top-[3758px]">
        2
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[744px] top-[4635px]">
        2
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[743px] top-[8250px]">
        2
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[743px] top-[21700px]">
        2
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[743px] top-[23678px]">
        2
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[743px] top-[8370px]">
        4
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[743px] top-[21820px]">
        4
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[743px] top-[23798px]">
        4
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[743px] top-[23918px]">
        6
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[743px] top-[8490px]">
        6
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[743px] top-[21940px]">
        6
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[744px] top-[6747px]">
        2
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[744px] top-[3879px]">
        4
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[744px] top-[4754px]">
        4
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[744px] top-[6868px]">
        4
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[138px] top-[2695px]">
        3
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[134px] top-[9831px]">
        1
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[137px] top-[11017px]">
        1
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[137px] top-[11258px]">
        3
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[203px] top-[2582px]">
        FRAGMENTED INFORMATION
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[203px] top-[7113px]">
        DASHBOARD OVERVIEWS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[203px] top-[13034px]">
        CENTRALIZED INTERACTIONS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[196px] top-[14207px]">
        SLA COMPLIANCE
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[198px] top-[16247px]">
        OPERATIONAL KPI ANALYSIS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[839px] top-[13034px]">
        CATEGORIZATION
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[832px] top-[14207px]">
        RESPONSE TIME
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[436px] h-[41px] absolute left-[834px] top-[16247px]">
        PERFORMANCE COMPARISONS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[203px] top-[7218px]">
        ENTITY DETAILS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[203px] top-[13139px]">
        PRIORITY MANAGEMENT
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[196px] top-[14312px]">
        RESOLUTION TIME
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[198px] top-[16372px]">
        TREND ANALYSIS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[198px] top-[17385px]">
        EMPLOYEE MANAGEMENT
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[198px] top-[17764px]">
        PROGRESS TRACKING
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[198px] top-[20276px]">
        {" "}
        VISUAL IDENTITY
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[198px] top-[20686px]">
        END-TO-END INTERACTIONS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[198px] top-[18733px]">
        DASHBOARD MONITORING
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[198px] top-[19051px]">
        WORKFORCE MONITORING
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[196px] top-[14706px]">
        WORKFORCE UTILIZATION
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[839px] top-[13139px]">
        STATUS TRACKING
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[832px] top-[14312px]">
        BREACH IDENTIFICATION
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[834px] top-[16372px]">
        WORKFORCE ANALYTICS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[834px] top-[17385px]">
        ROLE MANAGEMENT
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[834px] top-[17764px]">
        MILESTONE MONITORING
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[834px] top-[20276px]">
        APPLICATION STRUCTURE
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[834px] top-[20686px]">
        BACKEND &amp; INTEGRATIONS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[832px] top-[14706px]">
        EMPLOYEE AVAILABILITY
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[203px] top-[7323px]">
        MULTI-SECTION PANELS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[203px] top-[13244px]">
        ASSIGNMENT &amp; OWNERSHIP
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[196px] top-[14417px]">
        DEADLINE VISIBILITY
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[198px] top-[16477px]">
        BOTTLENECK IDENTIFICATION
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[198px] top-[17490px]">
        PERMISSION CONTROLS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[198px] top-[17869px]">
        CUSTOMER-FACING UPDATES
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[198px] top-[20381px]">
        MODULE COVERAGE
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[198px] top-[20791px]">
        REALISTIC WORKFLOWS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[469px] h-[41px] absolute left-[198px] top-[20898px]">
        ACCESSIBILITY &amp; PERFORMANCE
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[198px] top-[18838px]">
        CUSTOMER MANAGEMENT
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[198px] top-[19156px]">
        SLA MANAGEMENT
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[198px] top-[19371px]">
        WORKFLOW ADMINISTRATION
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[198px] top-[17975px]">
        RESOLUTION CONTEXT
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[198px] top-[20487px]">
        PRODUCT BREADTH
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[198px] top-[18944px]">
        CASE HANDLING
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[198px] top-[19262px]">
        ANALYTICAL REPORTING
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[198px] top-[19477px]">
        TEAM GOVERNANCE
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[196px] top-[14811px]">
        CAPACITY MONITORING
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[839px] top-[13244px]">
        SEARCH &amp; FILTERING
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[832px] top-[14417px]">
        ESCALATION VISIBILITY
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[834px] top-[16477px]">
        MANAGEMENT REPORTING
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[834px] top-[17490px]">
        TEAM ORGANIZATION
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[834px] top-[17869px]">
        STATUS VISUALIZATION
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[834px] top-[20381px]">
        REUSABLE PATTERNS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[834px] top-[20791px]">
        USABILITY TESTING
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[834px] top-[20898px]">
        ADVANCED CAPABILITIES
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[832px] top-[14811px]">
        PERFORMANCE MONITORING
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[201px] top-[3764px]">
        CUSTOMER SUPPORT AGENTS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[201px] top-[4642px]">
        CONSISTENCY
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[200px] top-[8257px]">
        COLOR
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[445px] h-[41px] absolute left-[200px] top-[21707px]">
        AI-ASSISTED CUSTOMER OPERATIONS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[445px] h-[41px] absolute left-[200px] top-[23685px]">
        AI-ASSISTED CUSTOMER OPERATIONS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[445px] h-[41px] absolute left-[200px] top-[25532px]">
        THE CHALLENGE
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[445px] h-[41px] absolute left-[818px] top-[25532px]">
        THE APPROACH
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[200px] top-[8377px]">
        CARDS &amp; CONTAINERS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[200px] top-[21827px]">
        OMNICHANNEL CONNECTIVITY
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[200px] top-[23805px]">
        WORKFORCE CAPACITY
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[200px] top-[25652px]">
        THE DESIGN
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[818px] top-[25652px]">
        THE VISION
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[200px] top-[23925px]">
        ROLE-ORIENTED VISIBILITY
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[200px] top-[8497px]">
        STATUS INDICATORS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[200px] top-[21947px]">
        CUSTOMER SELF-SERVICE
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[438px] h-[41px] absolute left-[200px] top-[22067px]">
        CROSS-PLATFORM ACCESSIBILITY
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[201px] top-[6752px]">
        GLOBAL NAVIGATION
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[201px] top-[3885px]">
        OPERATIONS MANAGERS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[201px] top-[4763px]">
        REUSABILITY
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[201px] top-[6873px]">
        CONTEXTUAL INFORMATION
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[811px] top-[2582px]">
        {" "}
        DELAYED RESOLUTION
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[811px] top-[7113px]">
        DATA TABLES
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[811px] top-[7218px]">
        ANALYTICAL WORKSPACES
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[811px] top-[7323px]">
        CONTEXTUAL DETAILS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[809px] top-[3764px]">
        TEAM LEADERS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[809px] top-[4642px]">
        INFORMATION DENSITY
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[808px] top-[8257px]">
        TYPOGRAPHY
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[472px] h-[41px] absolute left-[808px] top-[21707px]">
        {" "}
        PREDICTIVE OPERATIONAL INTELLIGENCE
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[472px] h-[41px] absolute left-[808px] top-[23685px]">
        OPERATIONAL INTELLIGENCE
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[808px] top-[8377px]">
        DATA VISUALIZATION
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[419px] h-[41px] absolute left-[808px] top-[21827px]">
        ADVANCED WORKFORCE MANAGEMENT
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[419px] h-[41px] absolute left-[808px] top-[23805px]">
        CONNECTED SLA MANAGEMENT
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[419px] h-[41px] absolute left-[808px] top-[23925px]">
        AUTOMATION-ORIENTED ARCHITECTURE
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[808px] top-[8497px]">
        INTERACTION ELEMENTS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[808px] top-[21947px]">
        {" "}
        ENTERPRISE READINESS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[809px] top-[6752px]">
        CENTRAL WORKSPACE
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[809px] top-[3885px]">
        ADMINISTRATORS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[809px] top-[4763px]">
        CLARITY
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[809px] top-[6873px]">
        GLOBAL ACTIONS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[203px] top-[2703px]">
        SLA VISIBILITY
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[199px] top-[9838px]">
        OPERATIONAL KPI CARDS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[202px] top-[11025px]">
        CUSTOMER IDENTIFICATION
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[202px] top-[11266px]">
        CUSTOMER HISTORY
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[203px] top-[2617px]">
        Customer records, conversations, complaints and service histories are
        distributed across different systems.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[203px] top-[7148px]">
        KPI summaries, charts and activity.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[203px] top-[13069px]">
        Incoming customer requests are brought into one workspace.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[196px] top-[14242px]">
        Overall performance against service commitments.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[198px] top-[16282px]">
        Response-time trends, resolution-time trends, SLA compliance and service
        efficiency.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[839px] top-[13069px]">
        Requests can be organized according to their type and nature.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[832px] top-[14242px]">
        How quickly customer requests receive an initial response.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[834px] top-[16282px]">
        Compare operational performance across teams and identify areas that
        need attention.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[203px] top-[7253px]">
        Customer and case information.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[203px] top-[13174px]">
        Urgent or critical cases can be highlighted.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[196px] top-[14347px]">
        The time required to resolve customer issues.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[198px] top-[16407px]">
        Visualize operational changes and recurring performance patterns.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[198px] top-[17420px]">
        An organized view of team members and their responsibilities
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[198px] top-[17799px]">
        The stages of an ongoing customer-related process.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[198px] top-[20311px]">
        The stages of an ongoing customer-related process.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[198px] top-[20721px]">
        Fully connected workflows across the modules.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[198px] top-[18768px]">
        Operational summaries and performance visibility.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[198px] top-[19086px]">
        Capacity, availability and team performance.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[196px] top-[14741px]">
        Employee workload, available capacity and workload distribution.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[839px] top-[13174px]">
        Pending, active and completed work becomes easier to distinguish.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[832px] top-[14347px]">
        Requests that have violated or are at risk of missing their SLA.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[834px] top-[16407px]">
        Examine employee-level performance, productivity and workload.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[834px] top-[17420px]">
        Different roles that distinguish responsibilities within the
        organization.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[834px] top-[17799px]">
        Completed and pending stages.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[834px] top-[20311px]">
        Completed and pending stages.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[834px] top-[20721px]">
        Functional data services and external system connectivity.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[832px] top-[14741px]">
        Operational status and visibility into who can take additional work.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[203px] top-[7358px]">
        Configuration and management.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[203px] top-[13279px]">
        The responsible employee or team is visible.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[196px] top-[14452px]">
        Approaching deadlines that need employee or manager attention.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[198px] top-[16512px]">
        Highlight areas experiencing delays and declining efficiency.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[198px] top-[17525px]">
        Access to relevant areas of the platform and operational information.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[198px] top-[17904px]">
        Communication and progress information.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[198px] top-[20416px]">
        Multiple operational interface compositions and workspace types.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[198px] top-[20826px]">
        Testing request assignment, case progression, escalation and resolution.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[198px] top-[20933px]">
        Testing navigation, readability, responsiveness and system performance.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[198px] top-[18873px]">
        Profiles, relationship context and history.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[198px] top-[19191px]">
        Commitments, deadlines and escalation visibility.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[198px] top-[19406px]">
        Rules, triage and process management.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[198px] top-[18010px]">
        Information that helps users understand the next steps.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[198px] top-[20522px]">
        Customer, case, workforce, SLA and performance-oriented experiences.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[198px] top-[18979px]">
        Interaction, ownership and resolution context.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[198px] top-[19297px]">
        Trends, comparisons and operational insights.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[198px] top-[19512px]">
        Roles, permissions and administrative controls.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[528px] h-[18px] absolute left-[196px] top-[14846px]">
        Occupied and available capacity, potential shortages and overload
        conditions.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[539px] h-[18px] absolute left-[839px] top-[13279px]">
        Employees can quickly find specific interactions and filter large
        request volumes
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[539px] h-[18px] absolute left-[832px] top-[14452px]">
        Critical cases that may require managerial intervention.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[539px] h-[18px] absolute left-[834px] top-[16512px]">
        Provide structured information to support data-informed decisions.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[539px] h-[18px] absolute left-[834px] top-[17525px]">
        Structured workforce management and team administration.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[539px] h-[18px] absolute left-[834px] top-[17904px]">
        Visual indicators that distinguish different stages.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[539px] h-[18px] absolute left-[834px] top-[20416px]">
        Recurring dashboard, table, information and analytics components
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[539px] h-[18px] absolute left-[834px] top-[20826px]">
        Validation with representative users.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[539px] h-[18px] absolute left-[834px] top-[20933px]">
        AI-powered and predictive functionality.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[539px] h-[18px] absolute left-[832px] top-[14846px]">
        Employee-level operational indicators and workforce efficiency.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[201px] top-[3799px]">
        Need quick access to customer information, assigned requests, previous
        interactions and resolution history.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[201px] top-[4677px]">
        A persistent navigation structure and recognizable interface patterns
        across modules.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[200px] top-[8292px]">
        The dark foundation ensures consistency, lime green highlights primary
        actions and active states, while red signals critical operational
        conditions.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[200px] top-[21742px]">
        Ticket classification, contextual response suggestions, conversation
        summarization and sentiment analysis.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[200px] top-[23720px]">
        Customer management, service management, workforce capacity, SLA
        monitoring, analytics and workflow automation.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[200px] top-[25567px]">
        Fragmented customer and operational management.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[818px] top-[25567px]">
        A centralized enterprise platform connecting service, workforce and
        intelligence.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[200px] top-[8412px]">
        Reusable surfaces organize related information into recognizable groups.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[200px] top-[21862px]">
        Email, WhatsApp, live chat, social messaging and other customer
        communication channels.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[200px] top-[23840px]">
        A dedicated place for workload distribution, resource shortages and
        potential employee overload.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[200px] top-[25687px]">
        A multi-module desktop SaaS experience with shared navigation and
        reusable patterns.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[818px] top-[25687px]">
        An intelligent platform that can help organizations understand
        operations, anticipate problems and make better decisions.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[200px] top-[23960px]">
        Different perspectives for agents, team leaders, operations managers and
        administrators.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[200px] top-[8532px]">
        Consistent status treatments distinguish operational conditions,
        priorities and progress.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[200px] top-[21982px]">
        A portal for ticket creation, progress tracking, knowledge-base access
        and customer feedback.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[200px] top-[22102px]">
        A mobile experience for critical alerts, ticket management, approvals
        and operational monitoring.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[201px] top-[6787px]">
        A persistent sidebar provides access to the platform's major areas,
        maintaining a familiar navigation experience throughout the product.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[201px] top-[3920px]">
        Need a broader understanding of operational performance, recurring
        bottlenecks, service efficiency and workforce utilization.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[201px] top-[4798px]">
        Recurring components and layouts for dashboards, tables, records and
        analytics.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[201px] top-[6908px]">
        Supporting panels and secondary sections provide additional details
        alongside the primary workspace, reducing unnecessary navigation
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[811px] top-[2617px]">
        Requests may remain unnoticed or unresolved without centralized
        monitoring
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[811px] top-[7148px]">
        Records, filters, statuses and actions.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[811px] top-[7253px]">
        Trends, comparisons and performance.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[811px] top-[7358px]">
        Secondary information alongside primary content.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[809px] top-[3799px]">
        Need to monitor team workloads, distribute requests, track service
        commitments and identify issues requiring intervention
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[809px] top-[4677px]">
        Structured workspaces that accommodate complex information without
        unnecessary decoration.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[808px] top-[8292px]">
        A compact, structured hierarchy supports large amounts of information
        without allowing secondary content to compete with important data.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[808px] top-[21742px]">
        SLA breach prediction, workload forecasting, bottleneck identification
        and resource recommendations.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[808px] top-[23720px]">
        A focus on why complaints increase, where teams experience delays and
        which processes need improvement.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[808px] top-[8412px]">
        Graphs and metric cards summarize operational performance and make
        trends easier to identify.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[808px] top-[21862px]">
        Skill-based assignment, automated workload distribution, employee
        scheduling and capacity planning.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[808px] top-[23840px]">
        The opportunity to connect deadlines with triage, prioritization and
        escalation.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[808px] top-[23960px]">
        A foundation for configurable business rules and repeatable operational
        processes.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[808px] top-[8532px]">
        Buttons, filters, tabs, search controls, inputs and contextual actions
        share a common visual language
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[808px] top-[21982px]">
        Advanced permissions, audit logs, single sign-on, security controls and
        organizational governance.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[511px] h-9 absolute left-[809px] top-[6787px]">
        The primary content area adapts to the selected module, displaying
        dashboards, tables, customer data, analytics, and management workflows.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[809px] top-[3920px]">
        Need centralized control over team structures, permissions, roles and
        operational configurations.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[809px] top-[4798px]">
        Clear visual distinctions between operational states, priorities and
        actions.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[809px] top-[6908px]">
        Search, account controls and important actions remain accessible through
        the shared application header.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[203px] top-[2738px]">
        Response and resolution deadlines are difficult to monitor consistently.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[199px] top-[9873px]">
        A quick view of important service indicators and activity.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[202px] top-[11060px]">
        Customer name, profile information, account details and
        customer-specific identifiers.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[202px] top-[11301px]">
        Previous interactions, historical service requests and past
        customer-related activities.
      </p>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[728px] top-[2686px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[724px] top-[9821px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[120px] top-[2807px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[116px] top-[9942px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[696px] h-[108px] absolute left-[119px] top-[11129px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[696px] h-[108px] absolute left-[119px] top-[11370px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[696px] h-[108px] absolute left-[119px] top-[11491px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[696px] h-[108px] absolute left-[119px] top-[11611px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[1202px] h-[108px] absolute left-[120px] top-[2928px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[1202px] h-[108px] absolute left-[116px] top-[10063px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[1243px] h-[108px] absolute left-[119px] top-[5556px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[1243px] h-[108px] absolute left-[119px] top-[5675px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[1243px] h-[108px] absolute left-[119px] top-[5794px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[1243px] h-[108px] absolute left-[119px] top-[5913px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[728px] top-[2687px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[724px] top-[9822px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[120px] top-[2808px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[116px] top-[9943px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[119px] top-[11130px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[119px] top-[11371px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[119px] top-[11492px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[119px] top-[11612px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[120px] top-[2929px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[116px] top-[10064px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[119px] top-[5557px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[119px] top-[5676px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[119px] top-[5795px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[119px] top-[5914px]"></div>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[746px] top-[2695px]">
        4
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[742px] top-[9831px]">
        2
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[138px] top-[2816px]">
        5
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[134px] top-[9952px]">
        3
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[137px] top-[11138px]">
        2
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[137px] top-[11379px]">
        4
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[137px] top-[11500px]">
        5
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[137px] top-[11620px]">
        6
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[138px] top-[2935px]">
        7
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[134px] top-[10073px]">
        5
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[137px] top-[5566px]">
        1
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[137px] top-[5685px]">
        2
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[137px] top-[5804px]">
        3
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[137px] top-[5923px]">
        4
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[811px] top-[2703px]">
        UNEVEN WORKLOADS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[807px] top-[9838px]">
        PERFORMANCE GRAPHS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[203px] top-[2824px]">
        LIMITED INTELLIGENCE
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[199px] top-[9959px]">
        OPERATIONAL ALERTS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[202px] top-[11146px]">
        CUSTOMER METRICS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[202px] top-[11387px]">
        CUSTOMER ALERTS
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[202px] top-[11508px]">
        RELATIONSHIP MONITORING
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[202px] top-[11628px]">
        ACTIVITY TIMELINE
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[203px] top-[2945px]">
        UNCLEAR OWNERSHIP
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[199px] top-[10080px]">
        RECENT ACTIVITY
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[489px] h-[41px] absolute left-[202px] top-[5573px]">
        CUSTOMER &amp; INTERACTION MANAGEMENT
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[489px] h-[41px] absolute left-[202px] top-[5692px]">
        SERVICE MANAGEMENT
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[489px] h-[41px] absolute left-[202px] top-[5811px]">
        {" "}
        WORKFORCE &amp; AUTOMATION
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[489px] h-[41px] absolute left-[202px] top-[5930px]">
        {" "}
        INTELLIGENCE &amp; MONITORING
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[811px] top-[2738px]">
        Some employees receive excessive work while available team capacity
        remains underutilized
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[807px] top-[9873px]">
        Visual summaries of operational trends and changes over time.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[203px] top-[2859px]">
        Management cannot easily understand service efficiency, team performance
        or recurring bottlenecks.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[199px] top-[9994px]">
        Visibility into pending issues, critical incidents and areas requiring
        attention.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[202px] top-[11181px]">
        Financial or account-related indicators, engagement information and
        service-related metrics.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[202px] top-[11422px]">
        Important account conditions and warnings requiring attention
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[202px] top-[11543px]">
        A consolidated view of the customer's history with the organization.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[202px] top-[11663px]">
        Chronological events that help employees follow the development of
        customer-related issues.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[767px] h-[18px] absolute left-[203px] top-[2980px]">
        Without structured assignment and permissions, accountability becomes
        difficult to establish.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[767px] h-[18px] absolute left-[199px] top-[10115px]">
        A view of customer interactions, record updates and important changes.
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-sm w-[847px] h-9 absolute left-[202px] top-[5608px]">
        <span className="text-[#FFF] font-normal">The foundation of the platform. Bringing customer information,
        conversations and individual service requests together.</span> Customer
        profiles &#x2F; Unified inbox &#x2F; Case management
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-sm w-[847px] h-9 absolute left-[202px] top-[5727px]">
        <span className="text-[#FFF] font-normal">The operational layer responsible for organizing, prioritizing and
        resolving incoming requests.</span>{" "}
Shared queues &#x2F; Triage &#x2F; SLA
        monitoring &#x2F; Escalations
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-sm w-[847px] h-9 absolute left-[202px] top-[5846px]">
        <span className="text-[#FFF] font-normal">The internal management layer that supports workload distribution,
        operational consistency and team administration.</span>{" "}
Team capacity &#x2F;
        Workflow rules &#x2F; Permissions
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-sm w-[847px] h-9 absolute left-[202px] top-[5965px]">
        <span className="text-[#FFF] font-normal">The intelligence layer that helps management understand operational
        performance and identify opportunities for improvement.</span> Operational
        analytics &#x2F; KPI monitoring &#x2F; Experience tracking
      </p>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[728px] top-[2808px]"></div>
      <div className="rounded-lg bg-linear-[90deg,rgba(115,115,115,0.20)0%,rgba(56,56,56,0.20)100%] w-[594px] h-[108px] absolute left-[724px] top-[9943px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[728px] top-[2809px]"></div>
      <div className="rounded-lg bg-[#B5F36A] w-[63px] h-[107px] absolute left-[724px] top-[9944px]"></div>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[746px] top-[2817px]">
        6
      </p>
      <p className="text-[#000] font-bebasNeue text-[64px] w-[95px] h-[100px] absolute left-[742px] top-[9953px]">
        4
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[811px] top-[2825px]">
        MANUAL PROCESSES
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-xl font-bold w-[311px] h-[41px] absolute left-[807px] top-[9960px]">
        TEAM PERFORMANCE
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-9 absolute left-[811px] top-[2860px]">
        Assignments, prioritization and escalations can consume unnecessary
        employee time.
      </p>
      <p className="text-[#FFF] font-plusJakartaSans text-sm opacity-[71%] w-[493px] h-[18px] absolute left-[807px] top-[9995px]">
        A summary of workforce activity and operational progress.
      </p>
      <div className="rounded-[9px] border border-[#BBB] bg-[#000] shadow-[0013.8px8pxrgba(255,255,255,0.25)] w-[1252px] h-[135px] absolute left-[117px] top-[8041px]"></div>
      <div className="rounded-l-[9px] rounded-r-none border border-[#BBB] bg-[#080A08] w-[313px] h-[135px] absolute left-[117px] top-[8041px]"></div>
      <div className="border border-[#BBB] bg-[#1C241F] w-[313px] h-[135px] absolute left-[430px] top-[8041px]"></div>
      <div className="border border-[#BBB] bg-[#A8F467] w-[313px] h-[135px] absolute left-[742px] top-[8041px]"></div>
      <div className="rounded-l-none rounded-r-[9px] border border-[#BBB] bg-[#FFF] w-[313px] h-[135px] absolute left-[1055px] top-[8041px]"></div>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[1206px] h-[41px] absolute left-[146px] top-[8068px]">
        #080A08
      </p>
      <p className="text-[#B5F36A] font-plusJakartaSans text-xl font-bold w-[1206px] h-[41px] absolute left-[456px] top-[8068px]">
        #1C241F
      </p>
      <p className="text-[#1C241F] font-plusJakartaSans text-xl font-bold w-[1206px] h-[41px] absolute left-[766px] top-[8068px]">
        #A8F467
      </p>
      <p className="text-[#080A08] font-plusJakartaSans text-xl font-bold w-[1206px] h-[41px] absolute left-[1076px] top-[8068px]">
        #BBBBBB
      </p>
      <img
        src="/images/Virgo%20laptop.png"
        className="w-[773px] h-[505px] absolute left-[688px] top-[211px] max-w-none"
        alt="Virgo laptop"
      />
      <img
        src="/images/Virgo%20laptop.png"
        className="w-[773px] h-[505px] absolute left-[370px] top-[9229px] max-w-none"
        alt="Virgo laptop"
      />
      <div className="w-[767px] h-[230px] absolute left-[77px] top-[183px]">
        <div className="w-[230px] h-[230px] absolute -left-0 -top-0">
          <img
            src="/images/Virgo%20symbol.png"
            className="w-[220px] h-[220px] absolute left-0 top-0 max-w-none"
            alt="Virgo symbol"
          />
        </div>
        <p className="flex flex-col justify-center text-[#B5F36A] font-pixelifySans text-9xl font-semibold leading-[52.78px] w-[714px] h-[124px] absolute left-[53px] top-[54px] text-center tracking-[0.0097em]">
          VIRGO
        </p>
      </div>
      <img
        src="/images/Section%209%20image.png"
        className="w-[557px] h-[767px] absolute left-[842px] top-[10815px] max-w-none"
        alt="Section 9 image"
      />
      <img
        src="/images/Section%2010%20screen%20set.png"
        className="w-[1267px] h-[616px] absolute left-[113px] top-[12284px] max-w-none"
        alt="Section 10 screen set"
      />
      <img
        src="/images/Section%2010%20screen%20set.png"
        className="w-[1267px] h-[616px] absolute left-[113px] top-[15558px] max-w-none"
        alt="Section 10 screen set"
      />
      <img
        src="/images/Section%2014%20screen%20set.png"
        className="w-[562px] h-[1057px] absolute left-[814px] top-[18637px] max-w-none"
        alt="Section 14 screen set"
      />
      <img
        src="/images/Section%2019%20prototype%20screenshot.png"
        className="w-[1289px] h-[631px] absolute left-[105px] top-[24605px] max-w-none"
        alt="Section 19 prototype screenshot"
      />
      </div>
    </main>
  );
}
