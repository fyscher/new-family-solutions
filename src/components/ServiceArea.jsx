import "../static/css/sections.css";
import { motion } from "motion/react";

const sectionVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const ServiceArea = () => (
  <motion.section
    className="section section--tinted"
    style={{ textAlign: "center" }}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
    variants={sectionVariants}
  >
    <span className="section-label">Where we serve</span>
    <h2 className="section-heading">
      Rooted in Edmonton. Here for your community.
    </h2>
    <p className="section-sub">
      We provide in-home support throughout the Edmonton region and
      surrounding areas — coming to you, wherever you call home.
    </p>
  </motion.section>
);

export default ServiceArea;
