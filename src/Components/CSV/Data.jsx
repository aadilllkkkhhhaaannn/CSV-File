import React from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { CSVLink } from "react-csv";

const Button = ({ data }) => {
  const downloadPDF = () => {
    const doc = new jsPDF();

    // what we have to need in api from data
    const headers = ["#", "name", "price", "description", "category"];

    // convert data to row
    const rows = data.map((item, index) => [
      index + 1,
      item.title,
      item.name,
      item.description,
      item.category,
      `$${item.price.toFixed(2)}`,
    ]);

    autoTable(doc, {
      head: [headers],
      body: rows,
      startY: 20,
    });

    doc.save("data.pdf");
  };

  return (
    <>
      <div>
        <CSVLink data={data} filename="data.csv">
          Download CSV
        </CSVLink>

        <button onClick={downloadPDF}>Download PDF</button>
      </div>
    </>
  );
};

export default Button;
