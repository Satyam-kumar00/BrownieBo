import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import type { Request, Response } from 'express';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';

interface ServerProductInfo {
  name: string;
  unitPriceInr: number;
}

const CANONICAL_PRODUCTS: Record<string, ServerProductInfo> = {
  'classic-chocolate': { name: 'Classic Chocolate Brownie', unitPriceInr: 60 },
  'walnut-brownie': { name: 'Walnut Brownie', unitPriceInr: 80 },
  'oreo-brownie': { name: 'Oreo Brownie', unitPriceInr: 90 },
  'chocolate-fudge': { name: 'Chocolate Fudge Brownie', unitPriceInr: 100 },
  'double-chocolate': { name: 'Double Chocolate Brownie', unitPriceInr: 110 },
  'red-velvet': { name: 'Red Velvet Brownie', unitPriceInr: 90 },
  'choco-chip': { name: 'Choco Chip Brownie', unitPriceInr: 70 },
  'lotus-biscoff': { name: 'Lotus Biscoff Brownie', unitPriceInr: 120 },
};

const PACK_MULTIPLIERS: Record<string, number> = {
  'Single Piece (1 Pc)': 1,
  'Tasting Box (4 Pcs)': 4,
  'Signature Box (6 Pcs)': 6,
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ORDER_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';

function generateServerOrderId(): string {
  const bytes = crypto.randomBytes(6);
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += ORDER_ALPHABET[bytes[i] % ORDER_ALPHABET.length];
  }
  return `BB-${code}`;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function hasControlChars(value: string): boolean {
  return /[\r\n\0]/.test(value);
}

interface IncomingOrderItem {
  productId?: unknown;
  boxLabel?: unknown;
  quantity?: unknown;
}

interface ValidatedOrderItem {
  productId: string;
  name: string;
  boxLabel: string;
  quantity: number;
  unitPriceInr: number;
  subtotalInr: number;
}

function getMissingCredentials(): string[] {
  const missing: string[] = [];
  if (!process.env.SUPABASE_URL?.trim()) missing.push('SUPABASE_URL');
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()) {
    missing.push('SUPABASE_SERVICE_ROLE_KEY');
  }
  if (!process.env.RESEND_API_KEY?.trim()) missing.push('RESEND_API_KEY');
  if (!process.env.SHOP_OWNER_EMAIL?.trim()) missing.push('SHOP_OWNER_EMAIL');
  return missing;
}

