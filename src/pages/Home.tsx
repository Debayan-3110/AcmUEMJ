import React from "react";
import { motion } from "framer-motion";
import { Hero } from "../components/sections/Hero";
import { About } from "../components/sections/About";
import { Announcement } from "../components/sections/Announcement";
import { Events } from "../components/sections/Events";

export const Home: React.FC = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full"
        >
            <Hero />
            <About />
            <Announcement />
            <Events />
        </motion.div>
    );
};
export default Home;
