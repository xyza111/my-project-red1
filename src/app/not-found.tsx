import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { SiteFooter, SiteHeader } from "@/components/sections";
import { Button, Eyebrow, Heading, Text } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <SiteHeader />

      <main className="flex flex-1 items-center">
        <Section spacing="spacious" className="w-full">
          <Container size="narrow" className="text-center">
            <Eyebrow tone="crimson">Error 404 · Page Unavailable</Eyebrow>
            <Heading level="display" className="mt-4">
              This page could not be{" "}
              <em className="italic font-normal">located.</em>
            </Heading>
            <Text size="lead" muted className="mx-auto mt-4 max-w-md">
              The formulation or collection address you followed does not exist
              in the RED1 archive.
            </Text>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/">
                <Button variant="primary" size="lg">
                  Return Home
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </Button>
              </Link>
              <Link href="/products">
                <Button variant="secondary" size="lg">
                  Browse Catalogue
                </Button>
              </Link>
            </div>
          </Container>
        </Section>
      </main>

      <SiteFooter />
    </div>
  );
}

