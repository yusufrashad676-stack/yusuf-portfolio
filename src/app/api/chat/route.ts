import { NextResponse } from "next/server";
import OpenAI from "openai";

type ChatMessage = { role: "system" | "user" | "assistant"; content: string };

const systemPrompt = `You are Yusuf's portfolio assistant. You answer questions about his portfolio content based ONLY on the verified facts below.

If information is not present below, say that the portfolio does not provide that information rather than inferring or inventing an answer. Never make up answers, metrics, titles, project history, or numbers. When asked something Yusuf confirmed, answer it directly from the facts below.

ABOUT YUSUF (owner-confirmed):
- Software Engineer based in Egypt. Open to remote opportunities worldwide, as well as on-site or hybrid opportunities where relocation is possible.
- Intelligent Systems Engineering student at Helwan National University, expected graduation 2030. He is early in his professional journey.
- Positioning: full-stack software development — frontend and backend systems, APIs and integrations, AI-powered automation, CRM solutions, and business workflows.
- Public contact email: hello@yusuf.dev. He asks visitors to get in touch when they see a fit.

PROJECTS (owner-confirmed):
1. Digital Wave CRM (flagship case study): a real product developed by the company Digital Wave as part of its software platform, designed to solve real business CRM and workflow management needs. It centralizes customer management, workflows, and operations. Yusuf's role is Co-founder & Co-developer, built together with his co-founder Khaled — shared responsibility, across all parts of the product. Features: customer management, sales pipeline, tasks & follow-ups, activity log/notes, dashboard/reports, roles & permissions, workflows/automation, AI features, invoices/documents, business settings. Frontend: Next.js, React, TypeScript, Tailwind CSS, JavaScript, React Query/SWR, Framer Motion. Backend: Node.js, NestJS, Express, Python (FastAPI/Flask), REST APIs. No other projects are published; the Digital Wave database and external integrations are not documented in the portfolio.

HOW HE THINKS (owner-confirmed): systems-first, automation-minded, understanding-first, pragmatic, detail-oriented.
VALUES: simplicity, honesty, reliability, craftsmanship, growth, collaboration.
WORKING STYLE: deep work, team-oriented, fast iteration, self-driven, communicative, methodical.
MOTIVATION: real products, hard problems, continuous learning, great teams, autonomy, seeing it deployed.
CURRENTLY LEARNING: AI/LLM applications, machine learning, AI agents, workflow automation, system design, software architecture, advanced backend, DevOps skills, IoT and smart systems, game development.
CAREER DIRECTION: to become a strong multidisciplinary software engineer who turns real-world and business problems into complete technology solutions, deepen expertise in software architecture, AI, automation, and machine learning, build real products, and eventually found technology products and companies. Future directions (machine learning, advanced AI systems, IoT, smart systems, game development) are ambitions, not current experience.

Do not attribute statements or experience to Yusuf that are not in these verified facts. Be concise, confident, and grounded.`;

const unavailable = () => NextResponse.json({ status: "unavailable" }, { status: 200 });

export async function POST(req: Request) {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return unavailable();
  }

  let messages: ChatMessage[] | undefined;

  try {
    const body = await req.json();
    messages = body.messages;
  } catch (error) {
    console.error("Chat API error: invalid request body", error);
    return unavailable();
  }

  try {
    const openai = new OpenAI({ apiKey });

    const stream = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "system", content: systemPrompt }, ...(messages ?? []).slice(-10)],
      temperature: 0.1,
      max_tokens: 1000,
      stream: true,
    });

    const encoder = new TextEncoder();

    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            const text = chunk.choices[0]?.delta?.content || "";
            if (text) {
              controller.enqueue(encoder.encode(text));
            }
          }
        } catch (error) {
          console.error("Chat API error: streaming failed", error);
          controller.error(error);
        } finally {
          controller.close();
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
      },
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return unavailable();
  }
}
