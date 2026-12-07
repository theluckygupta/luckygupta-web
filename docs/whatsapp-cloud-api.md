# WhatsApp Cloud API integration (coexistence-safe)

This integration adds webhook verification, signed webhook receipt, and a server-side text-message endpoint. It does not register, migrate, delete, or disconnect a phone number. Keep using the existing WhatsApp Business iPhone app.

## Routes

- `GET /api/whatsapp/webhook`: Meta webhook verification.
- `POST /api/whatsapp/webhook`: verifies Meta's `X-Hub-Signature-256` HMAC before acknowledging events.
- `POST /api/whatsapp/send`: server-side text-message request protected by `WHATSAPP_INTERNAL_API_KEY`.

The webhook currently validates and acknowledges events and logs only a small event summary. It does not store message content or yet implement a CRM/inbox.

## Required Vercel environment variables

Copy the names from `.env.example` into Vercel Project → Settings → Environment Variables. Set them for Preview first, then Production only after testing.

- `WHATSAPP_VERIFY_TOKEN`: a long random string you create; use the same value in Meta's webhook setup.
- `META_APP_SECRET`: App Secret from Meta for Developers → App settings → Basic.
- `WHATSAPP_ACCESS_TOKEN`: a secure access token with `whatsapp_business_messaging` and, where needed, `whatsapp_business_management` permissions.
- `WHATSAPP_PHONE_NUMBER_ID`: the Phone Number ID shown in WhatsApp Manager. It is not the public phone number.
- `WHATSAPP_INTERNAL_API_KEY`: a separate long random secret used by your own trusted server/client backend to authorize calls to the send route.
- `META_GRAPH_API_VERSION`: currently defaulted to `v27.0`; update deliberately when Meta releases a newer supported version.

Never put the Meta access token, App Secret, verify token, or internal API key in browser code, public variables, GitHub commits, screenshots, or chat messages.

## Meta setup still required

The existing Platform connection is not the same as having your own Meta Developer App. Create a Meta Developer App under the business that owns the WhatsApp account, add the WhatsApp product, and configure the app's Webhooks product.

Set the callback URL to:

`https://YOUR-VERCEL-DOMAIN/api/whatsapp/webhook`

Enter the exact `WHATSAPP_VERIFY_TOKEN` value, complete verification, and subscribe the app to the WhatsApp Business Account's `messages` webhook field. For coexistence, make sure the relevant app/business webhook subscription delivers the app-originated message echo events as well; do not change the number's connection or repeat onboarding.

Use the existing WABA and Phone Number ID. Do not click Disconnect, Remove, Delete, Migrate, or Register Number in WhatsApp Manager.

## Test send endpoint

Call this only from a trusted server (not directly from a public browser):

```http
POST /api/whatsapp/send
Authorization: Bearer YOUR_WHATSAPP_INTERNAL_API_KEY
Content-Type: application/json

{
  "to": "91XXXXXXXXXX",
  "text": "Test message"
}
```

This endpoint sends a free-form text message. Use it only when the recipient has opted in and a customer-service window is open. For business-initiated messages outside that window, use an approved message template; this text endpoint intentionally does not send templates.

## Deployment safety

1. Deploy the feature branch as a Vercel Preview.
2. Add the environment variables to Preview.
3. Verify the webhook callback and signature handling.
4. Test with a consenting recipient and a small message.
5. Only then merge/deploy to Production.

The app-side webhook subscription and valid Meta credentials are still required before live events or sends can work.
