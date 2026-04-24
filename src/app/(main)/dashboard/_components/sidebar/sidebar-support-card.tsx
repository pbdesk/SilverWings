import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function SidebarSupportCard() {
  return (
    <Card className="shadow-none group-data-[collapsible=icon]:hidden" size="sm">
      <CardHeader className="px-4">
        <CardTitle className="text-sm">Looking for something more?</CardTitle>
        <CardDescription>Open an issue or do reach out to me.</CardDescription>
      </CardHeader>
    </Card>
  );
}
