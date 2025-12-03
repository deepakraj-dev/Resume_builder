import React from 'react';

const TemplateOne = ({ data, mode }) => {
    const { personalInfo, education, experience, skills, projects, certifications, languages, interests } = data;

    return (
        <div className="p-8 bg-white text-gray-800 font-sans text-sm leading-relaxed h-full">
            {/* Header */}
            <header className="border-b-2 border-gray-800 pb-4 mb-4">
                <h1 className="text-3xl font-bold uppercase tracking-wide text-gray-900">{personalInfo.fullName}</h1>
                <p className="text-lg font-medium text-gray-700 mt-1">{personalInfo.jobTitle}</p>
                <div className="flex flex-wrap gap-3 mt-2 text-gray-600 text-xs">
                    {personalInfo.email && <span>{personalInfo.email}</span>}
                    {personalInfo.phone && <span>| {personalInfo.phone}</span>}
                    {personalInfo.location && <span>| {personalInfo.location}</span>}
                    {personalInfo.linkedin && <span>| {personalInfo.linkedin}</span>}
                    {personalInfo.github && <span>| {personalInfo.github}</span>}
                    {personalInfo.portfolio && <span>| {personalInfo.portfolio}</span>}
                </div>
            </header>

            {/* Summary */}
            {personalInfo.summary && (
                <section className="mb-4">
                    <h2 className="text-base font-bold uppercase border-b border-gray-300 mb-2">Professional Summary</h2>
                    <p className="text-gray-700 text-justify">{personalInfo.summary}</p>
                </section>
            )}

            {/* Experience */}
            {experience && experience.length > 0 && (
                <section className="mb-4">
                    <h2 className="text-base font-bold uppercase border-b border-gray-300 mb-2">{mode === 'fresher' ? 'Internships / Academic Projects' : 'Work Experience'}</h2>
                    {experience.map((exp) => (
                        <div key={exp.id} className="mb-3">
                            <div className="flex justify-between items-baseline">
                                <h3 className="font-bold text-gray-800">{exp.role}</h3>
                                <span className="text-gray-600 italic text-xs">{exp.dates}</span>
                            </div>
                            <p className="font-semibold text-gray-700 text-xs">{exp.company}</p>
                            <ul className="list-disc list-inside mt-1 text-gray-700 space-y-1">
                                {exp.responsibilities.split('\n').map((line, i) => (
                                    line.trim() && <li key={i}>{line.trim()}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </section>
            )}

            {/* Projects */}
            {projects && projects.length > 0 && (
                <section className="mb-4">
                    <h2 className="text-base font-bold uppercase border-b border-gray-300 mb-2">Projects</h2>
                    {projects.map((proj) => (
                        <div key={proj.id} className="mb-3">
                            <div className="flex justify-between items-baseline">
                                <h3 className="font-bold text-gray-800">
                                    {proj.title}
                                    {proj.link && <a href={`https://${proj.link}`} target="_blank" rel="noreferrer" className="text-blue-600 ml-1 text-xs font-normal">({proj.link})</a>}
                                </h3>
                            </div>
                            <p className="text-xs text-gray-600 italic mb-1">Stack: {proj.techStack}</p>
                            <p className="text-gray-700">{proj.description}</p>
                        </div>
                    ))}
                </section>
            )}

            {/* Education */}
            {education && education.length > 0 && (
                <section className="mb-4">
                    <h2 className="text-base font-bold uppercase border-b border-gray-300 mb-2">Education</h2>
                    {education.map((edu) => (
                        <div key={edu.id} className="mb-2">
                            <div className="flex justify-between items-baseline">
                                <h3 className="font-bold text-gray-800">{edu.college}</h3>
                                <span className="text-gray-600 italic text-xs">{edu.year}</span>
                            </div>
                            <p className="text-gray-700">{edu.degree} {edu.score && <span>- {edu.score}</span>}</p>
                        </div>
                    ))}
                </section>
            )}

            {/* Skills */}
            {skills && (
                <section className="mb-4">
                    <h2 className="text-base font-bold uppercase border-b border-gray-300 mb-2">Skills</h2>
                    <div className="grid grid-cols-1 gap-2">
                        <div>
                            <span className="font-bold text-gray-800">Technical: </span>
                            <span className="text-gray-700">{skills.technical}</span>
                        </div>
                        <div>
                            <span className="font-bold text-gray-800">Soft Skills: </span>
                            <span className="text-gray-700">{skills.soft}</span>
                        </div>
                    </div>
                </section>
            )}

            {/* Certifications */}
            {certifications && certifications.length > 0 && (
                <section className="mb-4">
                    <h2 className="text-base font-bold uppercase border-b border-gray-300 mb-2">Certifications</h2>
                    <ul className="list-disc list-inside text-gray-700">
                        {certifications.map((cert, index) => (
                            cert && <li key={index}>{cert}</li>
                        ))}
                    </ul>
                </section>
            )}

            {/* Additional */}
            <div className="grid grid-cols-2 gap-4">
                {languages && (
                    <section>
                        <h2 className="text-base font-bold uppercase border-b border-gray-300 mb-2">Languages</h2>
                        <p className="text-gray-700">{languages}</p>
                    </section>
                )}
                {interests && (
                    <section>
                        <h2 className="text-base font-bold uppercase border-b border-gray-300 mb-2">Interests</h2>
                        <p className="text-gray-700">{interests}</p>
                    </section>
                )}
            </div>
        </div>
    );
};

export default TemplateOne;
