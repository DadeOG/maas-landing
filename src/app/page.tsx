import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center p-6">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>MaaS Landing</CardTitle>
          <CardDescription>
            Next.js App Router, Tailwind CSS v4, and shadcn/ui. Theme defaults
            to dark; use the control in the header to switch to light.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          UI primitives live under{" "}
          <code className="rounded-md bg-muted px-1.5 py-0.5 text-foreground">
            src/components/ui
          </code>
          .
        </CardContent>
      </Card>
    </div>
  );
}
