"use client";
import { HoverBorderGradient } from "@repo/ui";
import { Shield, Eye, Database, Users, Lock, Clock, Globe, Settings, Mail } from "lucide-react";
import Link from "next/link";

const policySections = [
  { id: "overview", title: "Overview", icon: Shield, color: "#01796E", content: 0 },
  { id: "information-collect", title: "1. Information We Collect", icon: Database, color: "#01796E", content: 1 },
  { id: "how-we-use", title: "2. How We Use Your Information", icon: Settings, color: "#01796E", content: 2 },
  {
    id: "sharing-disclosure",
    title: "3. Information Sharing and Disclosure",
    icon: Users,
    color: "#01796E",
    content: 3,
  },
  { id: "security-protection", title: "4. Data Security and Protection", icon: Lock, color: "#01796E", content: 4 },
  { id: "rights-controls", title: "5. Your Rights and Controls", icon: Eye, color: "#01796E", content: 5 },
  { id: "cookies", title: "6. Cookies and Tracking Technologies", icon: Globe, color: "#01796E", content: 6 },
  { id: "third-party", title: "7. Third-Party Services", icon: Globe, color: "#01796E", content: 7 },
  { id: "childrens-privacy", title: "8. Children's Privacy", icon: Shield, color: "#01796E", content: 8 },
  { id: "international", title: "9. International Users", icon: Globe, color: "#01796E", content: 9 },
  { id: "updates", title: "10. Privacy Policy Updates", icon: Clock, color: "#01796E", content: 10 },
  { id: "contact", title: "11. Contact Information", icon: Mail, color: "#01796E", content: 11 },
];

