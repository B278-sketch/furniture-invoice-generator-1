// ======================================================
// ELEMENTS
// ======================================================

const invoiceNo = document.getElementById("invoiceNo");
const invoiceDate = document.getElementById("invoiceDate");

const customerName = document.getElementById("customerName");
const phone = document.getElementById("phone");

const itemType = document.getElementById("itemType");

const itemName = document.getElementById("itemName");

const length = document.getElementById("length");
const breadth = document.getElementById("breadth");

const quantity = document.getElementById("quantity");
const rate = document.getElementById("rate");

const areaDisplay = document.getElementById("areaDisplay");
const amountDisplay = document.getElementById("amountDisplay");

const rateLabel = document.getElementById("rateLabel");

const addBtn = document.getElementById("addBtn");

const tableBody = document.getElementById("tableBody");

const totalItems = document.getElementById("totalItems");
const grandTotal = document.getElementById("grandTotal");

const clearBtn = document.getElementById("clearBtn");
const printBtn = document.getElementById("printBtn");
const downloadBtn = document.getElementById("downloadBtn");


// ======================================================
// DATA
// ======================================================

let items = [];

let invoiceCounter = 1001;


// ======================================================
// TODAY'S DATE
// ======================================================

invoiceDate.valueAsDate = new Date();

invoiceNo.value = "INV-" + invoiceCounter;


// ======================================================
// AREA FIELDS
// ======================================================

const areaFields = document.querySelectorAll(".area-field");


// ======================================================
// CHANGE ITEM TYPE
// ======================================================

itemType.addEventListener("change", function () {

    if (itemType.value === "fixed") {

        areaFields.forEach(field => {

            field.classList.add("hidden");

        });

        rateLabel.innerHTML = "Rate (₹ / Piece)";

        areaDisplay.value = "-";

    }

    else {

        areaFields.forEach(field => {

            field.classList.remove("hidden");

        });

        rateLabel.innerHTML = "Rate (₹ / Sq.ft)";

        calculateLive();

    }

    calculateAmount();

});


// ======================================================
// ROUND MEASUREMENT
// ======================================================

function roundMeasurement(value){

    value = value.trim();

    if(value === "") return null;

    const parts = value.split(".");

    let inch = parseInt(parts[0]);

    let sooth = 0;

    if(parts.length > 1){

        sooth = parseInt(parts[1][0]);

    }

    if(isNaN(inch)){

        return null;

    }

    if(sooth >= 3){

        inch++;

    }

    return inch;

}


// ======================================================
// AREA CALCULATION
// ======================================================

function calculateArea(lengthValue,breadthValue,qty){

    const l = roundMeasurement(lengthValue);

    const b = roundMeasurement(breadthValue);

    if(l === null || b === null){

        return null;

    }

    const squareInches = l * b;

    const squareFeet = squareInches / 144;

    return squareFeet * qty;

}
// ======================================================
// LIVE AREA CALCULATION
// ======================================================

function calculateLive(){

    if(itemType.value==="fixed"){

        areaDisplay.value="-";

        return;

    }

    const len=length.value.trim();

    const bre=breadth.value.trim();

    const qty=parseInt(quantity.value);

    if(
        len==="" ||
        bre==="" ||
        isNaN(qty)
    ){

        areaDisplay.value="";

        return;

    }

    const area=calculateArea(len,bre,qty);

    if(area===null){

        areaDisplay.value="";

        return;

    }

    areaDisplay.value=area.toFixed(2);

}


// ======================================================
// LIVE AMOUNT CALCULATION
// ======================================================

function calculateAmount(){

    const qty=parseInt(quantity.value);

    const itemRate=parseFloat(rate.value);

    if(
        isNaN(qty) ||
        isNaN(itemRate)
    ){

        amountDisplay.value="";

        return;

    }

    let amount=0;

    if(itemType.value==="area"){

        const area=parseFloat(areaDisplay.value);

        if(isNaN(area)){

            amountDisplay.value="";

            return;

        }

        amount=area*itemRate;

    }

    else{

        amount=qty*itemRate;

    }

    amountDisplay.value="Rs"+amount.toFixed(2);

}


// ======================================================
// LIVE EVENTS
// ======================================================

length.addEventListener("input",function(){

    calculateLive();

    calculateAmount();

});

breadth.addEventListener("input",function(){

    calculateLive();

    calculateAmount();

});

