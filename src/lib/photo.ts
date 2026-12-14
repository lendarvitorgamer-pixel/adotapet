const maxSide = 2400;

async function decode(file: File) {
  try {
    return await createImageBitmap(file);
  } catch (error) {
    // Alguns celulares entregam HEIC sem extensão ou tipo MIME.
    const header = new TextDecoder().decode(
      await file.slice(4, 12).arrayBuffer(),
    );
    if (
      !/^ftyp(hei[cfsx]|hev[cx]|mif1|msf1)/.test(header) &&
      !/\.hei[cf]$/i.test(file.name) &&
      !/^image\/hei[cf]/.test(file.type)
    ) {
      throw error;
    }
    const { heicTo } = await import("heic-to/next");
    return heicTo({ blob: file, type: "bitmap" });
  }
}

export async function preparePhoto(file: File): Promise<Blob> {
  const image = await decode(file);
  const canvas = document.createElement("canvas");
  try {
    const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
    canvas.width = Math.max(1, Math.round(image.width * scale));
    canvas.height = Math.max(1, Math.round(image.height * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Canvas indisponível");
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.imageSmoothingQuality = "high";
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
  } finally {
    image.close();
  }
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        canvas.width = canvas.height = 0;
        if (blob) resolve(blob);
        else reject(new Error("Falha ao preparar a foto"));
      },
      "image/jpeg",
      0.92,
    );
  });
}