function buildEmailHtml(params: {
  heading: string;
  intro: string;
  orderId: string;
  customerName: string;
  customerEmail: string;
  items: ValidatedOrderItem[];
  totalAmount: number;
  paymentMethod: string;
}): string {
  const rows = params.items
    .map(
      (item) => `
      <tr>
        <td style="padding:10px 12px;border-bottom:1px solid #ead8c7;color:#2D150E;font-size:14px;">
          ${escapeHtml(item.name)} <span style="color:#8D5B4C;font-size:12px;">(${escapeHtml(item.boxLabel)})</span>
        </td>
        <td style="padding:10px 12px;border-bottom:1px solid #ead8c7;color:#2D150E;font-size:14px;text-align:center;">
          ${item.quantity}
        </td>
        <td style="padding:10px 12px;border-bottom:1px solid #ead8c7;color:#2D150E;font-size:14px;text-align:right;font-weight:700;">
          &#8377;${item.subtotalInr}
        </td>
      </tr>`,
    )
    .join('');

  return `
  <div style="margin:0;padding:24px;background-color:#FFF8F0;font-family:Arial,Helvetica,sans-serif;color:#2D150E;">
    <div style="max-width:560px;margin:0 auto;background:#FFFFFF;border:1px solid #ead8c7;border-radius:16px;overflow:hidden;">
      <div style="background:#2D150E;padding:24px;text-align:center;">
        <p style="margin:0;color:#F5B4C9;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">BROWNIEBOX PATISSERIE</p>
        <h1 style="margin:8px 0 0;color:#FFF8F0;font-size:22px;font-weight:800;">${escapeHtml(params.heading)}</h1>
      </div>
      <div style="padding:24px;">
        <p style="margin:0 0 16px;font-size:15px;line-height:1.5;color:#2D150E;">${escapeHtml(params.intro)}</p>
        <div style="background:#FDF0F5;border:1px solid #f2cad8;border-radius:12px;padding:14px 16px;margin-bottom:20px;">
          <p style="margin:0 0 6px;font-size:13px;"><strong>Order ID:</strong> ${escapeHtml(params.orderId)}</p>
          <p style="margin:0 0 6px;font-size:13px;"><strong>Customer:</strong> ${escapeHtml(params.customerName)}</p>
          <p style="margin:0 0 6px;font-size:13px;"><strong>Email:</strong> ${escapeHtml(params.customerEmail)}</p>
          <p style="margin:0;font-size:13px;"><strong>Payment:</strong> ${escapeHtml(params.paymentMethod)}</p>
        </div>
        <table style="width:100%;border-collapse:collapse;margin-bottom:16px;">
          <thead>
            <tr style="background:#FFF8F0;">
              <th style="padding:10px 12px;text-align:left;font-size:12px;color:#8D5B4C;text-transform:uppercase;">Item</th>
              <th style="padding:10px 12px;text-align:center;font-size:12px;color:#8D5B4C;text-transform:uppercase;">Qty</th>
              <th style="padding:10px 12px;text-align:right;font-size:12px;color:#8D5B4C;text-transform:uppercase;">Subtotal</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
        <div style="display:flex;justify-content:space-between;padding-top:12px;border-top:2px solid #2D150E;font-size:16px;font-weight:800;">
          <span>Total Amount (Pay at Stall): &#8377;${params.totalAmount}</span>
        </div>
      </div>
    </div>
  </div>`;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', async (_req: Request, res: Response) => {
    const envVars = {
      SUPABASE_URL: Boolean(process.env.SUPABASE_URL?.trim()),
      SUPABASE_SERVICE_ROLE_KEY: Boolean(
        process.env.SUPABASE_SERVICE_ROLE_KEY?.trim(),
      ),
      RESEND_API_KEY: Boolean(process.env.RESEND_API_KEY?.trim()),
      RESEND_FROM_EMAIL: Boolean(process.env.RESEND_FROM_EMAIL?.trim()),
      SHOP_OWNER_EMAIL: Boolean(process.env.SHOP_OWNER_EMAIL?.trim()),
    };

    const missing = getMissingCredentials();
    let supabaseConnected = false;
    let supabaseError: string | null = null;

    if (envVars.SUPABASE_URL && envVars.SUPABASE_SERVICE_ROLE_KEY) {
      try {
        const rawUrl = process.env.SUPABASE_URL!.trim();
        if (!/^https?:\/\/.+/.test(rawUrl)) {
          supabaseError = 'SUPABASE_URL must start with https:// or http://';
        } else {
          const supabase = createClient(
            rawUrl,
            process.env.SUPABASE_SERVICE_ROLE_KEY!.trim(),
            { auth: { persistSession: false, autoRefreshToken: false } },
          );
          const { error, status, statusText } = await supabase
            .from('orders')
            .select('order_id')
            .limit(1);
          if (error) {
            supabaseError =
              [error.code, error.message, error.hint, status ? `HTTP ${status} ${statusText}` : '']
                .filter(Boolean)
                .join(' — ') || 'Unknown Supabase error';
          } else {
            supabaseConnected = true;
          }
        }
      } catch (err) {
        supabaseError =
          err instanceof Error ? err.message : 'Supabase connection error.';
      }
    } else {
      supabaseError = 'Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.';
    }

    const fromRaw = process.env.RESEND_FROM_EMAIL?.trim() || '';
    const ownerRaw = process.env.SHOP_OWNER_EMAIL?.trim() || '';
    const fromEmailValid =
      !fromRaw ||
      /^[^\s@]+@[^\s@]+\.[^\s@]+$|<[^\s@]+@[^\s@]+\.[^\s@]+>$/.test(fromRaw);
    const ownerEmailValid = EMAIL_REGEX.test(ownerRaw);

    let resendApiReachable = false;
    let resendNote: string | null = null;
    if (envVars.RESEND_API_KEY) {
      try {
        const resend = new Resend(process.env.RESEND_API_KEY!.trim());
        const domainsRes = await resend.domains.list();
        if (!domainsRes.error) {
          resendApiReachable = true;
        } else if (
          domainsRes.error.name === 'restricted_api_key' ||
          /sending/i.test(domainsRes.error.message)
        ) {
          // Send-only Resend API keys are valid for sending even when domains.list() is restricted
          resendApiReachable = true;
          resendNote = 'Send-only Resend API key detected.';
        } else {
          resendNote = domainsRes.error.message;
        }
      } catch (err) {
        resendNote =
          err instanceof Error ? err.message : 'Unable to reach Resend API.';
      }
    }

    res.json({
      ok: true,
      configured: missing.length === 0 && supabaseConnected && ownerEmailValid,
      envVars,
      missingCredentials: missing,
      supabaseConnected,
      supabaseError,
      emailConfig: {
        resendKeyPresent: envVars.RESEND_API_KEY,
        resendFromPresent: envVars.RESEND_FROM_EMAIL,
        fromEmailValid,
        ownerEmailPresent: envVars.SHOP_OWNER_EMAIL,
        ownerEmailValid,
        resendApiReachable,
        resendNote,
      },
    });
  });

  app.post('/api/orders', async (req: Request, res: Response) => {
    const body = req.body as {
      customerName?: unknown;
      customerEmail?: unknown;
      items?: unknown;
    } | null;

    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Invalid request payload.' });
      return;
    }

    // 1. Validate Customer Full Name & Email Address (no phone number allowed/collected)
    if (typeof body.customerName !== 'string') {
      res.status(400).json({ error: 'Customer full name is required.' });
      return;
    }
    const customerName = body.customerName.trim();
    if (
      customerName.length < 2 ||
      customerName.length > 100 ||
      hasControlChars(customerName)
    ) {
      res.status(400).json({
        error: 'Please enter a valid full name between 2 and 100 characters.',
      });
      return;
    }

    if (typeof body.customerEmail !== 'string') {
      res.status(400).json({ error: 'Customer email address is required.' });
      return;
    }
    const customerEmail = body.customerEmail.trim().toLowerCase();
    if (
      customerEmail.length < 5 ||
      customerEmail.length > 254 ||
      hasControlChars(customerEmail) ||
      !EMAIL_REGEX.test(customerEmail)
    ) {
      res.status(400).json({
        error: 'Please enter a valid email address.',
      });
      return;
    }

    // 2. Validate & Authoritatively Recompute Ordered Items on Server
    if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > 50) {
      res.status(400).json({
        error: 'Your cart must contain at least 1 brownie item.',
      });
      return;
    }

    const validatedItems: ValidatedOrderItem[] = [];
    for (const rawItem of body.items as IncomingOrderItem[]) {
      if (!rawItem || typeof rawItem !== 'object') {
        res.status(400).json({ error: 'Invalid item entry in order.' });
        return;
      }

      const productId =
        typeof rawItem.productId === 'string' ? rawItem.productId.trim() : '';
      const boxLabel =
        typeof rawItem.boxLabel === 'string' ? rawItem.boxLabel.trim() : '';
      const quantity = Number(rawItem.quantity);

      const canonical = CANONICAL_PRODUCTS[productId];
      const multiplier = PACK_MULTIPLIERS[boxLabel];

      if (
        !canonical ||
        !multiplier ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 50
      ) {
        res.status(400).json({
          error: 'One or more brownie items or quantities are invalid.',
        });
        return;
      }

      const unitPriceInr = canonical.unitPriceInr * multiplier;
      validatedItems.push({
        productId,
        name: canonical.name,
        boxLabel,
        quantity,
        unitPriceInr,
        subtotalInr: unitPriceInr * quantity,
      });
    }

    const totalCount = validatedItems.reduce((sum, i) => sum + i.quantity, 0);
    const totalAmount = validatedItems.reduce((sum, i) => sum + i.subtotalInr, 0);

    // 3. Verify Server Credentials (never fake success if unconfigured)
    const missing = getMissingCredentials();
    if (missing.length > 0) {
      res.status(503).json({
        error: `Order backend is not fully configured yet. Missing server environment variables: ${missing.join(', ')}. See SUPABASE_RESEND_SETUP.md to finish setup.`,
        missingCredentials: missing,
      });
      return;
    }

    const supabaseUrl = process.env.SUPABASE_URL!.trim();
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!.trim();
    const resendApiKey = process.env.RESEND_API_KEY!.trim();
    const shopOwnerEmail = process.env.SHOP_OWNER_EMAIL!.trim();
    const fromEmail =
      process.env.RESEND_FROM_EMAIL?.trim() ||
      'BrownieBox <onboarding@resend.dev>';

    if (!EMAIL_REGEX.test(shopOwnerEmail)) {
      res.status(503).json({
        error: 'Server SHOP_OWNER_EMAIL configuration is invalid.',
      });
      return;
    }

    // 4. Persist Order in Supabase with Server-Generated Unique Order ID
    const supabase = createClient(supabaseUrl, supabaseServiceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const paymentMethod = 'Pay at Stall (Cash / UPI)';
    const orderStatus = 'confirmed';
    const createdAt = new Date().toISOString();

    let savedRow: {
      order_id: string;
      customer_name: string;
      customer_email: string;
      total_count: number;
      total_amount: number;
      payment_method: string;
      order_status: string;
      created_at: string;
    } | null = null;

    let lastDbErrorMessage = 'Unable to save order to database.';

    for (let attempt = 0; attempt < 3; attempt++) {
      const orderId = generateServerOrderId();
      const { data, error } = await supabase
        .from('orders')
        .insert({
          order_id: orderId,
          customer_name: customerName,
          customer_email: customerEmail,
          items: validatedItems,
          total_count: totalCount,
          total_amount: totalAmount,
          payment_method: paymentMethod,
          order_status: orderStatus,
          created_at: createdAt,
        })
        .select(
          'order_id, customer_name, customer_email, total_count, total_amount, payment_method, order_status, created_at',
        )
        .single();

      if (!error && data) {
        savedRow = data;
        break;
      }

      if (error?.code === '23505') {
        // Unique Order ID collision — retry with a fresh random ID
        continue;
      }

      lastDbErrorMessage =
        error?.message || 'Database rejected the order submission.';
      break;
    }

    if (!savedRow) {
      res.status(500).json({
        error: `Order could not be saved: ${lastDbErrorMessage}`,
      });
      return;
    }

    // 5. Send Confirmation Email to Customer & Notification Email to Shop Owner via Resend
    const resend = new Resend(resendApiKey);

    const customerHtml = buildEmailHtml({
      heading: 'Your BrownieBox Order is Confirmed',
      intro: `Hi ${customerName}, thank you for ordering from BrownieBox! Show your Order ID below at our stall and pay via Cash or UPI on pickup.`,
      orderId: savedRow.order_id,
      customerName: savedRow.customer_name,
      customerEmail: savedRow.customer_email,
      items: validatedItems,
      totalAmount: savedRow.total_amount,
      paymentMethod: savedRow.payment_method,
    });

    const ownerHtml = buildEmailHtml({
      heading: 'New BrownieBox Order Received',
      intro: `A new stall pickup order has been placed by ${customerName} (${customerEmail}).`,
      orderId: savedRow.order_id,
      customerName: savedRow.customer_name,
      customerEmail: savedRow.customer_email,
      items: validatedItems,
      totalAmount: savedRow.total_amount,
      paymentMethod: savedRow.payment_method,
    });

    const [customerMailResult, ownerMailResult] = await Promise.allSettled([
      resend.emails.send({
        from: fromEmail,
        to: savedRow.customer_email,
        subject: `BrownieBox Order Confirmed — ${savedRow.order_id}`,
        html: customerHtml,
      }),
      resend.emails.send({
        from: fromEmail,
        to: shopOwnerEmail,
        subject: `New BrownieBox Order ${savedRow.order_id} (₹${savedRow.total_amount})`,
        html: ownerHtml,
      }),
    ]);

    const customerEmailOk =
      customerMailResult.status === 'fulfilled' &&
      !customerMailResult.value.error;
    const ownerEmailOk =
      ownerMailResult.status === 'fulfilled' && !ownerMailResult.value.error;

    const emailWarning =
      !customerEmailOk || !ownerEmailOk
        ? 'Your order is saved in our system, though confirmation email delivery encountered an issue.'
        : undefined;

    res.status(201).json({
      order: {
        orderId: savedRow.order_id,
        customerName: savedRow.customer_name,
        customerEmail: savedRow.customer_email,
        items: validatedItems,
        totalCount: savedRow.total_count,
        grandTotal: savedRow.total_amount,
        paymentMethod: savedRow.payment_method,
        orderStatus: savedRow.order_status,
        createdAt: savedRow.created_at,
      },
      emailNotificationsSent: customerEmailOk && ownerEmailOk,
      emailWarning,
    });
  });

  // Mount Vite middleware in development or serve built dist/ in production
  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*splat', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);

    app.get('*splat', async (req: Request, res: Response, next) => {
      try {
        const indexPath = path.resolve(process.cwd(), 'index.html');
        let html = fs.readFileSync(indexPath, 'utf-8');
        html = await vite.transformIndexHtml(req.originalUrl, html);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
      } catch (err) {
        next(err);
      }
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`BrownieBox server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start BrownieBox server:', err);
  process.exit(1);
});
