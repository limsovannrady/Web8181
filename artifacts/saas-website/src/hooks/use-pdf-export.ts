import { useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export function usePdfExport() {
  const [exporting, setExporting] = useState(false);

  const exportToPdf = async () => {
    setExporting(true);
    try {
      const main = document.querySelector("main");
      const footer = document.querySelector("footer");
      const navbar = document.querySelector("nav");

      const allSections: Element[] = [];
      if (main) {
        const children = Array.from(main.children);
        allSections.push(...children);
      }
      if (footer) allSections.push(footer);

      if (allSections.length === 0) {
        const body = document.body;
        const canvas = await html2canvas(body, {
          scale: 2,
          useCORS: true,
          allowTaint: true,
          backgroundColor: "#ffffff",
          logging: false,
          ignoreElements: (el) => el === navbar,
        });
        const imgData = canvas.toDataURL("image/jpeg", 0.95);
        const pdf = new jsPDF({ orientation: "landscape", unit: "px", format: [1920, 1080] });
        pdf.addImage(imgData, "JPEG", 0, 0, 1920, 1080);
        pdf.save("flowline-website.pdf");
        return;
      }

      const PDF_WIDTH = 1920;
      const PDF_HEIGHT = 1080;

      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "px",
        format: [PDF_WIDTH, PDF_HEIGHT],
        compress: true,
      });

      for (let i = 0; i < allSections.length; i++) {
        const section = allSections[i] as HTMLElement;
        const sectionHeight = section.scrollHeight;
        const sectionWidth = section.scrollWidth || document.body.scrollWidth;

        const canvas = await html2canvas(section, {
          scale: 2,
          useCORS: true,
          allowTaint: true,
          backgroundColor: "#ffffff",
          logging: false,
          width: sectionWidth,
          height: sectionHeight,
          windowWidth: 1920,
        });

        const imgData = canvas.toDataURL("image/jpeg", 0.92);
        const imgWidth = PDF_WIDTH;
        const imgHeight = (canvas.height / canvas.width) * imgWidth;

        if (i > 0) pdf.addPage([PDF_WIDTH, PDF_HEIGHT], "landscape");

        let yOffset = 0;
        const pageHeight = PDF_HEIGHT;

        if (imgHeight <= pageHeight) {
          const yStart = (pageHeight - imgHeight) / 2;
          pdf.addImage(imgData, "JPEG", 0, yStart, imgWidth, imgHeight);
        } else {
          while (yOffset < imgHeight) {
            if (yOffset > 0) pdf.addPage([PDF_WIDTH, PDF_HEIGHT], "landscape");
            pdf.addImage(imgData, "JPEG", 0, -yOffset, imgWidth, imgHeight);
            yOffset += pageHeight;
          }
        }
      }

      pdf.save("flowline-website.pdf");
    } catch (err) {
      console.error("PDF export failed:", err);
    } finally {
      setExporting(false);
    }
  };

  return { exportToPdf, exporting };
}
