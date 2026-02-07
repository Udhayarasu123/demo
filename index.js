// 🔹 CHANGE THESE
const CLOUD_NAME = "dzulisled";
const UPLOAD_PRESET = "BDMSepr";

function uploadImage() {
  const file = document.getElementById("imageFile").files[0];
  if (!file) {
    alert("Please select an image");
    return;
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", UPLOAD_PRESET);

  fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
    method: "POST",
    body: formData
  })
  .then(res => res.json())
  .then(data => {
    console.log("Image URL:", data.secure_url);

    // Show image
    document.getElementById("preview").src = data.secure_url;

    alert("Image uploaded successfully!");
  })
  .catch(err => {
    console.error(err);
    alert("Upload failed");
  });
}
