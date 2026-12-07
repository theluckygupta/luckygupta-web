import { createHmac, timingSafeEqual } from 'node:crypto';

export const runtime = 'nodejs';

function safeEqual(left: string, right: string) {
    const a = Buffer.from(left);
    const b = Buffer.from(right);
    return a.length === b.length && timingSafeEqual(a, b);
}

export async function GET(request: Request) {
    const url = new URL(request.url);
    const mode = url.searchParams.get('hub.mode');
    const token = url.searchParams.get('hub.verify_token');
    const challenge = url.searchParams.get('hub.challenge');
    const expectedToken = process.env.WHATSAPP_VERIFY_TOKEN;

    if (!expectedToken || mode !== 'subscribe' || !token || !challenge || !safeEqual(token, expectedToken)) {
        return new Response('Forbidden', { status: 403 });
    }

    return new Response(challenge, {
        status: 200,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    });
}

export async function POST(request: Request) {
    const appSecret = process.env.META_APP_SECRET;
    const signature = request.headers.get('x-hub-signature-256');

    if (!appSecret || !signature?.startsWith('sha256=')) {
        return new Response('Unauthorized', { status: 401 });
    }

    const rawBody = await request.text();
    const expectedSignature = `sha256=${createHmac('sha256', appSecret).update(rawBody).digest('hex')}`;

    if (!safeEqual(signature, expectedSignature)) {
        return new Response('Invalid signature', { status: 401 });
    }

    let payload: unknown;
    try {
        payload = JSON.parse(rawBody);
    } catch {
        return new Response('Invalid JSON', { status: 400 });
    }

    // Acknowledge only validly signed WhatsApp webhook deliveries.
    // Add application-specific processing here; do not block Meta's webhook
    // acknowledgement on slow downstream work.
    if (
        typeof payload !== 'object' ||
        payload === null ||
        !('object' in payload) ||
        payload.object !== 'whatsapp_business_account'
    ) {
        return new Response('Ignored', { status: 200 });
    }

    console.info('WhatsApp webhook received', {
        object: payload.object,
        entryCount: Array.isArray((payload as { entry?: unknown }).entry)
            ? (payload as { entry: unknown[] }).entry.length
            : 0
    });

    return Response.json({ received: true });
}
