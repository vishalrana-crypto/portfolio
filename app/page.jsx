import Site from "../components/Site";
import site from "../content/site.json";

export default function Home() {
  return <Site data={site} />;
}
