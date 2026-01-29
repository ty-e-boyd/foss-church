import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { Webhook } from "svix";

// TODO: Add svix to dependencies when implementing webhooks
// pnpm add svix --filter @foss-church/web

export async function POST(req: Request) {
  // TODO: Implement Clerk webhook handling
  // This webhook syncs Clerk users and organizations to your database
  //
  // Steps to implement:
  // 1. Configure CLERK_WEBHOOK_SECRET in environment variables
  // 2. Set up webhook endpoint in Clerk Dashboard
  // 3. Handle the following event types:
  //    - user.created: Create user in your database
  //    - user.updated: Update user in your database
  //    - user.deleted: Soft delete user in your database
  //    - organization.created: Create organization in your database
  //    - organization.updated: Update organization in your database
  //    - organizationMembership.created: Add user to organization
  //    - organizationMembership.deleted: Remove user from organization

  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;

  if (!WEBHOOK_SECRET) {
    console.error("CLERK_WEBHOOK_SECRET is not set");
    return NextResponse.json(
      { error: "Webhook secret not configured" },
      { status: 500 }
    );
  }

  // Get the headers
  const headerPayload = await headers();
  const svix_id = headerPayload.get("svix-id");
  const svix_timestamp = headerPayload.get("svix-timestamp");
  const svix_signature = headerPayload.get("svix-signature");

  if (!svix_id || !svix_timestamp || !svix_signature) {
    return NextResponse.json(
      { error: "Missing svix headers" },
      { status: 400 }
    );
  }

  // Get the body
  const payload = await req.json();
  const body = JSON.stringify(payload);

  // Verify the webhook signature
  // TODO: Uncomment when svix is installed
  // const wh = new Webhook(WEBHOOK_SECRET);
  // let evt;
  // try {
  //   evt = wh.verify(body, {
  //     "svix-id": svix_id,
  //     "svix-timestamp": svix_timestamp,
  //     "svix-signature": svix_signature,
  //   });
  // } catch (err) {
  //   console.error("Error verifying webhook:", err);
  //   return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  // }

  // TODO: Handle the event based on type
  // const { type } = evt;
  // switch (type) {
  //   case "user.created":
  //     // Create user in database
  //     break;
  //   case "user.updated":
  //     // Update user in database
  //     break;
  //   case "organization.created":
  //     // Create organization in database
  //     break;
  //   // ... etc
  // }

  console.log("Webhook received:", payload.type);

  return NextResponse.json({ received: true });
}
