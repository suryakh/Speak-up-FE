import { redirect } from "next/navigation";

/** Chat requires a conversation id — send users back home to pick a course. */
export default function ChatIndexPage() {
  redirect("/");
}
