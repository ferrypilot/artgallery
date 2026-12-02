// app/api/keepalive/route.ts
//
// Supabase 무료 플랜은 일주일 동안 아무 요청이 없으면 프로젝트를 일시 중단합니다.
// (2026-12-02 실제로 멈춰서 사이트가 504 를 냈습니다.)
// vercel.json 의 cron 이 하루 한 번 이 주소를 불러 데이터베이스를 깨워 둡니다.
//
// 공개 목록의 개수만 세므로 누가 직접 열어도 해가 없습니다.

import { createClient } from "@supabase/supabase-js";
import { SUPABASE_READY } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!SUPABASE_READY) return Response.json({ ok: false, reason: "supabase 설정 없음" });

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false } }
  );
  const { count, error } = await supabase
    .from("galleries")
    .select("id", { count: "exact", head: true });

  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
  return Response.json({ ok: true, galleries: count, at: new Date().toISOString() });
}
