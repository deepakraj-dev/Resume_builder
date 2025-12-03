import { createSlice } from '@reduxjs/toolkit';
import { fresherResume, experiencedResume } from '../utils/dummyData';

const initialState = {
    mode: 'fresher', // 'fresher' or 'experienced'
    selectedTemplate: 'template1',
    resumeData: fresherResume,
};

const resumeSlice = createSlice({
    name: 'resume',
    initialState,
    reducers: {
        setMode: (state, action) => {
            state.mode = action.payload;
            state.resumeData = action.payload === 'fresher' ? fresherResume : experiencedResume;
        },
        setTemplate: (state, action) => {
            state.selectedTemplate = action.payload;
        },
        updatePersonalInfo: (state, action) => {
            state.resumeData.personalInfo = { ...state.resumeData.personalInfo, ...action.payload };
        },
        updateSkills: (state, action) => {
            state.resumeData.skills = { ...state.resumeData.skills, ...action.payload };
        },
        updateLanguages: (state, action) => {
            state.resumeData.languages = action.payload;
        },
        updateInterests: (state, action) => {
            state.resumeData.interests = action.payload;
        },
        // Education
        addEducation: (state) => {
            state.resumeData.education.push({
                id: Date.now(),
                degree: '',
                college: '',
                score: '',
                year: '',
            });
        },
        removeEducation: (state, action) => {
            state.resumeData.education = state.resumeData.education.filter(edu => edu.id !== action.payload);
        },
        updateEducation: (state, action) => {
            const { id, field, value } = action.payload;
            const index = state.resumeData.education.findIndex(edu => edu.id === id);
            if (index !== -1) {
                state.resumeData.education[index][field] = value;
            }
        },
        // Experience
        addExperience: (state) => {
            state.resumeData.experience.push({
                id: Date.now(),
                role: '',
                company: '',
                dates: '',
                responsibilities: '',
            });
        },
        removeExperience: (state, action) => {
            state.resumeData.experience = state.resumeData.experience.filter(exp => exp.id !== action.payload);
        },
        updateExperience: (state, action) => {
            const { id, field, value } = action.payload;
            const index = state.resumeData.experience.findIndex(exp => exp.id === id);
            if (index !== -1) {
                state.resumeData.experience[index][field] = value;
            }
        },
        // Projects
        addProject: (state) => {
            state.resumeData.projects.push({
                id: Date.now(),
                title: '',
                description: '',
                techStack: '',
                link: '',
            });
        },
        removeProject: (state, action) => {
            state.resumeData.projects = state.resumeData.projects.filter(proj => proj.id !== action.payload);
        },
        updateProject: (state, action) => {
            const { id, field, value } = action.payload;
            const index = state.resumeData.projects.findIndex(proj => proj.id === id);
            if (index !== -1) {
                state.resumeData.projects[index][field] = value;
            }
        },
        // Certifications
        addCertification: (state) => {
            state.resumeData.certifications.push('');
        },
        removeCertification: (state, action) => {
            state.resumeData.certifications = state.resumeData.certifications.filter((_, index) => index !== action.payload);
        },
        updateCertification: (state, action) => {
            const { index, value } = action.payload;
            state.resumeData.certifications[index] = value;
        },
    },
});

export const {
    setMode,
    setTemplate,
    updatePersonalInfo,
    updateSkills,
    updateLanguages,
    updateInterests,
    addEducation,
    removeEducation,
    updateEducation,
    addExperience,
    removeExperience,
    updateExperience,
    addProject,
    removeProject,
    updateProject,
    addCertification,
    removeCertification,
    updateCertification,
} = resumeSlice.actions;

export default resumeSlice.reducer;
