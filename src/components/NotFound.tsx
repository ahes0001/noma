import { getDictionary } from "@/lib/dictionary";
import { Button } from "./Button";

interface NotFoundProps {
  locale: "en" | "ar";
}

export function NotFound({ locale }: NotFoundProps) {
  const dict = getDictionary(locale);

  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-sand px-4 py-24 text-center">
      <h1 className="text-6xl font-bold text-pine">404</h1>
      <p className="mt-4 text-xl text-pine/80">{dict.notFound.title}</p>
      <p className="mt-2 text-pine/60">{dict.notFound.text}</p>
      <div className="mt-8">
        <Button href={locale === "en" ? "/" : "/ar"}>
          {dict.notFound.home}
        </Button>
      </div>
    </main>
  );
}
