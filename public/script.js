function generateTable(){
    const num = document.getElementById('numberInput').value;
    const mul = document.getElementById('multiplierInput').value;
    const result = document.getElementById('tableContainer');

    if (num === "" || mul === "" || num <=0 || mul <= 0) {
        result.innerHTML = "<p>Please enter valid positive numbers.<p>";
        return;
    }
    if (mul > 20){
        result.innerHTML = "<p>Multiplier should not exceed 20.</p>";
        return;
    }

    let tableHTML = "<h2>Multiplication Table for " + num + "</h2>";
    for (let i = 1; i <= mul; i++) {
        tableHTML += `<p>${num} × ${i} = ${num * i}</p>`;
    }
    result.innerHTML = tableHTML;

}