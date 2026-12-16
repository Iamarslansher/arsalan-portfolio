const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Arsalan Sher",
  jobTitle: "Frontend & MERN Stack Developer",
  url: "https://arsalan-portfolio-pied.vercel.app/",
  image: "https://arsalan-portfolio-pied.vercel.app/og-banner.png",
  sameAs: [
    "https://github.com/Iamarslansher",
    "https://www.linkedin.com/in/arsalan-sher-0bb9b32a8",
  ],
  knowsAbout: [
    "React.js",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Firebase",
    "Tailwind CSS",
    "REST APIs",
  ],
};

export default function DeveloperSchema() {
  const jsonLd = JSON.stringify(personSchema).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLd }}
    />
  );
}
