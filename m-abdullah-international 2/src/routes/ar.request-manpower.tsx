import { createFileRoute } from "@tanstack/react-router";

import { RequestManpowerPage } from "./request-manpower";

/** Arabic twin of /request-manpower. Same page, translated through the dictionary. */
export const Route = createFileRoute("/ar/request-manpower")({
  component: RequestManpowerPage,
});
