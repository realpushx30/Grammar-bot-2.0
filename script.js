async function checkGrammar() {

  const input = document.getElementById("userInput").value;
  const result = document.getElementById("result");

  if (input.trim() === "") {
    result.innerText = "Please enter a sentence.";
    return;
  }

  result.innerText = "Checking grammar...";

  const API_KEY = "AIzaSyDJmqmEjtuc1Lei41LQI89g9T77zdmJ0Do";

  try {

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1/models/gemini-2.0-flash:generateContent?key=" + API_KEY,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text:
                    "Correct grammar mistakes and explain simply: " + input
                }
              ]
            }
          ]
        })
      }
    );

    const data = await response.json();

    console.log(data);

    if (data.error) {
      result.innerText = data.error.message;
      return;
    }

    result.innerText =
      data.candidates[0].content.parts[0].text;

  } catch (error) {

    console.log(error);

    result.innerText = "Failed to connect Gemini API.";
  }
}