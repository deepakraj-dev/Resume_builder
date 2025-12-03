import React from 'react';
import { createRoot } from 'react-dom/client';

export const printResume = (component) => {
    // 1. Create a hidden iframe
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);

    // 2. Get the iframe's document
    const doc = iframe.contentWindow.document;

    // 3. Collect all styles from the main document
    // We need to copy both <link rel="stylesheet"> and <style> tags
    const links = Array.from(document.querySelectorAll('link[rel="stylesheet"]'))
        .map(link => link.outerHTML)
        .join('');

    const styles = Array.from(document.querySelectorAll('style'))
        .map(style => style.outerHTML)
        .join('');

    // 4. Write the initial HTML structure
    doc.open();
    doc.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Resume</title>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            ${links}
            ${styles}
            <style>
                /* Force A4 size and print settings */
                @page {
                    size: A4;
                    margin: 0;
                }
                body {
                    margin: 0;
                    padding: 0;
                    -webkit-print-color-adjust: exact !important;
                    print-color-adjust: exact !important;
                }
                #root {
                    width: 100%;
                    height: 100%;
                }
            </style>
        </head>
        <body>
            <div id="print-root"></div>
        </body>
        </html>
    `);
    doc.close();

    // 5. Render the React component into the iframe
    // We use a slight delay to ensure styles are loaded (especially external stylesheets)
    setTimeout(() => {
        const printRoot = doc.getElementById('print-root');
        const root = createRoot(printRoot);

        root.render(component);

        // 6. Wait for rendering to finish, then print
        // We give it a small buffer for images/fonts to settle
        setTimeout(() => {
            iframe.contentWindow.focus();
            iframe.contentWindow.print();

            // Cleanup after print (optional, but good for memory)
            // We can remove it after a delay or listen for focus back
            // For now, we leave it or remove it after a long timeout
            setTimeout(() => {
                document.body.removeChild(iframe);
            }, 1000);
        }, 500);
    }, 100);
};
