import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { staggerChildren, staggerContainer } from "../../animations/animations";
import BioHeadshot from "./components/BioHeadshot";

const PlayerProfile = () => {
  const { playerId } = useParams()

  return(
    <motion.div
      className="player-game-container"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="player-headshot-bio">
        <BioHeadshot playerId={playerId} type="Profile"/>
      </motion.div>
    </motion.div>
  )
}

export default PlayerProfile;