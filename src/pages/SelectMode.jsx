import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setMode } from '../redux/resumeSlice';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase } from 'lucide-react';

const SelectMode = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleSelect = (mode) => {
        dispatch(setMode(mode));
        navigate('/builder');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="max-w-4xl w-full">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Resume Builder</h1>
                    <p className="text-lg text-gray-600">Choose a template to get started with your professional resume</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Fresher Option */}
                    <motion.div
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleSelect('fresher')}
                        className="bg-white rounded-2xl p-8 shadow-xl cursor-pointer border-2 border-transparent hover:border-blue-500 transition-all group"
                    >
                        <div className="h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                            <GraduationCap className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Fresher / Student</h2>
                        <p className="text-gray-600">Perfect for students, interns, and recent graduates. Highlights education and academic projects.</p>
                    </motion.div>

                    {/* Experienced Option */}
                    <motion.div
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleSelect('experienced')}
                        className="bg-white rounded-2xl p-8 shadow-xl cursor-pointer border-2 border-transparent hover:border-indigo-500 transition-all group"
                    >
                        <div className="h-16 w-16 bg-indigo-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-indigo-600 transition-colors">
                            <Briefcase className="w-8 h-8 text-indigo-600 group-hover:text-white transition-colors" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Experienced Professional</h2>
                        <p className="text-gray-600">Tailored for working professionals. Emphasizes work history, skills, and achievements.</p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default SelectMode;
