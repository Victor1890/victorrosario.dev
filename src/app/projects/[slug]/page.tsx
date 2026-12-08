import { entryRoute } from "@/modules/editorial/server";

const route = entryRoute("project");

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
