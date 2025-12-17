// Simple Node script to upload NewAboutUs images to Cloudinary
// Usage:
// 1. Install SDK (from project root): npm install cloudinary
// 2. Set env vars:
//    - CLOUDINARY_CLOUD_NAME
//    - CLOUDINARY_API_KEY
//    - CLOUDINARY_API_SECRET
// 3. Run (from project root): node scripts/uploadNewAboutImages.js

const path = require("path");
const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || "dxevy8mea", // update if your cloud name is different
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Local images used in NewAboutUs.jsx that you want on Cloudinary
// Adjust paths/publicIds if your file names or structure differ
const IMAGES = [
  {
    file: path.join(__dirname, "..", "public", "abouthero1.jpg"),
    publicId: "Arboreal/about/hero-main",
  },
  {
    file: path.join(__dirname, "..", "public", "abouthero2.png"),
    publicId: "Arboreal/about/hero-side",
  },
  {
    file: path.join(__dirname, "..", "public", "slider16.webp"),
    publicId: "Arboreal/about/story-main",
  },
  {
    file: path.join(__dirname, "..", "public", "blacklogo2.png"),
    publicId: "Arboreal/about/story-circle-top",
  },
  {
    file: path.join(__dirname, "..", "public", "about.png"),
    publicId: "Arboreal/about/story-circle-bottom",
  },
];

async function uploadImages() {
  try {
    for (const img of IMAGES) {
      console.log(`Uploading: ${img.file} → ${img.publicId}`);

      const res = await cloudinary.uploader.upload(img.file, {
        public_id: img.publicId,
        resource_type: "image",
        overwrite: true,
        transformation: {
          quality: "auto:best",
          fetch_format: "auto",
        },
      });

      console.log("✅ Uploaded:", res.secure_url);
    }

    console.log("\nDone. Example optimized URLs you can use in NewAboutUs.jsx:");
    console.log(
      "Hero main:   https://res.cloudinary.com/dxevy8mea/image/upload/q_auto:best,w_1920,f_auto/Arboreal/about/hero-main"
    );
    console.log(
      "Hero side:   https://res.cloudinary.com/dxevy8mea/image/upload/q_auto:best,w_1600,f_auto/Arboreal/about/hero-side"
    );
    console.log(
      "Story main:  https://res.cloudinary.com/dxevy8mea/image/upload/q_auto:best,w_1920,f_auto/Arboreal/about/story-main"
    );
    console.log(
      "Circle top:  https://res.cloudinary.com/dxevy8mea/image/upload/q_auto:best,w_800,f_auto/Arboreal/about/story-circle-top"
    );
    console.log(
      "Circle bottom: https://res.cloudinary.com/dxevy8mea/image/upload/q_auto:best,w_800,f_auto/Arboreal/about/story-circle-bottom"
    );
  } catch (err) {
    console.error("❌ Error uploading images:", err);
    process.exit(1);
  }
}

uploadImages();


