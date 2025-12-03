import React from 'react';
import { motion } from 'framer-motion';

const SectionWrapper = ({ children, title, delay = 0 }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay }}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6"
        >
            <h3 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">{title}</h3>
            {children}
        </motion.div>
    );
};

export default SectionWrapper;
