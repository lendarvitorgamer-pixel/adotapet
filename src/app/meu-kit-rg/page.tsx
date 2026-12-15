import { brand } from "../../config/site";
import { Logo } from "../../components/Documents";
import { FolderHeart } from "lucide-react";
import Kit from "./Kit";
import "./kit.css";
export const metadata = {
  title: `Meu kit | ${brand}`,
  robots: { index: false, follow: false },
};
export default function Page() {
  return (
    <div className="kit">
      <header>
        <div className="wrap">
          <Logo href="/" />
          <strong>
            <FolderHeart size={20} /> Meu kit
          </strong>
        </div>
      </header>
      <Kit />
    </div>
  );
}
