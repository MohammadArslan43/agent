import { useParams } from "react-router-dom";

export default function LogsPage() {
  const { tab } = useParams();
  return <h2>Logs: {tab.replace("-", " ")}</h2>;
}
