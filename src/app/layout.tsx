import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/sacramento/400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Afnan Rafin — Software Engineer & Python Developer",
  description:
    "Portfolio of Afnan Rafin — Final-year CSE student at NITER, Python Backend & Full-Stack Web Developer (Django, FastAPI, React, Next.js, PostgreSQL), and Professional Esports Gamer.",
  keywords: [
    "Afnan Rafin",
    "Python Developer",
    "Software Engineer",
    "Django",
    "FastAPI",
    "Next.js",
    "React",
    "PostgreSQL",
    "NITER",
    "Dhaka",
    "Esports",
  ],
  openGraph: {
    title: "Afnan Rafin — Software Engineer & Python Developer",
    description:
      "CSE undergraduate at NITER, Python Developer (Django, FastAPI, PostgreSQL, Next.js), and Professional Esports Gamer.",
    type: "website",
  },
};

const stripExtensionAttributesScript = `
  (function () {
    try {
      function stripAll() {
        var nodes = document.querySelectorAll('[bis_skin_checked]');
        for (var i = 0; i < nodes.length; i++) {
          nodes[i].removeAttribute('bis_skin_checked');
        }
      }
      stripAll();
      if (typeof MutationObserver !== 'undefined') {
        var guard = 0;
        var observer = new MutationObserver(function (mutations) {
          for (var i = 0; i < mutations.length; i++) {
            var target = mutations[i].target;
            if (target && target.nodeType === 1 && target.hasAttribute('bis_skin_checked')) {
              target.removeAttribute('bis_skin_checked');
              if (++guard > 5000) {
                observer.disconnect();
                return;
              }
            }
          }
        });
        observer.observe(document.documentElement, {
          attributes: true,
          subtree: true,
          attributeFilter: ['bis_skin_checked']
        });
        window.addEventListener('DOMContentLoaded', stripAll);
        window.addEventListener('load', function () {
          stripAll();
          setTimeout(function () { observer.disconnect(); }, 2500);
        });
      }
    } catch (e) {}
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: stripExtensionAttributesScript }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#fafaf8] text-[#17213d] overflow-x-hidden"
      >
        {children}
      </body>
    </html>
  );
}
