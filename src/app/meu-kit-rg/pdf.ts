import { PDFDocument, PageSizes } from "pdf-lib";
import { toCanvas, getFontEmbedCSS } from "html-to-image";
import { docs } from "../../config/copy";

// Larguras de impressão em milímetros, com frente e verso do RG na mesma folha.
const widths = [86, 170, 170, 86, 186, 80, 180, 160];
export async function downloadPDF(
  stage: HTMLElement,
  index: number | undefined,
  status: (msg: string) => void,
) {
  const pdf = await PDFDocument.create();
  const indices = index === undefined ? docs.map((_, i) => i) : [index];
  await document.fonts.ready;
  const fontEmbedCSS = await getFontEmbedCSS(stage);
  for (const i of indices) {
    const sheet = stage.children[i] as HTMLElement;
    status("Preparando " + docs[i].label + "…");
    const page = pdf.addPage(PageSizes.A4);
    let top = page.getHeight() - 36;
    for (const el of Array.from(sheet.children) as HTMLElement[]) {
      await Promise.all(
        Array.from(el.querySelectorAll("img")).map((img) => {
          img.loading = "eager";
          return img.decode();
        }),
      );
      const canvas = await toCanvas(el, {
        pixelRatio: widths[i] > 100 ? 3 : 2,
        fontEmbedCSS,
        backgroundColor: "#ffffff",
        style: { filter: "none" },
      });
      const image = await pdf.embedJpg(canvas.toDataURL("image/jpeg", 0.96));
      canvas.width = canvas.height = 0;
      const { width, height } = image.scaleToFit(
        (widths[i] * 72) / 25.4,
        top - 36,
      );
      top -= height;
      page.drawImage(image, {
        x: (page.getWidth() - width) / 2,
        y: top,
        width,
        height,
      });
      top -= 18;
    }
  }
  const url = URL.createObjectURL(
    new Blob([new Uint8Array(await pdf.save())], { type: "application/pdf" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download =
    (index === undefined ? "Kit completo" : docs[index].label) + ".pdf";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}
