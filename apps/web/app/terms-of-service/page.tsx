"use client";
import { HoverBorderGradient } from "@repo/ui";
import { Shield, Users, BookOpen, AlertTriangle, Scale, Clock, Mail } from "lucide-react";
import Link from "next/link";

const tosSections = [
  { id: "overview", title: "Overview", icon: BookOpen, color: "#01796E", content: 0 },
  { id: "acceptance", title: "1. Acceptance of Terms", icon: Scale, color: "#01796E", content: 1 },
  { id: "accounts", title: "2. User Accounts", icon: Users, color: "#01796E", content: 2 },
  { id: "acceptable-use", title: "3. Acceptable Use", icon: Shield, color: "#01796E", content: 3 },
  { id: "content-resources", title: "4. Content and Resources", icon: BookOpen, color: "#01796E", content: 4 },
  { id: "privacy-data", title: "5. Privacy and Data Protection", icon: Shield, color: "#01796E", content: 5 },
  { id: "disclaimers", title: "6. Disclaimers and Limitations", icon: AlertTriangle, color: "#01796E", content: 6 },
  { id: "changes", title: "7. Changes to Terms", icon: Clock, color: "#01796E", content: 7 },
  { id: "contact", title: "8. Contact Information", icon: Users, color: "#01796E", content: 8 },
];

