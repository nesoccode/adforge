function getData() {
    const image = document.getElementsByName("image")[0].files[0];
    const prompt = document.getElementsByName("prompt")[0].value;

    const formData = new FormData();
    formData.append("prompt", prompt);
    formData.append("image", image);

    fetch("http://127.0.0.1:5000/generate", {
        method: "POST",
        body: formData
    })
    .then(r => r.json())
    .then(data => {
        console.log(data);
        if (data.url) {
            const img = document.createElement("img");
            img.src = data.url;
            img.alt = "Generated image";
            img.style.maxWidth = "80%";
            img.style.display = "block";
            img.style.margin = "20px auto";
            document.getElementById("result").innerHTML = "";
            document.getElementById("result").appendChild(img);
        } else {
            alert("Error: " + (data.error || "Unknown issue"));
        }
    })
    .catch(err => console.error("Request failed:", err));
}
