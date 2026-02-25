let btn = document.getElementById("btn");
let img = document.getElementById("image");
let loader = document.getElementById("loader");
let errorText = document.getElementById("error");

let url = "https://dog.ceo/api/breeds/image/random";

btn.addEventListener("click", async () => {
  errorText.textContent = "";
  img.style.display = "none";
  loader.style.display = "block";

  try {
    let response = await axios.get(url);
    img.src = response.data.message;

    img.onload = () => {
      loader.style.display = "none";
      img.style.display = "block";
    };

  } catch (err) {
    loader.style.display = "none";
    errorText.textContent = "⚠️ Failed to load image. Try again!";
  }
});