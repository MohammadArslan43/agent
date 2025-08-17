import { useParams } from "react-router-dom";

export default function ObjectsPage() {
  const { tab } = useParams();
  return <h2>Objects: {tab.replace("-", " ")}</h2>;
}
