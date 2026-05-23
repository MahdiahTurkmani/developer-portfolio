import { useState } from "react";

function About() {

  const [showMore, setShowMore] =
    useState(false);

  return (

    <section className="about" id="about">

      <h2>
        About Me
      </h2>

      <p>
        I am a passionate frontend
        developer who loves building
        modern and interactive web
        applications using React.
      </p>

      {
        showMore && (

          <p className="extra-text">

            My goal is to become a
            world-class software engineer,
            work internationally,
            and create beautiful digital
            experiences for people.

          </p>

        )
      }

      <button
        className="about-btn"
        onClick={() =>
          setShowMore(!showMore)
        }
      >

        {
          showMore
          ? "Show Less"
          : "Show More"
        }

      </button>

      <div className="hobbies">

        <h3>
          Hobbies
        </h3>

        <ul>

          <li>
            UI/UX Design
          </li>

          <li>
            Reading Books
          </li>

          <li>
            Learning Programming
          </li>

          <li>
            Building Projects
          </li>

        </ul>

      </div>

    </section>

  );
}

export default About;