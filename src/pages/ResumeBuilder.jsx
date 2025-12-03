import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import {
    updatePersonalInfo, updateSkills, updateLanguages, updateInterests,
    addEducation, removeEducation, updateEducation,
    addExperience, removeExperience, updateExperience,
    addProject, removeProject, updateProject,
    addCertification, removeCertification, updateCertification,
    setTemplate
} from '../redux/resumeSlice';
import ResumePreview from '../components/ResumePreview';
import TemplateOne from '../components/TemplateOne';
import TemplateTwo from '../components/TemplateTwo';
import InputField from '../components/InputField';
import SectionWrapper from '../components/SectionWrapper';
import { printResume } from '../utils/headlessPrint';
import { Download, Layout, ChevronLeft, Plus, Trash2, Save } from 'lucide-react';

const ResumeBuilder = () => {
    const dispatch = useDispatch();
    const { resumeData, selectedTemplate, mode } = useSelector((state) => state.resume);
    const [activeTab, setActiveTab] = useState('personal');

    const handlePrint = () => {
        const ResumeComponent = selectedTemplate === 'template1' ? TemplateOne : TemplateTwo;
        printResume(
            <div className="bg-white w-[210mm] min-h-[297mm] p-8">
                <ResumeComponent data={resumeData} mode={mode} />
            </div>
        );
    };

    const tabs = [
        { id: 'personal', label: 'Personal' },
        { id: 'education', label: 'Education' },
        { id: 'experience', label: 'Experience' },
        { id: 'skills', label: 'Skills' },
        { id: 'projects', label: 'Projects' },
        { id: 'certifications', label: 'Certifications' },
        { id: 'other', label: 'Other' },
    ];

    return (
        <div className="flex h-screen bg-gray-100 overflow-hidden">
            {/* Left Side - Form */}
            <div className="w-full lg:w-1/2 flex flex-col h-full border-r border-gray-200 bg-gray-50">
                {/* Header */}
                <div className="bg-white p-4 border-b border-gray-200 flex justify-between items-center shadow-sm z-10">
                    <div className="flex items-center gap-3">
                        <Link to="/" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                            <ChevronLeft className="w-5 h-5 text-gray-600" />
                        </Link>
                        <h1 className="text-xl font-bold text-gray-800">Editor</h1>
                    </div>
                    <div className="flex gap-2">
                        <select
                            value={selectedTemplate}
                            onChange={(e) => dispatch(setTemplate(e.target.value))}
                            className="px-3 py-2 border rounded-md text-sm bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none"
                        >
                            <option value="template1">Classic (ATS)</option>
                            <option value="template2">Modern</option>
                        </select>
                        <button
                            onClick={handlePrint}
                            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors text-sm font-medium shadow-sm"
                        >
                            <Download className="w-4 h-4" /> Export PDF
                        </button>
                    </div>
                </div>

                {/* Tabs */}
                <div className="bg-white border-b border-gray-200 px-4 overflow-x-auto scrollbar-hide">
                    <div className="flex gap-6 min-w-max">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`py-4 text-sm font-medium border-b-2 transition-colors ${activeTab === tab.id
                                    ? 'border-blue-600 text-blue-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700'
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Form Content */}
                <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
                    <div className="max-w-2xl mx-auto">
                        {/* Personal Info */}
                        {activeTab === 'personal' && (
                            <SectionWrapper title="Personal Information">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <InputField
                                        label="Full Name"
                                        value={resumeData.personalInfo.fullName}
                                        onChange={(e) => dispatch(updatePersonalInfo({ fullName: e.target.value }))}
                                    />
                                    <InputField
                                        label="Job Title"
                                        value={resumeData.personalInfo.jobTitle}
                                        onChange={(e) => dispatch(updatePersonalInfo({ jobTitle: e.target.value }))}
                                    />
                                    <InputField
                                        label="Email"
                                        value={resumeData.personalInfo.email}
                                        onChange={(e) => dispatch(updatePersonalInfo({ email: e.target.value }))}
                                    />
                                    <InputField
                                        label="Phone"
                                        value={resumeData.personalInfo.phone}
                                        onChange={(e) => dispatch(updatePersonalInfo({ phone: e.target.value }))}
                                    />
                                    <InputField
                                        label="Location"
                                        value={resumeData.personalInfo.location}
                                        onChange={(e) => dispatch(updatePersonalInfo({ location: e.target.value }))}
                                    />
                                    <InputField
                                        label="LinkedIn"
                                        value={resumeData.personalInfo.linkedin}
                                        onChange={(e) => dispatch(updatePersonalInfo({ linkedin: e.target.value }))}
                                    />
                                    <InputField
                                        label="Portfolio"
                                        value={resumeData.personalInfo.portfolio}
                                        onChange={(e) => dispatch(updatePersonalInfo({ portfolio: e.target.value }))}
                                    />
                                    <InputField
                                        label="GitHub"
                                        value={resumeData.personalInfo.github || ''}
                                        onChange={(e) => dispatch(updatePersonalInfo({ github: e.target.value }))}
                                    />
                                </div>
                                <div className="mt-4">
                                    <label className="text-sm font-medium text-gray-700 mb-1 block">Professional Summary</label>
                                    <textarea
                                        rows="4"
                                        value={resumeData.personalInfo.summary}
                                        onChange={(e) => dispatch(updatePersonalInfo({ summary: e.target.value }))}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                    />
                                </div>
                            </SectionWrapper>
                        )}

                        {/* Education */}
                        {activeTab === 'education' && (
                            <SectionWrapper title="Education">
                                {resumeData.education.map((edu) => (
                                    <div key={edu.id} className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200 relative group">
                                        <button
                                            onClick={() => dispatch(removeEducation(edu.id))}
                                            className="absolute top-2 right-2 p-1 text-red-500 hover:bg-red-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <InputField
                                                label="Degree"
                                                value={edu.degree}
                                                onChange={(e) => dispatch(updateEducation({ id: edu.id, field: 'degree', value: e.target.value }))}
                                            />
                                            <InputField
                                                label="College/University"
                                                value={edu.college}
                                                onChange={(e) => dispatch(updateEducation({ id: edu.id, field: 'college', value: e.target.value }))}
                                            />
                                            <InputField
                                                label="Year"
                                                value={edu.year}
                                                onChange={(e) => dispatch(updateEducation({ id: edu.id, field: 'year', value: e.target.value }))}
                                            />
                                            <InputField
                                                label="Score (GPA/%)"
                                                value={edu.score}
                                                onChange={(e) => dispatch(updateEducation({ id: edu.id, field: 'score', value: e.target.value }))}
                                            />
                                        </div>
                                    </div>
                                ))}
                                <button
                                    onClick={() => dispatch(addEducation())}
                                    className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-blue-500 hover:text-blue-500 transition-colors flex items-center justify-center gap-2 font-medium"
                                >
                                    <Plus className="w-4 h-4" /> Add Education
                                </button>
                            </SectionWrapper>
                        )}

                        {/* Experience */}
                        {activeTab === 'experience' && (
                            <SectionWrapper title="Work Experience">
                                {resumeData.experience.map((exp) => (
                                    <div key={exp.id} className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200 relative group">
                                        <button
                                            onClick={() => dispatch(removeExperience(exp.id))}
                                            className="absolute top-2 right-2 p-1 text-red-500 hover:bg-red-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                            <InputField
                                                label="Role"
                                                value={exp.role}
                                                onChange={(e) => dispatch(updateExperience({ id: exp.id, field: 'role', value: e.target.value }))}
                                            />
                                            <InputField
                                                label="Company"
                                                value={exp.company}
                                                onChange={(e) => dispatch(updateExperience({ id: exp.id, field: 'company', value: e.target.value }))}
                                            />
                                            <InputField
                                                label="Dates"
                                                value={exp.dates}
                                                onChange={(e) => dispatch(updateExperience({ id: exp.id, field: 'dates', value: e.target.value }))}
                                            />
                                        </div>
                                        <div>
                                            <label className="text-sm font-medium text-gray-700 mb-1 block">Responsibilities (Bullet points)</label>
                                            <textarea
                                                rows="4"
                                                value={exp.responsibilities}
                                                onChange={(e) => dispatch(updateExperience({ id: exp.id, field: 'responsibilities', value: e.target.value }))}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                                placeholder="• Achieved X by doing Y..."
                                            />
                                        </div>
                                    </div>
                                ))}
                                <button
                                    onClick={() => dispatch(addExperience())}
                                    className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-blue-500 hover:text-blue-500 transition-colors flex items-center justify-center gap-2 font-medium"
                                >
                                    <Plus className="w-4 h-4" /> Add Experience
                                </button>
                            </SectionWrapper>
                        )}

                        {/* Skills */}
                        {activeTab === 'skills' && (
                            <SectionWrapper title="Skills">
                                <div className="space-y-4">
                                    <div>
                                        <label className="text-sm font-medium text-gray-700 mb-1 block">Technical Skills</label>
                                        <textarea
                                            rows="3"
                                            value={resumeData.skills.technical}
                                            onChange={(e) => dispatch(updateSkills({ technical: e.target.value }))}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                            placeholder="React, Node.js, Python..."
                                        />
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-gray-700 mb-1 block">Soft Skills</label>
                                        <textarea
                                            rows="3"
                                            value={resumeData.skills.soft}
                                            onChange={(e) => dispatch(updateSkills({ soft: e.target.value }))}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                            placeholder="Leadership, Communication..."
                                        />
                                    </div>
                                </div>
                            </SectionWrapper>
                        )}

                        {/* Projects */}
                        {activeTab === 'projects' && (
                            <SectionWrapper title="Projects">
                                {resumeData.projects.map((proj) => (
                                    <div key={proj.id} className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200 relative group">
                                        <button
                                            onClick={() => dispatch(removeProject(proj.id))}
                                            className="absolute top-2 right-2 p-1 text-red-500 hover:bg-red-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                            <InputField
                                                label="Project Title"
                                                value={proj.title}
                                                onChange={(e) => dispatch(updateProject({ id: proj.id, field: 'title', value: e.target.value }))}
                                            />
                                            <InputField
                                                label="Tech Stack"
                                                value={proj.techStack}
                                                onChange={(e) => dispatch(updateProject({ id: proj.id, field: 'techStack', value: e.target.value }))}
                                            />
                                            <InputField
                                                label="Link (GitHub/Live)"
                                                value={proj.link}
                                                onChange={(e) => dispatch(updateProject({ id: proj.id, field: 'link', value: e.target.value }))}
                                            />
                                        </div>
                                        <div>
                                            <label className="text-sm font-medium text-gray-700 mb-1 block">Description</label>
                                            <textarea
                                                rows="3"
                                                value={proj.description}
                                                onChange={(e) => dispatch(updateProject({ id: proj.id, field: 'description', value: e.target.value }))}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                            />
                                        </div>
                                    </div>
                                ))}
                                <button
                                    onClick={() => dispatch(addProject())}
                                    className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-blue-500 hover:text-blue-500 transition-colors flex items-center justify-center gap-2 font-medium"
                                >
                                    <Plus className="w-4 h-4" /> Add Project
                                </button>
                            </SectionWrapper>
                        )}

                        {/* Certifications */}
                        {activeTab === 'certifications' && (
                            <SectionWrapper title="Certifications">
                                {resumeData.certifications.map((cert, index) => (
                                    <div key={index} className="flex gap-2 mb-3">
                                        <input
                                            type="text"
                                            value={cert}
                                            onChange={(e) => dispatch(updateCertification({ index, value: e.target.value }))}
                                            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                            placeholder="Certification Name"
                                        />
                                        <button
                                            onClick={() => dispatch(removeCertification(index))}
                                            className="p-2 text-red-500 hover:bg-red-50 rounded-md transition-colors"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                ))}
                                <button
                                    onClick={() => dispatch(addCertification())}
                                    className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-blue-500 hover:text-blue-500 transition-colors flex items-center justify-center gap-2 font-medium"
                                >
                                    <Plus className="w-4 h-4" /> Add Certification
                                </button>
                            </SectionWrapper>
                        )}

                        {/* Other */}
                        {activeTab === 'other' && (
                            <SectionWrapper title="Additional Sections">
                                <div className="space-y-4">
                                    <div>
                                        <label className="text-sm font-medium text-gray-700 mb-1 block">Languages</label>
                                        <textarea
                                            rows="2"
                                            value={resumeData.languages}
                                            onChange={(e) => dispatch(updateLanguages(e.target.value))}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                            placeholder="English, Spanish..."
                                        />
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-gray-700 mb-1 block">Interests</label>
                                        <textarea
                                            rows="2"
                                            value={resumeData.interests}
                                            onChange={(e) => dispatch(updateInterests(e.target.value))}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                            placeholder="Reading, Traveling..."
                                        />
                                    </div>
                                </div>
                            </SectionWrapper>
                        )}
                    </div>
                </div>
            </div>

            {/* Right Side - Preview */}
            <div className="hidden lg:block w-1/2 bg-gray-200 h-full overflow-hidden">
                <ResumePreview />
            </div>
        </div>
    );
};

export default ResumeBuilder;
