import connectMongoDB from "../../../../config/mongodb";

export async function GET(req: Request) {
  await connectMongoDB();

  const { searchParams } = new URL(req.url);

  const query = searchParams.get("query") || "";

  const appId = process.env.ADZUNA_ID!;
  const appKey = process.env.ADZUNA_KEY!;

  const url = `https://api.adzuna.com/v1/api/jobs/us/search/1
    ?app_id=${appId}
    &app_key=${appKey}
    &what=${encodeURIComponent(query)}
    &results_per_page=15`.replace(/\s+/g, "");

  const response = await fetch(url);
  const data = await response.json();

  return Response.json(data);
}