import "@fontsource-variable/nunito/index.css";
import "@fontsource-variable/dm-sans/index.css";
import "@fontsource-variable/caveat/index.css";
import "@fontsource-variable/playfair-display/index.css";
import "./globals.css";
export const metadata = {
  title: "Agora Tenho Família | RG e certidão de adoção para pets",
  description:
    "Veja grátis o RG do seu pet e conheça os oito documentos personalizados do kit.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
