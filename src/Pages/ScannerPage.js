import { useParams } from "react-router-dom";

export default function ScannerPage() {
  const { tab } = useParams();
  return <h2>Scanner: {tab.replace("-", " ")}</h2>;
}
