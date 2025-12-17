// Simple Node script to upload SecondSection images to Cloudinary
// Usage:
// 1. Install SDK: npm install cloudinary
// 2. Set env vars: CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET
// 3. Run: node scripts/uploadSecondSectionImages.js

const path = require("path");
const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || "dxevy8mea", // update if needed
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Local images you want to upload for SecondSection
// Update the paths if your assets live somewhere else
const IMAGES = [
  {
    file: path.join(__dirname, "..", "public", "hero.webp"),
    publicId: "Arboreal/second-section/main-hero",
  },
  {
    file: path.join(__dirname, "..", "public", "arboreal2.png"),
    publicId: "Arboreal/second-section/floating-1",
  },
];

async function uploadImages() {
  try {
    for (const img of IMAGES) {
      console.log(`Uploading: ${img.file} → ${img.publicId}`);

      const res = await cloudinary.uploader.upload(img.file, {
        public_id: img.publicId,
        folder: undefined, // publicId already includes folder
        resource_type: "image",
        overwrite: true,
        transformation: {
          quality: "auto:best",
          fetch_format: "auto",
        },
      });

      console.log("✅ Uploaded:", res.secure_url);
    }

    console.log("\nDone. Use URLs like:");
    console.log(
      "https://res.cloudinary.com/dxevy8mea/image/upload/q_auto:best,w_1600,f_auto/Arboreal/second-section/main-hero"
    );
    console.log(
      "https://res.cloudinary.com/dxevy8mea/image/upload/q_auto:best,w_800,f_auto/Arboreal/second-section/floating-1"
    );
  } catch (err) {
    console.error("❌ Error uploading images:", err);
    process.exit(1);
  }
}

uploadImages();


