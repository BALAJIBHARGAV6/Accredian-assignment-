import { NextRequest, NextResponse } from "next/server";

// NOTE: This is a mock persistence layer for assignment purposes.
// Serverless functions (e.g. on Vercel) have an ephemeral, read-mostly
// filesystem, so writes here only survive for the lifetime of that
// function instance — fine for a demo, not for production. In a real
// deployment this would write to a database (Postgres, MongoDB, etc.)
// or forward to a CRM API instead.

type Lead = {
  name: string;
  workEmail: string;
  company: string;
  teamSize: string;
  message?: string;
  submittedAt: string;
};

const leads: Lead[] = [];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, workEmail, company, teamSize, message } = body ?? {};

    if (!name || !workEmail || !company || !teamSize) {
      return NextResponse.json(
        { ok: false, error: "Missing required fields." },
        { status: 400 }
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(workEmail)) {
      return NextResponse.json(
        { ok: false, error: "Enter a valid work email." },
        { status: 400 }
      );
    }

    const lead: Lead = {
      name,
      workEmail,
      company,
      teamSize,
      message,
      submittedAt: new Date().toISOString(),
    };

    leads.push(lead);

    return NextResponse.json({ ok: true, lead }, { status: 201 });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not process the request." },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ ok: true, count: leads.length, leads });
}
