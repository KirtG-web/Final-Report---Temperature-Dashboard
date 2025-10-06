// Convert Celsius to Fahrenheit
function celsiusToFahrenheit(temp) {
    return (temp * 9 / 5) + 32;
}

// Convert Fahrenheit to Celsius
function fahrenheitToCelsius(temp) {
    return (temp - 32) * 5 / 9;
}

// Handle Celsius → Fahrenheit
function handleCtoF() {
    const input = prompt("Enter temperature in Celsius:");
    if (input === null || input.trim() === "" || isNaN(input)) {
        alert("Please enter a valid number.");
        return;
    }

    const celsius = parseFloat(input);
    const fahrenheit = celsiusToFahrenheit(celsius);
    document.getElementById("result").innerText =
        `${celsius}°C = ${fahrenheit.toFixed(1)}°F`;

    updateThermometer(celsius);
}

// Handle Fahrenheit → Celsius
function handleFtoC() {
    const input = prompt("Enter temperature in Fahrenheit:");
    if (input === null || input.trim() === "" || isNaN(input)) {
        alert("Please enter a valid number.");
        return;
    }

    const fahrenheit = parseFloat(input);
    const celsius = fahrenheitToCelsius(fahrenheit);
    document.getElementById("result").innerText =
        `${fahrenheit}°F = ${celsius.toFixed(2)}°C`;

    updateThermometer(celsius);
}

// Generate conversion table
function generateTable() {
    document.getElementById("result").innerText = ""; 
    let tableHTML = `
        <table>
            <thead>
                <tr>
                    <th>Celsius (°C)</th>
                    <th>Fahrenheit (°F)</th>
                </tr>
            </thead>
            <tbody>
    `;

    for (let c = 0; c <= 100; c += 10) {
        const f = celsiusToFahrenheit(c);
        tableHTML += `
            <tr>
                <td>${c}</td>
                <td>${f.toFixed(1)}</td>
            </tr>
        `;
    }

    tableHTML += `</tbody></table>`;
    document.getElementById("table-container").innerHTML = tableHTML;
}

// Update thermometer fill height and label based on Celsius temperature
function updateThermometer(celsius) {
    const fill = document.getElementById("fill");
    const label = document.getElementById("temp-label");

    if (celsius === null || isNaN(celsius)) {
        fill.style.height = '0%';
        label.innerText = '';
        return;
    }

    let percentage = (celsius / 100) * 100;

    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;

    fill.style.height = `${percentage}%`;
    label.innerText = `${celsius.toFixed(1)} °C`;
}
