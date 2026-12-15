// Turns an uploaded image into a compact JPEG data-URL string that can be saved
// directly in a Firestore document (no Firebase Storage needed, works on the Spark plan).
// Firestore documents are limited to 1 MiB, so we resize and lower quality until it fits.

const MAX_CHARS = 700 * 1024; // keep the string well below the 1 MiB document limit

const loadImage = (file) =>
  new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Could not read this image. Try a JPG or PNG.'));
    };
    image.src = url;
  });

export async function imageFileToDataUrl(file, { maxSize = 1000, quality = 0.8 } = {}) {
  if (!file?.type?.startsWith('image/')) throw new Error('Please choose an image file.');
  const image = await loadImage(file);

  let size = maxSize;
  let q = quality;
  for (let attempt = 0; attempt < 8; attempt++) {
    const scale = Math.min(1, size / Math.max(image.width, image.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(image.width * scale);
    canvas.height = Math.round(image.height * scale);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff'; // flatten transparent PNGs
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', q);
    if (dataUrl.length <= MAX_CHARS) return dataUrl;
    if (q > 0.55) q -= 0.1;
    else size = Math.round(size * 0.8);
  }
  throw new Error('This image is too large even after compression. Please use a smaller photo.');
}

export const isDataUrl = (url) => typeof url === 'string' && url.startsWith('data:');
