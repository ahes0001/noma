import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { NotFound } from "@/components/NotFound";
import { getDictionary } from "@/lib/dictionary";

export default function NotFoundPage() {
  const dict = getDictionary("en");

  return (
    <>
      <Navbar dict={dict} locale="en" />
      <NotFound locale="en" />
      <Footer dict={dict} locale="en" />
    </>
  );
}
