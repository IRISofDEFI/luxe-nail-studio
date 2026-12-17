/** Phone photos are huge. Shrink them before upload so the site stays fast. */
export async function shrink(file: File, max: number): Promise<Blob> {
  const image = await createImageBitmap(file).catch(() => {
    throw new Error(`${file.name} isn't a photo this browser can open. Use a JPG or PNG.`);
  });
  const scale = Math.min(1, max / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  canvas.getContext("2d")!.drawImage(image, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("That photo couldn't be prepared."))), "image/jpeg", 0.82),
  );
}
