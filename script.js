function convertTemp() {
    const temp = document.getElementById("tempInput").value;
    const unit = document.getElementById("unit").value;
    const result = document.getElementById("result");

    if (temp === "" || isNaN(temp)) {
        result.innerHTML = "❌ Please enter a valid number";
        return;
    }

    let convertedTemp = "";

    if (unit === "celsius") {
        let f = (temp * 9/5) + 32;
        let k = Number(temp) + 273.15;
        convertedTemp = `${f.toFixed(2)} °F | ${k.toFixed(2)} K`;
    }
    else if (unit === "fahrenheit") {
        let c = (temp - 32) * 5/9;
        let k = c + 273.15;
        convertedTemp = `${c.toFixed(2)} °C | ${k.toFixed(2)} K`;
    }
    else if (unit === "kelvin") {
        let c = temp - 273.15;
        let f = (c * 9/5) + 32;
        convertedTemp = `${c.toFixed(2)} °C | ${f.toFixed(2)} °F`;
    }

    result.innerHTML = `✅ Converted Temperature: <br> ${convertedTemp}`;
}
