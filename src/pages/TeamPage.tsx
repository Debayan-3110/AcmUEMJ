import React from "react";
import { motion } from "framer-motion";
import { Team } from "../components/sections/Team";

export const TeamPage: React.FC = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full pt-16"
        >
            <Team />
        </motion.div>
    );
};
export default TeamPage;
