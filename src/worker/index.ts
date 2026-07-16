export interface Env {
  ENVIRONMENT: string;
}

const worker: ExportedHandler<Env> = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return Response.json({
        ok: true,
        environment: env.ENVIRONMENT,
        timestamp: new Date().toISOString(),
      });
    }

    return Response.json({
      message: "Cloudflare Worker — try GET /health",
      environment: env.ENVIRONMENT,
    });
  },

  async scheduled(
    controller: ScheduledController,
    env: Env,
    ctx: ExecutionContext,
  ) {
    console.log(
      JSON.stringify({
        event: "cron_fired",
        cron: controller.cron,
        environment: env.ENVIRONMENT,
        timestamp: new Date().toISOString(),
      }),
    );

    ctx.waitUntil(runCronHealthCheck());
  },
};

export default worker;

async function runCronHealthCheck() {
  try {
    const res = await fetch("https://httpbin.org/get");
    console.log(
      JSON.stringify({
        event: "cron_health_check",
        status: res.status,
        timestamp: new Date().toISOString(),
      }),
    );
  } catch (err) {
    console.error(
      JSON.stringify({
        event: "cron_health_check_failed",
        error: err instanceof Error ? err.message : String(err),
      }),
    );
  }
}
