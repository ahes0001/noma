import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { NotFound } from "@/components/NotFound";
import { getDictionary } from "@/lib/dictionary";

export default function NotFoundPageAr() {
  const dict = getDictionary("ar");

  return (
    <>
      <Navbar dict={dict} locale="ar" />
      <NotFound locale="ar" />
      <Footer dict={dict} locale="ar" />
    </>
  );
}
