import React, { forwardRef } from 'react';
import { useSelector } from 'react-redux';
import TemplateOne from './TemplateOne';
import TemplateTwo from './TemplateTwo';

const ResumePreview = forwardRef((props, ref) => {
    const { resumeData, selectedTemplate } = useSelector((state) => state.resume);

    return (
        <div className="h-full w-full bg-gray-200 p-8 overflow-y-auto flex justify-center items-start shadow-inner">
            <div
                ref={ref}
                id="resume-preview"
                className="print-content bg-white shadow-2xl w-[210mm] min-h-[297mm] origin-top transform scale-[0.6] sm:scale-[0.7] md:scale-[0.8] lg:scale-[0.9] xl:scale-100 transition-transform duration-300"
                style={{ width: '210mm', minHeight: '297mm' }}
            >
                {selectedTemplate === 'template1' ? (
                    <TemplateOne data={resumeData} mode={useSelector((state) => state.resume.mode)} />
                ) : (
                    <TemplateTwo data={resumeData} mode={useSelector((state) => state.resume.mode)} />
                )}
            </div>
        </div>
    );
});

ResumePreview.displayName = 'ResumePreview';

export default ResumePreview;
