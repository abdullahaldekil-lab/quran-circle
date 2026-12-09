// Authenticated notification entry point used by the app.
//
// The dispatch logic itself lives in ../_shared/notify.ts so that scheduled functions
// — which have no caller JWT and therefore cannot invoke this one — send notifications
// through exactly the same path (templates, per-user preferences, WhatsApp).

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { dispatchNotification, type DispatchParams } from "../_shared/notify.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return json({ error: "Unauthorized" }, 401);
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;

    // Verify caller against GoTrue (enforces active session / ban status)
    const userClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authHeader } },
    });
    const token = authHeader.replace("Bearer ", "");
    const { data: authData, error: authError } = await userClient.auth.getUser(token);
    if (authError || !authData?.user) {
      return json({ error: "Unauthorized" }, 401);
    }

    const adminClient = createClient(supabaseUrl, serviceRoleKey);

    // Only active staff may dispatch notifications to other users.
    const callerId = authData.user.id;
    const { data: callerProfile } = await adminClient
      .from("profiles")
      .select("role, active, is_staff")
      .eq("id", callerId)
      .maybeSingle();

    if (!callerProfile?.active || !callerProfile?.is_staff) {
      return json({ error: "Forbidden" }, 403);
    }

    const params = (await req.json()) as DispatchParams;
    const rawRecipients = Array.isArray(params.recipientIds) ? params.recipientIds : [];
    const uniqueRecipients = Array.from(
      new Set(rawRecipients.filter((id): id is string => typeof id === "string" && id.trim().length > 0))
    );
    const isAdminBroadcaster = ["manager", "secretary", "supervisor", "assistant_supervisor", "admin_staff"].includes(
      callerProfile.role || ""
    );
    const maxRecipients = isAdminBroadcaster ? 200 : 50;
    if (!uniqueRecipients.length || uniqueRecipients.length > maxRecipients) {
      return json({ error: `عدد المستلمين غير صالح (الحد الأقصى ${maxRecipients})` }, 400);
    }

    const adminOnlyTemplates = new Set(["STAFF_ABSENT", "STAFF_LATE", "GENERAL_ANNOUNCEMENT"]);
    if (!isAdminBroadcaster && adminOnlyTemplates.has(params.templateCode)) {
      return json({ error: "Forbidden template for role" }, 403);
    }

    const result = await dispatchNotification(adminClient, {
      ...params,
      recipientIds: uniqueRecipients,
    });

    if (!result.success) {
      const notFound = result.error?.startsWith("Template not found");
      return json(
        { error: result.error, code: params.templateCode },
        notFound ? 404 : 500,
      );
    }

    return json({ success: true, count: result.count });
  } catch (error) {
    console.error("Error:", error);
    const message = error instanceof Error ? error.message : "Unknown error";
    return json({ error: message }, 500);
  }
});
