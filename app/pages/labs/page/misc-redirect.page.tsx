import { redirect } from "react-router";

export function clientLoader() {
  return redirect("/labs/");
}

export default function MiscRedirect() {
  return null;
}
