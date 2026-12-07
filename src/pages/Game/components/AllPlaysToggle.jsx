import { motion } from "framer-motion";
import { toggleAllPlays } from "../../../animations/animations";

const ALL_TOGGLE = [
  "Q1", 
  "Q2", 
  "Q3", 
  "Q4", 
  "All"
];

const AllPlaysToggle = ({allToggleSelection, setAllToggleSelection}) => {

  return(
    <div className="all-toggle-container">
      {ALL_TOGGLE.map((toggle) => (
        <motion.div 
          className="all-toggle"
          variants={toggleAllPlays}
          initial="false"
          animate={toggle === allToggleSelection ? "active" : "inactive"}
          onClick={() => setAllToggleSelection(toggle)}
        >
          {toggle}
        </motion.div>
      ))}
    </div>
  )
}

export default AllPlaysToggle;