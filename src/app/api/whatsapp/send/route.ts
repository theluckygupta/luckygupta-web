export const runtime = 'nodejs';

type SendBody = {
    to?: string;
    text?: string;
};

export async function POST(request: Request) {
    const internalKey = process.env.WHATSAPP_INTERNAL_API_KEY;
    const suppliedKey = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '');
    if (!internalKey || !suppliedKey || suppliedKey !== internalKey) {
        return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
    const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
    const graphVersion = process.env.META_GRAPH_API_VERSION || 'v27.0';

    if (!accessToken || !phoneNumberId) {
        return Response.json({ error: 'WhatsApp API environment is incomplete' }, { status: 503 });
    }

    let body: SendBody;
    try {
        body = (await request.json()) as SendBody;
    } catch {
        return Response.json({ error: 'Request body must be valid JSON' }, { status: 400 });
    }

    const to = body.to?.replace(/\D/g, '');
    const text = body.text?.trim();

    if (!to || to.length < 8 || to.length > 15 || !text || text.length > 4096) {
        return Response.json({ error: 'Provide a valid recipient number and text (1–4096 characters)' }, { status: 400 });
    }

    const response = await fetch(
        `https://graph.facebook.com/${graphVersion}/${phoneNumberId}/messages`,
        {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                messaging_product: 'whatsapp',
                recipient_type: 'individual',
                to,
                type: 'text',
                text: { preview_url: false, body: text }
            }),
            cache: 'no-store'
        }
    );

    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
        console.error('WhatsApp Cloud API send failed', {
            status: response.status,
            error: result?.error?.message || 'Unknown Meta API error'
        });
        return Response.json(
            { error: 'Meta rejected the message request', details: result?.error?.message || null },
            { status: response.status }
        );
    }

    return Response.json({ success: true, result });
}
