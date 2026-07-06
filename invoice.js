// ======================================================
// DOWNLOAD PDF
// ======================================================

downloadBtn.addEventListener("click", function () {

    if (items.length === 0) {

        alert("Please add at least one item.");

        return;

    }

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF("p", "mm", "a4");

    let y = 20;

    // ======================================================
    // COMPANY HEADER
    // ======================================================

    doc.setFont("helvetica", "bold");

    doc.setFontSize(20);

    doc.text("BUSHRA FURNITURE", 105, y, { align: "center" });

    y += 8;

    doc.setFontSize(11);

    doc.setFont("helvetica", "normal");

    doc.text("Furniture Estimation & Invoice", 105, y, { align: "center" });

    y += 12;

    // ======================================================
    // INVOICE DETAILS
    // ======================================================

    doc.setFont("helvetica", "bold");

    doc.text("Invoice No :", 15, y);

    doc.setFont("helvetica", "normal");

    doc.text(invoiceNo.value, 42, y);

    doc.setFont("helvetica", "bold");

    doc.text("Date :", 140, y);

    doc.setFont("helvetica", "normal");

    doc.text(invoiceDate.value, 155, y);

    y += 8;

    // ======================================================
    // CUSTOMER DETAILS
    // ======================================================

    doc.setFont("helvetica", "bold");

    doc.text("Customer :", 15, y);

    doc.setFont("helvetica", "normal");

    doc.text(customerName.value || "-", 42, y);

    y += 8;

    doc.setFont("helvetica", "bold");

    doc.text("Phone :", 15, y);

    doc.setFont("helvetica", "normal");

    doc.text(phone.value || "-", 42, y);

    y += 12;

    // ======================================================
    // TABLE HEADER
    // ======================================================

    doc.setFillColor(37, 99, 235);

    doc.rect(10, y - 5, 190, 8, "F");

    doc.setTextColor(255, 255, 255);

    doc.setFont("helvetica", "bold");

    doc.setFontSize(9);

    doc.text("No", 12, y);

    doc.text("Item", 22, y);

    doc.text("Size", 70, y);

    doc.text("Qty", 102, y);

    doc.text("Area", 118, y);

    doc.text("Rate(Sq.Ft)", 145, y);

    doc.text("Amount", 173, y);

    doc.setTextColor(0, 0, 0);

    y += 10;
        // ======================================================
    // PRINT ITEMS
    // ======================================================

    let grandTotal = 0;

    items.forEach(function (data, index) {

        // Page Break
        if (y > 270) {

            doc.addPage();

            y = 20;

            doc.setFillColor(37, 99, 235);

            doc.rect(10, y - 5, 190, 8, "F");

            doc.setTextColor(255, 255, 255);

            doc.setFont("helvetica", "bold");

            doc.setFontSize(9);

            doc.text("No", 12, y);

            doc.text("Item", 22, y);

            doc.text("Size", 70, y);

            doc.text("Qty", 102, y);

            doc.text("Area", 118, y);

            doc.text("Rate(Sq.Ft)", 145, y);

            doc.text("Amount", 173, y);

            doc.setTextColor(0, 0, 0);

            y += 10;

        }

        let size = "-";
        let area = "-";

        if (data.type === "area") {

            size = data.length + " × " + data.breadth;

            area = data.area.toFixed(2);

        }

        grandTotal += data.amount;

        doc.setFont("helvetica", "normal");

        doc.setFontSize(9);

        doc.text(String(index + 1), 12, y);

        doc.text(data.item, 22, y);

        doc.text(size, 70, y);

        doc.text(String(data.quantity), 102, y);

        doc.text(area, 118, y);

        doc.text("Rs" + data.rate.toFixed(2), 145, y);

        doc.text("Rs" + data.amount.toFixed(2), 173, y);

        y += 8;

        // Draw Row Line

        doc.setDrawColor(220);

        doc.line(10, y - 3, 200, y - 3);

    });

    y += 5;
        // ======================================================
    // GRAND TOTAL
    // ======================================================

    if (y > 250) {

        doc.addPage();

        y = 20;

    }

    y += 5;

    doc.setFont("helvetica", "bold");

    doc.setFontSize(11);

    doc.text("Grand Total :", 135, y);

    doc.text("Rs " + grandTotal.toFixed(2), 170, y);

    y += 18;


   


    // ======================================================
    // THANK YOU
    // ======================================================

    doc.setFont("helvetica", "italic");

    doc.setFontSize(11);

    doc.text(
        "Thank you for choosing Bushra Furniture!",
        105,
        y,
        { align: "center" }
    );

    y += 8;

    doc.setFontSize(9);

    doc.text(
        "We appreciate your business.",
        105,
        y,
        { align: "center" }
    );


    // ======================================================
    // SAVE PDF
    // ======================================================

    doc.save("Invoice_" + invoiceNo.value + ".pdf");

});