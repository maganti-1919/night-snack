import React from "react";
import { Link } from "react-router-dom";
import { HiOutlineArrowRight } from "react-icons/hi";

const About = () => {
  return (
    <>
      <section className="about" id="about">
        <div className="container">
          <div className="banner">
            <div className="top">
              <h1 className="heading">ABOUT US</h1>
              <p>The only thing we're serious about is food.</p>
            </div>
            <p className="mid">
          At NightSnacks, we understand the hunger struggles of students and 
          night-shift workers who crave something delicious after hours when most 
          canteens and cafés are closed. Our mission began with a simple idea — to 
          make late-night snacking convenient, affordable, and satisfying for everyone 
          studying, working, or just chilling at night. We noticed a common problem: 
          limited food options, long delivery times, and unhealthy instant meals dominating 
          the night scene. That’s why NightSnacks was born — to offer freshly made, hygienic 
          snacks, beverages, and light meals right when you need them most. Whether 
          you’re pulling an all-nighter for exams or working on a project, NightSnacks
           keeps your energy up with quick, tasty, and reliable bites that make late 
           nights a little easier
            </p>
            <Link to={"/"}>
              Explore Menu{" "}
              <span>
                <HiOutlineArrowRight />
              </span>
            </Link>
          </div>
          <div className="banner">
            <img src="about.png" alt="about" />
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
