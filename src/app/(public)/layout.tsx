import { ViewTransition } from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { RouteFocus } from "@/components/layout/route-focus";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <ViewTransition
        default="none"
        update={{ "public-route": "route-content", default: "none" }}
      >
        <main id="main-content" className="public-content" tabIndex={-1}>
          {children}
        </main>
      </ViewTransition>
      <Footer />
      <RouteFocus />
    </>
  );
}
