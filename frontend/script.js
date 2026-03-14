document.getElementById("uploadForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const fileInput = document.getElementById("imageInput");

  const formData = new FormData();
  formData.append("image", fileInput.files[0]);

  const response = await fetch("http://localhost:3000/upload", {
    method: "POST",
    body: formData
  });

  const data = await response.json();

  document.getElementById("message").innerText = data.message;
});