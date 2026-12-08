import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Privacy Policy | Lucky Gupta',
    description: 'How Lucky Gupta collects, uses, and protects information when you visit luckygupta.in or contact us.',
};

const sections = [
    {
        title: '1. Information we collect',
        body: [
            'When you use the contact form on this website, we collect the name, email address, and message that you choose to submit.',
            'If you communicate with Lucky Gupta through WhatsApp, we and the WhatsApp/Meta services may process your phone number, profile information, message content, and related delivery or interaction information.',
            'When you visit this website, service providers used to host, secure, and measure the website may process technical information such as your IP address, browser and device information, pages viewed, and approximate usage or performance data.',
        ],
    },
    {
        title: '2. How we use information',
        body: [
            'We use contact-form information to read and respond to enquiries.',
            'We use WhatsApp-related information to receive, manage, and respond to business conversations and to maintain the operation and security of the messaging integration.',
            'We use website technical and analytics information to operate, protect, troubleshoot, and understand the performance of this website.',
        ],
    },
    {
        title: '3. Service providers and sharing',
        body: [
            'The website uses Formspree to receive and deliver contact-form submissions, Vercel services for website analytics and performance insights, and Cloudflare to operate the WhatsApp webhook endpoint and related technical infrastructure.',
            'WhatsApp conversations are handled through WhatsApp and Meta services. When the WhatsApp webhook integration is active, event information sent by Meta may be processed by our Cloudflare Worker so that the integration can receive and handle those events.',
            'These providers process information under their own terms and privacy policies. We do not authorize service providers to use information they process for us except as needed to provide their services, subject to their applicable terms.',
            'We may also disclose information if required by law, to protect rights and safety, or in connection with a business transfer.',
        ],
    },
    {
        title: '4. Logs, security, and retention',
        body: [
            'The WhatsApp webhook is configured to record limited operational event details, such as the event type and message or status counts, for troubleshooting. Cloudflare may also process request metadata and security logs as part of providing its infrastructure.',
            'We keep information only for as long as reasonably needed for the purposes described in this policy, to respond to enquiries, maintain business records, resolve disputes, and meet legal obligations. Retention by Formspree, Vercel, Cloudflare, Meta, and WhatsApp is also subject to their respective policies and settings.',
        ],
    },
    {
        title: '5. Your choices and requests',
        body: [
            'You can choose not to submit the website contact form. If you have contacted us, you may ask us to correct or delete information that we control, subject to legal and operational requirements.',
            'For information held by Formspree, Vercel, Cloudflare, Meta, or WhatsApp, you may also need to contact the relevant provider or use its privacy controls.',
            'To make a privacy request, email us at the address in the Contact section below. Please describe the information and the request so we can identify it. We may need to verify your identity before acting.',
        ],
    },
    {
        title: '6. Children’s privacy',
        body: [
            'This website and the related business messaging channels are not directed to children under 13. Please contact us if you believe a child has provided personal information through this website.',
        ],
    },
    {
        title: '7. Changes to this policy',
        body: [
            'We may update this Privacy Policy when our website, services, or legal requirements change. The updated version will be published on this page with a revised effective date.',
        ],
    },
];

export default function PrivacyPolicyPage() {
    return (
        <main className="mx-auto w-full max-w-4xl px-6 py-16 md:px-10 md:py-24">
            <header className="mb-12 border-b border-border pb-8">
                <p className="mb-3 text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
                    Lucky Gupta
                </p>
                <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Privacy Policy</h1>
                <p className="mt-4 text-sm text-muted-foreground">Effective date: December 8, 2026</p>
                <p className="mt-6 max-w-3xl leading-7 text-muted-foreground">
                    This Privacy Policy explains how information is handled when you visit luckygupta.in
                    or contact Lucky Gupta through the website or WhatsApp business messaging.
                </p>
            </header>

            <div className="space-y-10">
                {sections.map((section) => (
                    <section key={section.title} className="space-y-4">
                        <h2 className="text-xl font-semibold tracking-tight">{section.title}</h2>
                        <div className="space-y-3 text-base leading-7 text-muted-foreground">
                            {section.body.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                        </div>
                    </section>
                ))}

                <section className="space-y-3 border-t border-border pt-8">
                    <h2 className="text-xl font-semibold tracking-tight">8. Contact</h2>
                    <p className="leading-7 text-muted-foreground">
                        For questions or privacy requests relating to this policy, contact:
                    </p>
                    <p className="leading-7">
                        <strong>Lucky Gupta</strong>
                        <br />
                        Email:{' '}
                        <a className="underline underline-offset-4" href="mailto:theluckygupta@yahoo.com">
                            theluckygupta@yahoo.com
                        </a>
                        <br />
                        Website:{' '}
                        <a className="underline underline-offset-4" href="https://luckygupta.in">
                            luckygupta.in
                        </a>
                    </p>
                </section>
            </div>
        </main>
    );
}
