

const ImageKit = require('@imagekit/nodejs')

const client = new ImageKit({
    publicKey: process.env.PUBLIC_KEY,
    privateKey: process.env.PRIVATE_KEY,
    urlEndpoint:  process.env.URL_ENDPOIT
});

async function upload(buffer) {
    const result = await client.files.upload({
        file: buffer.toString('base64'),
        fileName: 'Image.jpg'
    });
    return result;
}

module.exports = upload