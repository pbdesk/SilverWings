import { siGoogle } from "simple-icons";

import { SimpleIcon } from "@/components/simple-icon";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function GoogleButton({ className, ...props }: React.ComponentProps<typeof Button>) {
  return (
    <Button className={cn(className)} variant="secondary" {...props}>
      <SimpleIcon className="size-4" icon={siGoogle} />
      Continue with Google
    </Button>
  );
}
