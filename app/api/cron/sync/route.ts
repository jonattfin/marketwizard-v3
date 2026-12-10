import { syncInMemoryRepositories } from "@/app/database/sync-in-memory";

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    return Response.json(
      { error: "CRON_SECRET must be configured" },
      { status: 500 },
    );
  }

  if (request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const result = await syncInMemoryRepositories();
    return Response.json({ synced: true, ...result });
  } catch (error) {
    console.error("Failed to sync in-memory repositories", error);
    return Response.json(
      { error: "Failed to sync repository data" },
      { status: 500 },
    );
  }
}
