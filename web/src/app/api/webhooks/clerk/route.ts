import { Webhook } from 'svix'
import { headers } from 'next/headers'
import { WebhookEvent } from '@clerk/nextjs/server'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://dummy-url.supabase.co'
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'dummy-key'
const supabase = createClient(supabaseUrl, supabaseServiceKey)

export async function POST(req: Request) {
  const SIGNING_SECRET = process.env.SIGNING_SECRET

  if (!SIGNING_SECRET) {
    throw new Error('Error: Please add SIGNING_SECRET from Clerk Dashboard to .env or .env.local')
  }

  // Create new Svix instance with secret
  const wh = new Webhook(SIGNING_SECRET)

  // Get headers
  const headerPayload = await headers()
  const svix_id = headerPayload.get('svix-id')
  const svix_timestamp = headerPayload.get('svix-timestamp')
  const svix_signature = headerPayload.get('svix-signature')

  // If there are no headers, error out
  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response('Error: Missing Svix headers', {
      status: 400,
    })
  }

  // Get body
  const payload = await req.json()
  const body = JSON.stringify(payload)

  let evt: WebhookEvent

  // Verify payload with headers
  try {
    evt = wh.verify(body, {
      'svix-id': svix_id,
      'svix-timestamp': svix_timestamp,
      'svix-signature': svix_signature,
    }) as WebhookEvent
  } catch (err) {
    console.error('Error: Could not verify webhook:', err)
    return new Response('Error: Verification error', {
      status: 400,
    })
  }

  // Do something with payload
  const { id } = evt.data
  const eventType = evt.type

  if (eventType === 'user.created') {
    const { first_name, last_name, email_addresses, phone_numbers } = evt.data;
    
    // Attempt to extract safest values
    const primaryEmail = email_addresses?.[0]?.email_address || 'unknown@example.com';
    const primaryPhone = phone_numbers?.[0]?.phone_number || null;
    const fullName = `${first_name || ''} ${last_name || ''}`.trim() || 'New Dealzy User';

    // We use a safe insert. If the onboarding upsert already ran, we don't want to overwrite their custom name/phone.
    const { data: existing } = await supabase.from('users').select('id, phone, name').eq('email', primaryEmail).maybeSingle();
    
    if (!existing) {
       const { error } = await supabase.from('users').insert({
         id: id,
         name: fullName,
         email: primaryEmail,
         phone: primaryPhone
       });
       if (error) {
         console.error("Supabase user.created Error:", error);
         return new Response('Error inserting to Supabase ' + error.message, { status: 200 })
       }
    }
  }

  if (eventType === 'user.updated') {
    const { first_name, last_name, email_addresses, phone_numbers } = evt.data;
    
    const primaryEmail = email_addresses?.[0]?.email_address || 'unknown@example.com';
    const primaryPhone = phone_numbers?.[0]?.phone_number || null;
    const fullName = `${first_name || ''} ${last_name || ''}`.trim() || 'Dealzy User';

    // Only update email to avoid overwriting onboarding form data (name, phone) which Clerk might lack
    const { error } = await supabase.from('users').update({
      email: primaryEmail
    }).eq('id', id);

    if (error) {
      console.error("Supabase user.updated Error:", error);
    }
  }

  if (eventType === 'user.deleted') {
    const { error } = await supabase.from('users').delete().eq('id', id);
    if (error) {
       console.error("Supabase user.deleted Error:", error);
    }
  }

  return new Response('Webhook received', { status: 200 })
}
