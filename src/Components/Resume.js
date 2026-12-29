import React, { useEffect, useState } from "react";
import { BsDownload } from "react-icons/bs";
import { Document, Page, pdfjs } from "react-pdf";
import pdf from "../Thirumalai-E-Resume.pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import "react-pdf/dist/esm/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;

const Resume = () => {
  const [wid, setWid] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1024
  );

  useEffect(() => {
    const handleResize = () => setWid(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const scale = wid < 500 ? 0.52 : wid < 768 ? 0.72 : 1;

  return (
    <div className="ResumePage">
      <Document
        file={pdf}
        className="resumeview"
        loading={<p>Loading resume…</p>}
        error={<p>Unable to preview PDF. Use the download button below.</p>}
      >
        <Page pageNumber={1} scale={scale} />
      </Document>

      <a
        href={pdf}
        target="_blank"
        rel="noopener noreferrer"
        download="Thirumalai-E-Resume.pdf"
        className="downloadCV resume-button-1"
      >
        <BsDownload />
        <span>Download CV</span>
      </a>
    </div>
  );
};

export default Resume;