export default function TermsOfServicePage() {
  const sectionContent = [
    <div className="prose prose-neutral dark:prose-invert max-w-none space-y-4" key="overview">
      <p>
        ContriLab is a platform designed to help developers discover and contribute to open source projects. We provide
        resources, guides, and tools to accelerate your open source journey. These Terms of Service (&quot;Terms&quot;)
        govern your use of the ContriLab website and services.
      </p>
    </div>,
    <div className="prose prose-neutral dark:prose-invert max-w-none space-y-4" key="acceptance">
      <p>
        By accessing or using ContriLab, you agree to comply with and be bound by these Terms of Service and our Privacy
        Policy. If you do not agree to these terms, please do not use our service.
      </p>
      <p>
        These terms apply to all users, including visitors, registered users, and contributors who access or use the
        service.
      </p>
    </div>,
    <div className="prose prose-neutral dark:prose-invert max-w-none space-y-4" key="accounts">
      <h4>Account Creation</h4>
      <p>
        To access certain features of ContriLab, you may need to create an account. You can register using your GitHub
        or Google account through our OAuth integration.
      </p>
      <h4>Account Responsibility</h4>
      <ul className="list-disc ml-6 space-y-1">
        <li>You are responsible for maintaining the confidentiality of your account</li>
        <li>You agree to provide accurate and complete information</li>
        <li>You are responsible for all activities that occur under your account</li>
        <li>You must notify us immediately of any unauthorized use of your account</li>
      </ul>
      <h4>Account Termination</h4>
      <p>
        We reserve the right to suspend or terminate your account if you violate these terms or engage in activities
        that harm the platform or other users.
      </p>
    </div>,
    <div className="prose prose-neutral dark:prose-invert max-w-none space-y-4" key="acceptable-use">
      <h4>Permitted Use</h4>
      <p>You may use ContriLab to:</p>
      <ul className="list-disc ml-6 space-y-1">
        <li>Discover open source projects and programs</li>
        <li>Access educational resources and guides</li>
        <li>Share and bookmark resources</li>
        <li>Connect with the open source community</li>
        <li>Participate in discussions and forums</li>
      </ul>
      <h4>Prohibited Activities</h4>
      <p>You agree not to:</p>
      <ul className="list-disc ml-6 space-y-1">
        <li>Use the service for any illegal or unauthorized purpose</li>
        <li>Post content that is harmful, offensive, or violates others&apos; rights</li>
        <li>Attempt to gain unauthorized access to our systems</li>
        <li>Spam or send unsolicited communications</li>
        <li>Violate any applicable laws or regulations</li>
        <li>Impersonate another person or entity</li>
        <li>Interfere with the proper functioning of the service</li>
      </ul>
    </div>,
    <div className="prose prose-neutral dark:prose-invert max-w-none space-y-4" key="content-resources">
      <h4>User-Generated Content</h4>
      <p>
        When you share resources, create bookmarks, or post content on ContriLab, you retain ownership of your content
        but grant us a license to use, display, and distribute it on the platform.
      </p>
      <h4>Content Guidelines</h4>
      <p>All content must:</p>
      <ul className="list-disc ml-6 space-y-1">
        <li>Be relevant to open source development</li>
        <li>Respect intellectual property rights</li>
        <li>Be accurate and not misleading</li>
        <li>Comply with our community guidelines</li>
      </ul>
      <h4>Our Content</h4>
      <p>
        ContriLab provides educational resources, guides, and curated content. This content is protected by copyright
        and other intellectual property laws. You may use this content for personal, non-commercial purposes.
      </p>
    </div>,
    <div className="prose prose-neutral dark:prose-invert max-w-none space-y-4" key="privacy-data">
      <p>
        Your privacy is important to us. Our collection and use of personal information is governed by our Privacy
        Policy, which is incorporated into these Terms by reference.
      </p>
      <p>
        By using ContriLab, you consent to the collection and use of your information as described in our Privacy
        Policy.
      </p>
      <div className="mt-4">
        <HoverBorderGradient as="div" containerClassName="h-auto">
          <Link
            href="/privacy-policy"
            className="text-white hover:text-gray-200 transition-colors px-4 py-2 text-sm rounded-lg"
          >
            Read our Privacy Policy
          </Link>
        </HoverBorderGradient>
      </div>
    </div>,
    <div className="prose prose-neutral dark:prose-invert max-w-none space-y-4" key="disclaimers">
      <h4>Service Availability</h4>
      <p>
        We strive to maintain high availability, but ContriLab is provided &quot;as is&quot; without warranties of any
        kind. We do not guarantee uninterrupted or error-free service.
      </p>
      <h4>External Links</h4>
      <p>
        ContriLab contains links to external websites and resources. We are not responsible for the content, accuracy,
        or practices of third-party sites.
      </p>
      <h4>Limitation of Liability</h4>
      <p>
        To the maximum extent permitted by law, ContriLab shall not be liable for any indirect, incidental, special, or
        consequential damages resulting from your use of the service.
      </p>
    </div>,
    <div className="prose prose-neutral dark:prose-invert max-w-none space-y-4" key="changes">
      <p>
        We reserve the right to modify these Terms of Service at any time. We will notify users of significant changes
        by posting a notice on our website or sending an email to registered users.
      </p>
      <p>Your continued use of ContriLab after any changes constitutes acceptance of the new terms.</p>
    </div>,
    <div className="prose prose-neutral dark:prose-invert max-w-none space-y-4" key="contact">
      <p>If you have any questions about these Terms of Service, please contact us:</p>
      <ul className="list-none p-0 space-y-1">
        <li>
          <Mail className="h-4 w-4 inline-block mr-2 align-text-bottom" style={{ color: "#01796E" }} />
          Email: lfounders@contrilab.in
        </li>
        <li>
          <Users className="h-4 w-4 inline-block mr-2 align-text-bottom" style={{ color: "#01796E" }} />
          GitHub:{" "}
          <a
            href="https://github.com/contri-lab"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            @contri-lab
          </a>
        </li>
        <li>
          <Clock className="h-4 w-4 inline-block mr-2 align-text-bottom" style={{ color: "#01796E" }} />
          Website:{" "}
          <Link href="/" className="text-primary hover:underline">
            contrilab.dev
          </Link>
        </li>
      </ul>
    </div>,
  ];

  type PolicySectionProps = {
    section: (typeof tosSections)[number];
    content: React.ReactNode;
  };

  const PolicySection = ({ section, content }: PolicySectionProps) => (
    <div id={section.id} className="pt-8 md:pt-12 pb-12 border-b border-border/70 last:border-b-0 space-y-6">
      <h2 className="flex items-start gap-4 text-3xl font-extrabold text-foreground">
        <section.icon className="h-7 w-7 mt-0.5 shrink-0" style={{ color: section.color }} />
        <span className="leading-tight">{section.title}</span>
      </h2>
      {content}
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 md:px-8 py-16">
        <div className="mb-16 text-center max-w-4xl mx-auto">
          <h1 className="text-6xl font-extrabold tracking-tight text-foreground sm:text-7xl text-balance">
            Terms of Service
          </h1>
          <p className="mt-8 text-xl leading-relaxed text-muted-foreground max-w-3xl mx-auto text-pretty">
            Please read these Terms of Service carefully before using ContriLab. By accessing or using our platform, you
            agree to be bound by these terms.
          </p>
          <div className="mt-6 flex items-center justify-center gap-4 text-base font-medium text-muted-foreground">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>Last updated: September 23, 2025</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 max-w-7xl mx-auto">
          <nav className="hidden lg:block lg:col-span-3">
            <div className="sticky top-20 space-y-2 p-5 border-l border-primary/50">
              <h3 className="text-lg font-bold mb-4 text-primary">Table of Contents</h3>
              <ul className="space-y-2">
                {tosSections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="flex items-start gap-3 text-sm font-medium text-foreground/80 hover:text-primary transition-colors pl-2 py-1 rounded-sm border-l-2 border-transparent hover:border-primary"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="lg:col-span-9 max-w-2xl lg:max-w-none">
            {tosSections.map((section) => (
              <PolicySection key={section.id} section={section} content={sectionContent[section.content]} />
            ))}

            <div className="mt-16 text-center pt-8 border-t border-border/70">
              <HoverBorderGradient as="div" containerClassName="h-auto rounded-full">
                <Link
                  href="/"
                  className="px-8 py-3 text-lg text-white hover:text-gray-200 transition-colors rounded-full"
                >
                  Back to ContriLab
                </Link>
              </HoverBorderGradient>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
