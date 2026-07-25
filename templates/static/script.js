async function analyze() {

    const url = document.getElementById("url").value.trim();

    if (url === "") {
        alert("Please enter a website URL.");
        return;
    }

    document.getElementById("result").innerHTML = `
        <div class="loader"></div>
        <p style="text-align:center;">Analyzing Website...</p>
    `;

    try {

        const response = await fetch("/analyze", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                url: url
            })

        });

        const data = await response.json();

        let html = "";

        if (data.error) {

            html = `
                <div class="card">
                    <h3 style="color:red;">Error</h3>
                    <p>${data.error}</p>
                </div>
            `;

        } else {

            html = `

            <div class="card">
                <h3>HTTP Status</h3>
                <p>${data.status}</p>
            </div>

            <div class="card">
                <h3>Response Time</h3>
                <p>${data.response_time}</p>
            </div>

            <div class="card">
                <h3>Page Title</h3>
                <p>${data.title}</p>
            </div>

            <div class="card">
                <h3>Meta Description</h3>
                <p>${data.meta_description}</p>
            </div>

            <div class="card">
                <h3>H1 Tags</h3>
                <p>${data.h1_count}</p>
            </div>

            <div class="card">
                <h3>Images Missing ALT</h3>
                <p>${data.missing_alt}</p>
            </div>

            <div class="card">
                <h3>Word Count</h3>
                <p>${data.word_count}</p>
            </div>

            `;
        }

        document.getElementById("result").innerHTML = html;

    }

    catch (error) {

        document.getElementById("result").innerHTML = `

        <div class="card">

            <h3 style="color:red;">Server Error</h3>

            <p>${error}</p>

        </div>

        `;

    }

}