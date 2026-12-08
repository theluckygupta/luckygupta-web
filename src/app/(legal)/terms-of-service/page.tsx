import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Terms of Service | Lucky Gupta',
    description: 'Terms governing your use of luckygupta.in and communications with Lucky Gupta through WhatsApp.',
};

const sections = [
    {
        title: '1. Acceptance of these terms',
        body: [
            'By accessing or using luckygupta.in, submitting a form on this website, or choosing to communicate with Lucky Gupta through the related WhatsApp business messaging channel, you agree to these Terms of Service. If you do not agree, please do not use the website or messaging channel.',
        ],
    },
    {
        title: '2. Website and messaging services',
        body: [
            'This website provides information about Lucky Gupta and ways to make contact. Where available, the contact form and WhatsApp channel may be used to send enquiries and receive responses.',
            'We may change, suspend, or discontinue any part of the website or messaging service at any time. We do not guarantee that the website or messaging service will always be available, uninterrupted, or error-free.',
            'Messages sent through WhatsApp are also subject to WhatsApp’s and Meta’s applicable terms, policies, and service availability.',
        ],
    },
    {
        title: '3. Acceptable use',
        body: [
            'You agree to use the website and messaging channel only for lawful purposes. You must not misuse the services, attempt unauthorized access, interfere with their operation or security, distribute malicious code, impersonate another person, or send content that is unlawful, abusive, threatening, fraudulent, or infringing.',
            'We may restrict or stop responding to communications that violate these terms or create security, legal, or operational concerns.',
        ],
    },
    {
        title: '4. Information and content',
        body: [
            'We aim to keep website information useful and up to date, but information is provided for general purposes and may not always be complete, current, or free from errors. You should contact us if you need clarification about information on this website.',
            'Unless otherwise stated, website text, graphics, photographs, branding, and other materials are owned by Lucky Gupta or used with permission. You may view and share links to publicly available pages for personal, non-commercial purposes. You must not reproduce, modify, distribute, or commercially exploit website materials without prior permission, except where permitted by law.',
        ],
    },
    {
        title: '5. Third-party services and links',
        body: [
            'The website or messaging channel may rely on or link to third-party services, including hosting, contact-form, analytics, security, WhatsApp, and Meta services. Those services are operated by their respective providers and are subject to their own terms and policies.',
            'We are not responsible for the availability, content, or practices of third-party services. A link to a third-party service does not mean that we endorse it.',
        ],
    },
    {
        title: '6. Privacy',
        body: [
            'Our handling of personal information is explained in our Privacy Policy. By using the website or contacting us, you acknowledge that you can review that policy at https://luckygupta.in/privacy-policy.',
        ],
    },
    {
        title: '7. Disclaimers and liability',
        body: [
            'To the extent permitted by applicable law, the website and messaging services are provided on an “as is” and “as available” basis, without warranties that they will meet every expectation or requirement.',
            'To the extent permitted by applicable law, Lucky Gupta will not be liable for indirect, incidental, special, or consequential loss arising from or connected with your use of, or inability to use, the website or messaging channel. Nothing in these terms excludes liability that cannot legally be excluded.',
        ],
    },
    {
        title: '8. Changes to these terms',
        body: [
            'We may update these Terms of Service from time to time. The updated version will be published on this page with a revised effective date. Your continued use of the website or messaging channel after an update means you accept the updated terms.',
        ],
    },
];

export default function TermsOfServicePage() {
    return (
        <main className="mx-auto w-full max-w-4xl px-6 py-16 md:px-10 md:py-24">
            <header className="mb-12 border-b border-border pb-8">
                <p className="mb-3 text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
                    Lucky Gupta
                </p>
                <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Terms of Service</h1>
                <p className="mt-4 text-sm text-muted-foreground">Effective date: December 8, 2026</p>
                <p className="mt-6 max-w-3xl leading-7 text-muted-foreground">
                    These Terms of Service explain the rules for using luckygupta.in and contacting
                    Lucky Gupta through the website or WhatsApp business messaging.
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
                    <h2 className="text-xl font-semibold tracking-tight">9. Contact</h2>
                    <p className="leading-7 text-muted-foreground">
                        If you have questions about these terms, contact:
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
