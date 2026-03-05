import { useEffect, useState } from "react";
import * as pdfjsLib from "pdfjs-dist";
import worker from "pdfjs-dist/build/pdf.worker?url";

pdfjsLib.GlobalWorkerOptions.workerSrc = worker;

export default function PDFToImage() {
  const [image, setImage] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    const loadPDF = async () => {
      const pdf = await pdfjsLib.getDocument("/book.pdf").promise;

      setTotalPages(pdf.numPages);

      const page = await pdf.getPage(pageNumber);

      const scale = 2;
      const viewport = page.getViewport({ scale });

      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d");

      canvas.height = viewport.height;
      canvas.width = viewport.width;

      await page.render({
        canvasContext: context,
        viewport,
      }).promise;

      const imageData = canvas.toDataURL("image/png");
      setImage(imageData);
    };

    loadPDF();
  }, [pageNumber]); // 🔥 re-run when pageNumber changes

  const nextPage = () => {
    if (pageNumber < totalPages) {
      setPageNumber(prev => prev + 1);
    }
  };

  const prevPage = () => {
    if (pageNumber > 1) {
      setPageNumber(prev => prev - 1);
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      {image && (
        <img
          src={image}
          alt="PDF Page"
          style={{ width: "80%", marginBottom: "20px" }}
        />
      )}

      <div>
        <button onClick={prevPage} disabled={pageNumber === 1}>
          Previous
        </button>

        <span style={{ margin: "0 15px" }}>
          Page {pageNumber} / {totalPages}
        </span>

        <button onClick={nextPage} disabled={pageNumber === totalPages}>
          Next
        </button>
      </div>
    </div>
  );
}
