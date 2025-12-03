export const downloadPDF = async (elementRef, fileName = 'resume.pdf') => {
    if (!elementRef.current) return;

    try {
        // Dynamic imports to prevent build/load issues
        const html2canvasModule = await import('html2canvas');
        const html2canvas = html2canvasModule.default || html2canvasModule;

        const jsPDFModule = await import('jspdf');
        const jsPDF = jsPDFModule.jsPDF || jsPDFModule.default || jsPDFModule;

        const element = elementRef.current;

        // Create canvas from the element
        const canvas = await html2canvas(element, {
            scale: 2, // Higher scale for better quality
            useCORS: true, // Handle cross-origin images
            logging: false,
            backgroundColor: '#ffffff',
            windowWidth: element.scrollWidth,
            windowHeight: element.scrollHeight
        });

        // Calculate dimensions
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF({
            orientation: 'portrait',
            unit: 'mm',
            format: 'a4'
        });

        const imgWidth = 210; // A4 width in mm
        const imgHeight = (canvas.height * imgWidth) / canvas.width;

        // Add image to PDF
        pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);

        // Save PDF
        pdf.save(fileName);
    } catch (error) {
        console.error('Error generating PDF:', error);
        alert('Failed to load PDF libraries. Please RESTART your development server (npm run dev) to pick up the new dependencies.');
    }
};
