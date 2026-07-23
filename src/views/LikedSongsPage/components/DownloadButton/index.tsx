// libs
import { Download } from "lucide-react";

const DownloadButton = () => {
  return (
    <button className="text-muted-foreground hover:text-foreground transition">
      <Download className="size-5" />
    </button>
  );
};

export default DownloadButton;