export default function PrivacyPolicyPage() {
  const sectionContent = [
    <div className="prose prose-neutral dark:prose-invert max-w-none space-y-4" key="overview">
      <p>
        ContriLab is committed to protecting your privacy and ensuring transparency about how we handle your personal
        information. This Privacy Policy applies to all users of our platform and explains our data practices in clear,
        understandable terms.
      </p>
      <p>
        By using ContriLab, you agree to the collection and use of information in accordance with this Privacy Policy.
      </p>
    </div>,
    <div className="prose prose-neutral dark:prose-invert max-w-none space-y-4" key="info-collect">
      <h4>Account Information</h4>
      <p>When you create an account through GitHub or Google OAuth, we collect:</p>
      <ul className="list-disc ml-6 space-y-1">
        <li>Your name and email address</li>
        <li>Profile picture from your OAuth provider</li>
        <li>Public profile information from GitHub (if applicable)</li>
        <li>Unique identifier from the OAuth provider</li>
      </ul>
      <h4>Usage Information</h4>
      <p>We automatically collect information about how you use ContriLab:</p>
      <ul className="list-disc ml-6 space-y-1">
        <li>Pages you visit and features you use</li>
        <li>Resources you bookmark or share</li>
        <li>Search queries and preferences</li>
        <li>Device and browser information</li>
        <li>IP address and general location</li>
        <li>Session duration and interaction patterns</li>
      </ul>
      <h4>Content You Create</h4>
      <p>We store content you voluntarily provide:</p>
      <ul className="list-disc ml-6 space-y-1">
        <li>Resources you share or bookmark</li>
        <li>Comments and contributions</li>
        <li>Profile customizations</li>
        <li>Preferences and settings</li>
      </ul>
      <h4>Gamification and Achievement Data</h4>
      <p>To provide our achievement system and track your progress, we collect:</p>
      <ul className="list-disc ml-6 space-y-1">
        <li>Your contributions and activity on the platform</li>
        <li>Achievement milestones and badges earned</li>
        <li>Community engagement metrics</li>
        <li>Reputation scores and rankings (if applicable)</li>
      </ul>
      <h4>AI and Recommendation Data</h4>
      <p>For our AI-powered search and recommendations, we analyze:</p>
      <ul className="list-disc ml-6 space-y-1">
        <li>Your browsing history and search patterns</li>
        <li>Resources you interact with and bookmark</li>
        <li>Your preferences and interests</li>
        <li>
          Engagement data to improve recommendation accuracy (note: we do not use your data to train external AI models)
        </li>
      </ul>
    </div>,
    <div className="prose prose-neutral dark:prose-invert max-w-none space-y-4" key="how-use">
      <h4>Platform Operations</h4>
      <ul className="list-disc ml-6 space-y-1">
        <li>Provide and maintain our services</li>
        <li>Authenticate your account and maintain security</li>
        <li>Enable core features like bookmarking and resource sharing</li>
        <li>Personalize your experience and recommendations</li>
        <li>Track achievements and gamification progress</li>
        <li>Power AI-driven search and discovery features</li>
      </ul>
      <h4>Communication</h4>
      <ul className="list-disc ml-6 space-y-1">
        <li>Send important updates about our service</li>
        <li>Respond to your questions and support requests</li>
        <li>Notify you about new features (with your consent)</li>
        <li>Send security alerts and account notifications</li>
        <li>Inform you about achievement milestones</li>
      </ul>
      <h4>Improvement and Analytics</h4>
      <ul className="list-disc ml-6 space-y-1">
        <li>Analyze usage patterns to improve our platform</li>
        <li>Understand user preferences and behavior</li>
        <li>Develop new features and services</li>
        <li>Monitor and prevent abuse</li>
        <li>Enhance recommendation algorithms</li>
        <li>Improve search relevance and accuracy</li>
      </ul>
    </div>,
    <div className="prose prose-neutral dark:prose-invert max-w-none space-y-4" key="sharing">
      <h4>What We Don&apos;t Share</h4>
      <p>
        We do not sell, trade, or rent your personal information to third parties. Your privacy is fundamental to our
        mission.
      </p>
      <h4>Limited Sharing</h4>
      <p>We may share your information only in these specific circumstances:</p>
      <ul className="list-disc ml-6 space-y-1">
        <li>
          <strong>Public Content:</strong> Resources and content you choose to make public
        </li>
        <li>
          <strong>Service Providers:</strong> Trusted partners who help us operate our platform (e.g., hosting,
          analytics)
        </li>
        <li>
          <strong>Legal Requirements:</strong> When required by law or to protect our rights and users
        </li>
        <li>
          <strong>Business Transfers:</strong> In case of merger, acquisition, or sale of assets (with notification)
        </li>
      </ul>
      <h4>OAuth Providers</h4>
      <p>
        When you sign in with GitHub or Google, we only receive the information you authorize. We do not share your
        ContriLab data back to these providers without your explicit consent.
      </p>
      <h4>Public Profile Information</h4>
      <p>Some information may be visible to other users, including:</p>
      <ul className="list-disc ml-6 space-y-1">
        <li>Your public profile (name, avatar, bio if provided)</li>
        <li>Resources you share publicly</li>
        <li>Your achievements and contributions (if you choose to make them public)</li>
        <li>Comments and community interactions</li>
      </ul>
    </div>,
    <div className="prose prose-neutral dark:prose-invert max-w-none space-y-4" key="security">
      <h4>Security Measures</h4>
      <p>We implement industry-standard security practices:</p>
      <ul className="list-disc ml-6 space-y-1">
        <li>Encryption of data in transit and at rest</li>
        <li>Secure authentication using OAuth 2.0</li>
        <li>Regular security audits and updates</li>
        <li>Access controls and monitoring</li>
        <li>Secure hosting infrastructure</li>
      </ul>
      <h4>Data Retention</h4>
      <p>
        We retain your personal information only as long as necessary to provide our services and comply with legal
        obligations. You can request deletion of your account and associated data at any time.
      </p>
      <h4>Breach Notification</h4>
      <p>
        In the unlikely event of a data breach affecting your personal information, we will notify you and relevant
        authorities as required by law.
      </p>
    </div>,
    <div className="prose prose-neutral dark:prose-invert max-w-none space-y-4" key="rights">
      <h4>Access and Control</h4>
      <p>You have the right to:</p>
      <ul className="list-disc ml-6 space-y-1">
        <li>Access and review your personal information</li>
        <li>Update or correct your profile information</li>
        <li>Delete your account and associated data</li>
        <li>Export your data in a portable format</li>
        <li>Opt out of non-essential communications</li>
        <li>Control visibility of your achievements and profile</li>
        <li>Opt out of personalized recommendations (with reduced functionality)</li>
      </ul>
      <h4>Managing Your Data</h4>
      <p>You can manage your data through:</p>
      <ul className="list-disc ml-6 space-y-1">
        <li>Your account settings page</li>
        <li>Privacy controls within the platform</li>
        <li>Contacting our support team</li>
      </ul>
      <h4>Account Deletion</h4>
      <p>
        If you choose to delete your account, we will remove your personal information within 30 days, except where
        we&apos;re required to retain it for legal purposes.
      </p>
    </div>,
    <div className="prose prose-neutral dark:prose-invert max-w-none space-y-4" key="cookies">
      <h4>How We Use Cookies</h4>
      <p>We use cookies and similar technologies to:</p>
      <ul className="list-disc ml-6 space-y-1">
        <li>Keep you signed in to your account</li>
        <li>Remember your preferences and settings</li>
        <li>Analyze platform usage and performance</li>
        <li>Improve user experience and functionality</li>
        <li>Power personalized recommendations</li>
      </ul>
      <h4>Types of Cookies</h4>
      <ul className="list-disc ml-6 space-y-1">
        <li>
          <strong>Essential Cookies:</strong> Required for basic platform functionality
        </li>
        <li>
          <strong>Functional Cookies:</strong> Remember your preferences and settings
        </li>
        <li>
          <strong>Analytics Cookies:</strong> Help us understand how you use ContriLab
        </li>
        <li>
          <strong>Personalization Cookies:</strong> Enable customized recommendations and content
        </li>
      </ul>
      <h4>Managing Cookies</h4>
      <p>
        You can control cookies through your browser settings. Note that disabling certain cookies may limit platform
        functionality.
      </p>
    </div>,
    <div className="prose prose-neutral dark:prose-invert max-w-none space-y-4" key="third-party">
      <h4>OAuth Providers</h4>
      <p>
        We use GitHub and Google OAuth for authentication. These services have their own privacy policies that govern
        how they handle your information during the sign-in process.
      </p>
      <h4>External Links</h4>
      <p>
        ContriLab contains links to external websites and open source projects. We are not responsible for the privacy
        practices of these external sites.
      </p>
      <h4>Service Providers</h4>
      <p>
        We work with trusted service providers for hosting, analytics, and other platform operations. These partners are
        contractually bound to protect your data and use it only for providing services to ContriLab.
      </p>
    </div>,
    <div className="prose prose-neutral dark:prose-invert max-w-none space-y-4" key="childrens">
      <p>
        ContriLab is not intended for children under 13 years of age. We do not knowingly collect personal information
        from children under 13. If we become aware that we have collected personal information from a child under 13, we
        will take steps to remove that information from our servers.
      </p>
      <p>
        If you are a parent or guardian and believe your child has provided us with personal information, please contact
        us immediately.
      </p>
    </div>,
    <div className="prose prose-neutral dark:prose-invert max-w-none space-y-4" key="international">
      <p>
        ContriLab is hosted and operated from the United States. If you are accessing our platform from outside the
        United States, please be aware that your information may be transferred to, stored, and processed in the United
        States.
      </p>
      <p>
        By using ContriLab, you consent to the transfer of your information to the United States and the application of
        United States privacy laws.
      </p>
    </div>,
    <div className="prose prose-neutral dark:prose-invert max-w-none space-y-4" key="updates">
      <p>
        We may update this Privacy Policy from time to time to reflect changes in our practices or for legal reasons. We
        will notify you of any material changes by:
      </p>
      <ul className="list-disc ml-6 space-y-1">
        <li>Posting a notice on our website</li>
        <li>Sending an email to registered users</li>
        <li>Updating the &quot;Last updated&quot; date at the top of this policy</li>
      </ul>
      <p>
        We encourage you to review this Privacy Policy periodically to stay informed about how we protect your
        information.
      </p>
    </div>,
    <div className="prose prose-neutral dark:prose-invert max-w-none space-y-4" key="contact">
      <p>
        If you have any questions, concerns, or requests regarding this Privacy Policy or our privacy practices, please
        contact us:
      </p>
      <div className="bg-muted p-4 rounded-lg space-y-1">
        <p className="mb-0">
          <strong>Email:</strong> founders@contrilab.in
        </p>
        <p className="mb-0">
          <strong>Response Time:</strong> We aim to respond to privacy-related inquiries within 7 business days.
        </p>
      </div>
    </div>,
  ];

  type PolicySectionProps = {
    section: {
      id: string;
      title: string;
      icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
      color: string;
      content: number;
    };
    content: React.ReactNode;
  };

  const PolicySection = ({ section, content }: PolicySectionProps) => (
    <div id={section.id} className="pt-8 md:pt-0 pb-12 border-b border-border/50 first:pt-0 last:border-b-0 space-y-4">
      <h2 className="flex items-start gap-3 text-3xl font-bold pt-4">
        <section.icon className="h-7 w-7 mt-1 shrink-0" style={{ color: section.color }} />
        <span className="leading-tight">{section.title}</span>
      </h2>
      {content}
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 md:px-8 py-16">
        <div className="mb-12 md:mb-20 text-center">
          <h1 className="text-6xl font-extrabold tracking-tight text-foreground sm:text-7xl md:text-8xl text-balance">
            Privacy Policy
          </h1>
          <p className="mt-6 text-xl leading-relaxed text-muted-foreground max-w-4xl mx-auto text-pretty">
            Your privacy is important to us. This Privacy Policy explains how ContriLab collects, uses, and protects
            your personal information when you use our platform.
          </p>
          <div className="mt-4 flex items-center justify-center gap-4 text-sm font-medium text-muted-foreground">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>Last updated: October 1, 2025</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 max-w-7xl mx-auto">
          <nav className="hidden lg:block lg:col-span-3">
            <div className="sticky top-20 space-y-3 p-4 bg-card/50 backdrop-blur-sm rounded-xl shadow-lg border border-border/50">
              <h3 className="text-lg font-semibold mb-3 border-b pb-2">Policy Sections</h3>
              <ul className="space-y-2">
                {policySections.map((section) => {
                  const IconComponent = section.icon;
                  return (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="flex items-center gap-3 text-sm font-medium text-muted-foreground hover:text-primary transition-colors hover:translate-x-1"
                      >
                        <IconComponent className="h-4 w-4" style={{ color: section.color }} />
                        {section.title.split(". ")[1] || section.title}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </nav>

          <div className="lg:col-span-9 space-y-12">
            <HoverBorderGradient
              as="div"
              containerClassName="h-auto w-full"
              className="!text-card-foreground !rounded-3xl p-8 w-full transition-all duration-500 hover:shadow-xl"
            >
              <div className="space-y-6">
                <h2 className="flex items-start gap-3 text-4xl font-extrabold text-foreground pt-0">
                  <Shield className="h-8 w-8 mt-1 shrink-0" style={{ color: "#01796E" }} />
                  Overview
                </h2>
                {sectionContent[0]}
              </div>
            </HoverBorderGradient>

            <div className="p-0 space-y-12">
              {policySections.slice(1).map((section) => (
                <PolicySection key={section.id} section={section} content={sectionContent[section.content]} />
              ))}
            </div>

            <div className="mt-16 pt-12 border-t border-border/50 text-center space-y-6">
              <div className="flex flex-wrap justify-center gap-4 pt-4">
                <HoverBorderGradient as="div" containerClassName="h-auto">
                  <Link
                    href="/terms-of-service"
                    className="px-6 py-2 text-white hover:text-gray-200 transition-colors rounded-full"
                  >
                    Terms of Service
                  </Link>
                </HoverBorderGradient>
                <HoverBorderGradient as="div" containerClassName="h-auto">
                  <Link href="/" className="px-6 py-2 text-white hover:text-gray-200 transition-colors rounded-full">
                    Back to ContriLab
                  </Link>
                </HoverBorderGradient>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
