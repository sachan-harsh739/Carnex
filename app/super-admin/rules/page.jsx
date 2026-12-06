/*
 * /super-admin/rules — platform rules, fees and booking payment mode.
 */

import { RulesView } from "@/app/components/super-admin/rules/RulesView";

export const metadata = { title: "Rules & settings" };

export default function Page() {
  return <RulesView />;
}
