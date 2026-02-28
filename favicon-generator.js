const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputImage = process.argv[2];
const outputDir = './favicons';

if (!inputImage) {
    console.error('please provide an input image');
    console.log('usage: node generate-favicons.js <image-path>');
    process.exit(1);
}

const sizes = [16, 32, 48, 64, 128, 256, 512];

if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
}

(async () => {
    try {
        for (const size of sizes) {
            await sharp(inputImage)
                .resize(size, size)
                .toFile(path.join(outputDir, `favicon-${size}x${size}.png`));

            console.log(`generated ${size}x${size}`);
        }

        await sharp(inputImage)
            .resize(32, 32)
            .toFile(path.join(outputDir, 'favicon.ico'));

        console.log('favicon generation complete');
    } catch (err) {
        console.error('error generating favicons:', err);
    }
})();
