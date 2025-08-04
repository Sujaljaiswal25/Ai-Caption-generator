var ImageKit = require("imagekit");

const imagekit = new ImageKit({
  publicKey: process.env.PUBLIC_KEY,
  privateKey: process.env.PRIVATE_KEY,
  urlEndpoint: process.env.URL_ENDPOINT
});


async function uploadImage(file, fileName) {

    try {
        const response = await imagekit.upload({
        file: file, // required
        fileName: fileName, // required
        folder: "ai-generator", 
        });
        return response;
    } catch (error) {
        console.error("Error uploading image:", error);
        throw error;
    }

}


module.exports = {
    uploadImage
};