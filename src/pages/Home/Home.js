import './Home.css';
import { imgPath } from '../../utils/utilityFunctions';
import { Icon } from '@iconify/react/dist/iconify.js';
import TextUp from '../../components/TextUp';
import CountUp from '../../components/CountUp';
import SplitText from "../../components/SplitText";
import BgParticles from '../../components/BgParticles';
import QuantumCore from '../../components/QuantumCore/QuantumCore';

import Hsponsors from '../../components/Hsponsors/Hsponsors';
import Carousel from '../../components/Carousel/Carousel';
import Merch from '../../components/Merch/Merch';

const Home = () => {
  const texts = [
    "Gear up for IIITG’s ultimate tech carnival",
    "Where ideas converge, and entropy unfolds"
  ];

  const click = (e, page, sectionId = null) => {
    e.preventDefault();
    window.location.hash = page;
    if (sectionId) {
      setTimeout(() => {
        const section = document.getElementById(sectionId);
        if (section) section.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    } else {
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 50);
    }
  };

  return (
    <>
      <main className="home">
        <section className="h-hero-content">
          <div className="h-hero-mask">
            <BgParticles />
          </div>
          <div aria-hidden="true" />

          <div className="h-hero">
            <div className="h-hero-wrapper">
              <div className="h-hero-title">
                <div className="h-hero-badge">
                  <span className="h-badge-dot" aria-hidden="true" />
                  <span>Oct 25–26, 2025 | IIIT Guwahati</span>
                </div>

                <div className="h-title-wrap">
                  <h1 className="h-title-heading">
                    <SplitText
                      tag="span"
                      text="ENTROPY"
                      className="h-title-text"
                      delay={20}
                      duration={0.65}
                      ease="power3.out"
                      splitType="chars"
                      from={{ opacity: 0, y: 36 }}
                      to={{ opacity: 1, y: 0 }}
                      threshold={0.1}
                      rootMargin="0px"
                      textAlign="left"
                      onLetterAnimationComplete={() => { }}
                    />
                    <span className="h-title-subrow">
                      <SplitText
                        tag="span"
                        text="2025"
                        className="h-title-year"
                        delay={90}
                        duration={0.65}
                        ease="power3.out"
                        splitType="chars"
                        from={{ opacity: 0, y: 28 }}
                        to={{ opacity: 1, y: 0 }}
                        threshold={0.1}
                        rootMargin="0px"
                        textAlign="left"
                        onLetterAnimationComplete={() => { }}
                      />
                      <span className="h-edition-pill">Quantum Edition</span>
                    </span>
                  </h1>

                  <div className="h-hero-tagline">
                    <TextUp texts={texts} intervalTime={4000} animDuration={350} />
                  </div>

                  <div className="h-hero-des-wrap">
                    <SplitText
                      tag="p"
                      text="IIITG's biggest tech fest of the year, packed with workshops, thrilling competitions, and exciting prizes."
                      className="h-hero-des"
                      delay={40}
                      duration={0.6}
                      ease="power3.out"
                      splitType="lines"
                      from={{ opacity: 0, y: 24 }}
                      to={{ opacity: 1, y: 0 }}
                      threshold={0.1}
                      rootMargin="0px"
                      textAlign="left"
                      onLetterAnimationComplete={() => { }}
                    />
                  </div>
                </div>

                <div className="h-hero-btns">
                  <button
                    type="button"
                    onClick={(e) => click(e, "events", "eventTimeline")}
                    className="h-regBtn"
                  >
                    <span>Register Now</span>
                    <Icon icon="lucide:arrow-up-right" className="h-btn-icon" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => click(e, "events", "eventCarousel")}
                    className="h-eventBtn"
                  >
                    <span>Explore Events</span>
                  </button>
                </div>

                <div className="h-hero-updates">
                  <div className="blink" aria-hidden="true" />
                  <div className="h-hero-live">
                    Registration Closed
                  </div>
                </div>
              </div>

              <div className="h-hero-anime">
                <QuantumCore />
              </div>
            </div>
          </div>
        </section>

        <section className="h-description">
          <div className="main-title">
            <span className='title-dark'>Discover</span>
            <span className='title-light'>The Chaos</span>
            <span className='title-ruler'></span>
          </div>

          <div className="h-des-textbox">
            <div className="des-text">
              <h3 className="text-title">Entropy: A fusion of code, creativity, innovation, and competition.</h3>

              <div className="text-content">
                <p>
                  Entropy is the annual tech fest of IIIT Guwahati — where innovation, creativity, and technology collide. Built by students, for students, it unites brilliant minds from across the region to compete, collaborate, and create.
                </p>
                <p>
                  From coding battles and robotics to AI showcases, gaming, hackathons, and startup pitches — Entropy is more than a fest, it’s a full-blown tech experience.
                </p>
                <p>
                  This year, Entropy returns bigger and bolder with a theme centered on Quantum Tech — challenging you to break boundaries and build what’s next.
                </p>
              </div>

              <div className="features">
                <div className="feature">
                  <div className="feature-icon">
                    <Icon icon="fa6-solid:trophy" />
                  </div>
                  <div className="feature-data">
                    <h4>Competitive Events</h4>
                    <p>Challenge yourself in hackathons, coding battles, and tech quizzes.</p>
                  </div>
                </div>
                <div className="feature">
                  <div className="feature-icon">
                    <Icon icon="zondicons:mic" />
                  </div>
                  <div className="feature-data">
                    <h4>Thought Leadership</h4>
                    <p>Keynotes and panel discussions from industry pioneers.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="des-image" style={{ backgroundImage: `url(${imgPath("HomeDes.png")})` }} />
          </div>

          <div className="stats appear">
            <div className="stat">
              <div className="stat-value">
                <CountUp
                  from={0}
                  to={5}
                  separator=","
                  direction="up"
                  duration={1}
                  className="count-up-text"
                />+
              </div>
              <div className="stat-tag">
                <p>Speakers</p>
              </div>
            </div>

            <div className="stat">
              <div className="stat-value">
                <CountUp
                  from={0}
                  to={10}
                  separator=","
                  direction="up"
                  duration={1}
                  className="count-up-text"
                />+
              </div>
              <div className="stat-tag">
                <p>Events</p>
              </div>
            </div>

            <div className="stat">
              <div className="stat-value">
                <CountUp
                  from={0}
                  to={250}
                  separator=","
                  direction="up"
                  duration={1}
                  className="count-up-text"
                />+
              </div>
              <div className="stat-tag">
                <p>Participants</p>
              </div>
            </div>

            <div className="stat">
              <div className="stat-value">
                ₹<CountUp
                  from={0}
                  to={20}
                  separator=","
                  direction="up"
                  duration={1}
                  className="count-up-text"
                />K+
              </div>
              <div className="stat-tag">
                <p>Prize Pool</p>
              </div>
            </div>
          </div>
        </section>

        <section className='home-carousel appear'>
          <div className="main-title">
            <span className='title-dark'>Featured</span>
            <span className='title-light'>Events</span>
            <span className='title-ruler'></span>
          </div>

          <div className="carousel">
            <Carousel />
          </div>
        </section>

        <section className='merch-section appear'>
          <div className="main-title">
            <span className='title-dark'>Grab</span>
            <span className='title-light'>The Chaos</span>
            <span className='title-ruler'></span>
          </div>
          <div className="merch-container">
            <Merch />
          </div>
        </section>

        <section className='sponsors-section'>
          <div className="main-title appear">
            <span className='title-dark'>Our</span>
            <span className='title-light'>Sponsors</span>
            <span className='title-ruler'></span>
          </div>
          <div className="speaker-container">
            <Hsponsors />
          </div>
        </section>
      </main>
    </>
  );
};

export default Home;