quantity.addEventListener("input",function(){

    calculateLive();

    calculateAmount();

});

rate.addEventListener("input",function(){

    calculateAmount();

});


// ======================================================
// ADD ITEM
// ======================================================

addBtn.addEventListener("click",function(){

    const name=itemName.value.trim();

    const qty=parseInt(quantity.value);

    const itemRate=parseFloat(rate.value);

    if(name===""){

        alert("Please enter item name.");

        return;

    }

    if(isNaN(qty) || qty<=0){

        alert("Please enter valid quantity.");

        return;

    }

    if(isNaN(itemRate)){

        alert("Please enter rate.");

        return;

    }

    let len="-";

    let bre="-";

    let area="-";

    let amount=0;

    // ==========================
    // AREA ITEM
    // ==========================

    if(itemType.value==="area"){

        len=length.value.trim();

        bre=breadth.value.trim();

        if(len==="" || bre===""){

            alert("Please enter Length and Breadth.");

            return;

        }

        area=calculateArea(len,bre,qty);

        if(area===null){

            alert("Invalid measurements.");

            return;

        }

        amount=area*itemRate;

    }

    // ==========================
    // FIXED ITEM
    // ==========================

    else{

        amount=qty*itemRate;

    }

    items.push({

        type:itemType.value,

        item:name,

        length:len,

        breadth:bre,

        quantity:qty,

        area:area,

        rate:itemRate,

        amount:amount

    });

    renderTable();

    itemName.value="";

    length.value="";

    breadth.value="";

    quantity.value=1;

    rate.value="";

    areaDisplay.value="";

    amountDisplay.value="";

    itemName.focus();

});
// ======================================================
// RENDER TABLE
// ======================================================

function renderTable(){

    tableBody.innerHTML="";

    let total=0;

    items.forEach(function(data,index){

        total += data.amount;

        let size="-";

        let area="-";

        let typeText="Fixed";

        if(data.type==="area"){

            size=data.length+" × "+data.breadth;

            area=data.area.toFixed(2);

            typeText="Area";

        }

        tableBody.innerHTML += `

        <tr>

            <td>${index+1}</td>

            <td>${typeText}</td>

            <td>${data.item}</td>

            <td>${size}</td>

            <td>${data.quantity}</td>

            <td>${area}</td>

            <td>₹${data.rate.toFixed(2)}</td>

            <td>₹${data.amount.toFixed(2)}</td>

            <td>

                <button
                    class="delete-btn"
                    onclick="deleteItem(${index})">

                    Delete

                </button>

            </td>

        </tr>

        `;

    });

    totalItems.innerHTML = items.length;

    grandTotal.innerHTML = "Rs" + total.toFixed(2);

}


// ======================================================
// DELETE ITEM
// ======================================================

function deleteItem(index){

    if(!confirm("Delete this item?")){

        return;

    }

    items.splice(index,1);

    renderTable();

}
// ======================================================
// CLEAR ALL
// ======================================================

clearBtn.addEventListener("click", function () {

    if (!confirm("Are you sure you want to clear the invoice?")) {

        return;

    }

    // Clear Items
    items = [];

    renderTable();

    // Customer Details
    customerName.value = "";
    phone.value = "";

    // Item Details
    itemType.value = "area";

    itemName.value = "";

    length.value = "";
    breadth.value = "";

    quantity.value = 1;

    rate.value = "";

    areaDisplay.value = "";

    amountDisplay.value = "";

    // Show Area Fields Again
    areaFields.forEach(field => {

        field.classList.remove("hidden");

    });

    rateLabel.innerHTML = "Rate (Rs / Sq.ft)";

    // Next Invoice Number
    invoiceCounter++;

    invoiceNo.value = "INV-" + invoiceCounter;

    itemName.focus();

});


// ======================================================
// PRINT
// ======================================================

printBtn.addEventListener("click", function () {

    window.print();

});


// ======================================================
// ENTER KEY SUPPORT
// ======================================================

document.addEventListener("keydown", function (e) {

    if (e.key === "Enter") {

        e.preventDefault();

        addBtn.click();

    }

});


// ======================================================
// AUTO FOCUS
// ======================================================

window.onload = function () {

    itemName.focus();

};


// ======================================================
// INITIALIZE
// ======================================================

calculateLive();

calculateAmount();

renderTable();