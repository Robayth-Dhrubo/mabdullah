import { createFileRoute } from "@tanstack/react-router";

import { RequestManpowerPage } from "./request-manpower";

/** Bangla twin of /request-manpower. Same page, translated through the dictionary. */
export const Route = createFileRoute("/bn/request-manpower")({
  component: RequestManpowerPage,
});
