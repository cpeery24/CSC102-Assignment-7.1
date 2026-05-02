function addRow() //function that is run once the New Row button is clicked
{
    var cardName = document.getElementById("cardName").value; //pulls cardName ID from HTML
    var cardOwn = document.getElementById("cardOwn").value; //pulls cardOwn ID from HTML
    var cardCost = document.getElementById("cardCost").value; //pulls cardCost ID from HTML

    var table = document.getElementById("houndoomTable"); //pulls the whole table from HTML

    var newRow  = table.insertRow(-1); //insert row at end of table, -1 means end

    var cell1 = newRow.insertCell(0); //starts with index of 0
    var cell2 = newRow.insertCell(1); //index 1
    var cell3 = newRow.insertCell(2); //index 2

    cell1.innerHTML = cardName; //tells the function where to place the cardName data
    cell2.innerHTML = cardOwn; //tells the function where to place the cardOwn data
    cell3.innerHTML = cardCost; //tells the function where to place the cardCost data
}