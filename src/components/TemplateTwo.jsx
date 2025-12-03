import React from 'react';

const TemplateTwo = ({ data, mode }) => {
    const { personalInfo, education, experience, skills, projects, certifications, languages, interests } = data;

    return (
        <div className="flex h-full bg-white font-sans text-sm">
            {/* Sidebar */}
            <aside className="w-1/3 bg-slate-800 text-white p-6 flex flex-col gap-6">
                <div className="text-center">
                    <h1 className="text-2xl font-bold uppercase tracking-wider mb-2">{personalInfo.fullName}</h1>
                    <p className="text-slate-300 font-medium">{personalInfo.jobTitle}</p>
                </div>

                <div className="space-y-2 text-xs text-slate-300">
                    {personalInfo.email && <div className="flex items-center gap-2"><span>📧</span> {personalInfo.email}</div>}
                    {personalInfo.phone && <div className="flex items-center gap-2"><span>📱</span> {personalInfo.phone}</div>}
                    {personalInfo.location && <div className="flex items-center gap-2"><span>📍</span> {personalInfo.location}</div>}
                    {personalInfo.linkedin && <div className="flex items-center gap-2"><span>🔗</span> {personalInfo.linkedin}</div>}
                    {personalInfo.github && <div className="flex items-center gap-2"><span>💻</span> {personalInfo.github}</div>}
                    {personalInfo.portfolio && <div className="flex items-center gap-2"><span>🌐</span> {personalInfo.portfolio}</div>}
                </div>

                {/* Skills */}
                {skills && (
                    <div>
                        <h3 className="text-white font-bold uppercase border-b border-slate-600 pb-1 mb-2">Skills</h3>
                        <div className="mb-3">
                            <p className="font-semibold text-slate-400 mb-1">Technical</p>
                            <p className="text-slate-300 leading-relaxed">{skills.technical}</p>
                        </div>
                        <div>
                            <p className="font-semibold text-slate-400 mb-1">Soft Skills</p>
                            <p className="text-slate-300 leading-relaxed">{skills.soft}</p>
                        </div>
                    </div>
                )}

                {/* Education */}
                {education && education.length > 0 && (
                    <div>
                        <h3 className="text-white font-bold uppercase border-b border-slate-600 pb-1 mb-2">Education</h3>
                        {education.map((edu) => (
                            <div key={edu.id} className="mb-3">
                                <p className="font-bold text-white">{edu.degree}</p>
                                <p className="text-slate-300">{edu.college}</p>
                                <div className="flex justify-between text-xs text-slate-400 mt-1">
                                    <span>{edu.year}</span>
                                    {edu.score && <span>{edu.score}</span>}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Languages */}
                {languages && (
                    <div>
                        <h3 className="text-white font-bold uppercase border-b border-slate-600 pb-1 mb-2">Languages</h3>
                        <p className="text-slate-300">{languages}</p>
                    </div>
                )}
            </aside>

            {/* Main Content */}
            <main className="w-2/3 p-8 text-gray-800">
                {/* Summary */}
                {personalInfo.summary && (
                    <section className="mb-6">
                        <h2 className="text-lg font-bold uppercase text-slate-800 border-b-2 border-slate-800 pb-1 mb-3">Profile</h2>
                        <p className="text-gray-700 leading-relaxed text-justify">{personalInfo.summary}</p>
                    </section>
                )}

                {/* Experience */}
                {experience && experience.length > 0 && (
                    <section className="mb-6">
                        <h2 className="text-lg font-bold uppercase text-slate-800 border-b-2 border-slate-800 pb-1 mb-3">{mode === 'fresher' ? 'Internships / Academic Projects' : 'Work Experience'}</h2>
                        {experience.map((exp) => (
                            <div key={exp.id} className="mb-4">
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-bold text-gray-900 text-base">{exp.role}</h3>
                                    <span className="text-sm font-semibold text-slate-600">{exp.dates}</span>
                                </div>
                                <p className="text-slate-700 font-medium mb-2">{exp.company}</p>
                                <ul className="list-disc list-inside text-gray-700 space-y-1">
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
                    <section className="mb-6">
                        <h2 className="text-lg font-bold uppercase text-slate-800 border-b-2 border-slate-800 pb-1 mb-3">Projects</h2>
                        {projects.map((proj) => (
                            <div key={proj.id} className="mb-4">
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-bold text-gray-900">
                                        {proj.title}
                                    </h3>
                                    {proj.link && <a href={`https://${proj.link}`} target="_blank" rel="noreferrer" className="text-blue-600 text-xs hover:underline">{proj.link}</a>}
                                </div>
                                <p className="text-xs text-slate-500 font-medium mb-1">Stack: {proj.techStack}</p>
                                <p className="text-gray-700">{proj.description}</p>
                            </div>
                        ))}
                    </section>
                )}

                {/* Certifications */}
                {certifications && certifications.length > 0 && (
                    <section className="mb-6">
                        <h2 className="text-lg font-bold uppercase text-slate-800 border-b-2 border-slate-800 pb-1 mb-3">Certifications</h2>
                        <ul className="list-disc list-inside text-gray-700">
                            {certifications.map((cert, index) => (
                                cert && <li key={index}>{cert}</li>
                            ))}
                        </ul>
                    </section>
                )}

                {/* Interests */}
                {interests && (
                    <section>
                        <h2 className="text-lg font-bold uppercase text-slate-800 border-b-2 border-slate-800 pb-1 mb-3">Interests</h2>
                        <p className="text-gray-700">{interests}</p>
                    </section>
                )}
            </main>
        </div>
    );
};

export default TemplateTwo;
