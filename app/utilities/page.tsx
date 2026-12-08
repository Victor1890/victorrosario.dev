import pageMeta from "@content/meta";
import metadata from "@lib/metadata";
import Utilities from "@views/Utilities";

export const generateMetadata = () => metadata(pageMeta.utilities, "/utilities");

export default function Page() {
  return <Utilities />;
}
