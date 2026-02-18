async function getStock() {
    const symbol = document.getElementById("symbol").value.trim().toUpperCase();
    const result = document.getElementById("result");

    if (symbol === "") {
        result.innerHTML = "<p style='color:red;'>Enter stock symbol!</p>";
        return;
    }

    const apiKey = "YOUR_API_KEY";
    const url = `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${apiKey}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        const stock = data["Global Quote"];

        if (stock && stock["05. price"]) {
            result.innerHTML = `
                <h3>${symbol}</h3>
                <p>Price: $${stock["05. price"]}</p>
                <p>Change: ${stock["09. change"]}</p>
                <p>Change %: ${stock["10. change percent"]}</p>
                <p>Previous Close: $${stock["08. previous close"]}</p>
            `;
        } else {
            result.innerHTML = `
                <p style="color:red;">
                    Stock "${symbol}" not found ❌
                </p>
            `;
        }

    } catch (error) {
        result.innerHTML = `
            <p style="color:red;">
                API Error! Try again later.
            </p>
        `;
    }
}
