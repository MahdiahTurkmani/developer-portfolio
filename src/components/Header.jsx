
import { motion } from "framer-motion";
import { header } from "framer-motion/client";

const quotes = [

  "Code. Create. Inspire.",

  "Dream big and build bigger.",

  "React makes the web beautiful.",

  "Design is intelligence made visible."

];

function Header({ message }) {

  const randomQuote =
    quotes[
      Math.floor(
        Math.random() * quotes.length
      )
    ];

  return (

      <motion.header
  id="home"
  className="header"

  initial={{
    opacity:0,
    y:80
  }}

  animate={{
    opacity:1,
    y:0
  }}

  transition={{
    duration:1
  }}

>

      <div className="hero-content">

        <h1>
          Mahdia Turkmani
        </h1>

        <p>
          {message}
        </p>

        <span>
          {randomQuote}
        </span>

      </div>

    </motion.header>

  );
}

export default Header;