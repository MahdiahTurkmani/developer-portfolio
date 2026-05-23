
import { motion } from "framer-motion";
function Profile({
  name,
  title,
  bio
}) {

  return (

    <motion.section

  className="profile"

  initial={{
    opacity:0,
    x:-100
  }}

  whileInView={{
    opacity:1,
    x:0
  }}

  transition={{
    duration:1
  }}

>
      <div className="profile-card">

        <img
          src="https://i.pravatar.cc/300"
          alt="Mahdia Profile"
        />

        <div className="profile-info">

          <h2>
            {name}
          </h2>

          <h4>
            {title}
          </h4>

          <p>
            {bio}
          </p>

        </div>

      </div>

    </motion.section>
  );
}

export default Profile;