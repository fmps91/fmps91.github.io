import { useState } from 'react';
import { defaultOptions, loadConfig } from '../../utils/local';


export const useGeneratePDF = () => {
    const [isGenerating, setIsGenerating] = useState(false);
    const [isFile, setIsFile] = useState(0);
    const [error, setError] = useState(null);

    const generatePDF = async (e) => {

        console.log("options useGeneratePDF", loadConfig());

        const options = loadConfig() || defaultOptions;

        const {
            fileName,
            elementSelector,
            pageNumber,
            quality,
            alignOption,
        } = options;

        // Detectar automáticamente qué modo está activo (CV o ATS)
        const atsElement = document.querySelector('#ats');
        const cvElement = document.querySelector('#container');

        // Usar el selector configurado si está disponible, sino detectar automáticamente
        let element;
        if (elementSelector && elementSelector !== 'body') {
            element = document.querySelector(elementSelector);
        } else {
            // Auto-detectar según qué modo está visible
            if (atsElement && atsElement.offsetParent !== null) {
                element = atsElement;
                element = document.body;
                setIsFile(1);
                console.log('Modo ATS detectado, usando .main-panel');
            } else if (cvElement && cvElement.offsetParent !== null) {
                element = cvElement;
                //element = document.body;
                setIsFile(2);
                console.log('Modo CV detectado, usando #container');
            } else {
                element = document.body;
                setIsFile(0);
                console.log('Ningún modo detectado, usando document.body');
            }
        }

        if (e && typeof e.preventDefault === 'function') {
            e.preventDefault();
        }

        setIsGenerating(true);
        setError(null);

        try {
            const { jsPDF } = window.jspdf;
                const pdf = new jsPDF({
                    compress: true,
                    unit: 'mm',
                    format: 'a4',
                    orientation: 'portrait',
                });

            if (pageNumber > 1) {
                

                const pdfWidth = pdf.internal.pageSize.getWidth();
                const pdfHeight = pdf.internal.pageSize.getHeight();

                // Capturar el elemento completo una vez
                const canvas = await html2canvas(element, {
                    scale: 1,
                    useCORS: true,
                    backgroundColor: '#ffffff',
                    logging: false,
                });

                // Calcular la altura de cada sección del canvas
                const sectionHeight = canvas.height / pageNumber;

                // Procesar cada sección como una página
                for (let i = 0; i < pageNumber; i++) {
                    // Agregar nueva página si no es la primera
                    if (i > 0) {
                        pdf.addPage();
                    }

                    // Crear un canvas temporal para extraer la sección
                    const tempCanvas = document.createElement('canvas');
                    tempCanvas.width = canvas.width;
                    tempCanvas.height = sectionHeight;
                    const tempCtx = tempCanvas.getContext('2d');

                    // Extraer la porción de imagen correspondiente
                    tempCtx.drawImage(
                        canvas,
                        0, i * sectionHeight,  // source x, y
                        canvas.width, sectionHeight,  // source width, height
                        0, 0,  // dest x, y
                        canvas.width, sectionHeight  // dest width, height
                    );

                    const imgData = tempCanvas.toDataURL('image/jpeg', quality);

                    // Calcular el aspect ratio de esta sección específica
                    const sectionAspectRatio = tempCanvas.width / tempCanvas.height;
                    const pdfAspectRatio = pdfWidth / pdfHeight;

                    let imgWidth, imgHeight;

                    if (sectionAspectRatio > pdfAspectRatio) {
                        imgWidth = pdfWidth;
                        imgHeight = pdfWidth / sectionAspectRatio;
                    } else {
                        imgHeight = pdfHeight;
                        imgWidth = pdfHeight * sectionAspectRatio;
                    }

                    // Calcular offset según la alineación
                    const config = {
                        'left': {
                            offsetX: 0,
                            offsetY: 0
                        },
                        'right': {
                            offsetX: pdfWidth - imgWidth,
                            offsetY: 0
                        },
                        'center': {
                            offsetX: (pdfWidth - imgWidth) / 2,
                            offsetY: (pdfHeight - imgHeight) / 2
                        }
                    };
                    const { offsetX, offsetY } = config[alignOption];

                    // Agregar imagen
                    pdf.addImage(
                        imgData,
                        'JPEG',
                        offsetX,
                        offsetY,
                        imgWidth,
                        imgHeight,
                        undefined,
                        'FAST'
                    );

                    // Agregar links clicables - versión simplificada
                    const links = element.querySelectorAll('a');
                    const elementRect = element.getBoundingClientRect();

                    // Calcular la escala
                    const scaleX = imgWidth / elementRect.width;
                    const scaleY = imgHeight / elementRect.height;

                    // Calcular qué parte del elemento corresponde a esta página
                    const domSectionHeight = elementRect.height / pageNumber;
                    const sectionStartY = i * domSectionHeight;
                    const sectionEndY = sectionStartY + domSectionHeight;

                    links.forEach((link) => {
                        const rect = link.getBoundingClientRect();
                        const linkCenterY = rect.top - elementRect.top + (rect.height / 2);

                        // Solo agregar links que están en esta sección
                        if (linkCenterY >= sectionStartY && linkCenterY < sectionEndY) {
                            const relX = rect.left - elementRect.left;
                            const relY = rect.top - elementRect.top - sectionStartY;

                            const x = offsetX + relX * scaleX;
                            const y = offsetY + relY * scaleY;
                            const w = rect.width * scaleX;
                            const h = rect.height * scaleY;

                            if (link.href) {
                                pdf.link(x, y, w, h, { url: link.href });
                            }
                        }
                    });
                }

            } else if (pageNumber === 1) {

                const canvas = await html2canvas(element, {
                    scale: 1, // ⬆️ subido de 1 → 2 para mejor calidad
                    useCORS: true,
                    backgroundColor: '#ffffff',
                    logging: false,
                });

                const imgData = canvas.toDataURL('image/jpeg', quality); // ⬆️ 0.4 → 0.9

                const pdfWidth = pdf.internal.pageSize.getWidth();
                const pdfHeight = pdf.internal.pageSize.getHeight();

                const imgAspectRatio = canvas.width / canvas.height;
                const pdfAspectRatio = pdfWidth / pdfHeight;

                let imgWidth, imgHeight;
                //let offsetX, offsetY;

                if (imgAspectRatio > pdfAspectRatio) {
                    imgWidth = pdfWidth;
                    imgHeight = pdfWidth / imgAspectRatio;
                } else {
                    imgHeight = pdfHeight;
                    imgWidth = pdfHeight * imgAspectRatio;
                }


                const config = {
                    'left': {
                        offsetX: 0,
                        offsetY: 0
                    },
                    'right': {
                        offsetX: pdfWidth - imgWidth,
                        offsetY: 0
                    },
                    'center': {
                        offsetX: (pdfWidth - imgWidth) / 2,
                        offsetY: (pdfHeight - imgHeight) / 2
                    }
                };

                const { offsetX, offsetY } = config[alignOption];


                // 1️⃣ PRIMERO la imagen → queda por debajo
                pdf.addImage(
                    imgData,
                    'JPEG',
                    offsetX,
                    offsetY,
                    imgWidth,
                    imgHeight,
                    undefined,
                    'FAST'
                );

                // 2️⃣ DESPUÉS los links → quedan por encima y son clicables
                const links = element.querySelectorAll('a');
                const elementRectL = element.getBoundingClientRect();

                // ⚠️ Escala real: basada en el tamaño dibujado, NO en pdfWidth
                const scaleXL = imgWidth / elementRectL.width;
                const scaleYL = imgHeight / elementRectL.height;

                links.forEach((link) => {
                    const rect = link.getBoundingClientRect();

                    const x = offsetX + (rect.left - elementRectL.left) * scaleXL;
                    const y = offsetY + (rect.top - elementRectL.top) * scaleYL;
                    const w = rect.width * scaleXL;
                    const h = rect.height * scaleYL;

                    if (link.href) {
                        pdf.link(x, y, w, h, { url: link.href });
                    }
                });

            }


            pdf.save(fileName);


            
        } catch (err) {
            console.error('Error al generar el PDF:', err);
            console.log(err);
            setError(err);
        } finally {
            setIsGenerating(false);
        }

    };

    return { generatePDF, isGenerating, error };
};