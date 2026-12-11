// Entrada do Worker na Cloudflare (cloudflare.config.ts). Todas as páginas são do vinext.
import handler from "vinext/server/fetch-handler";

export default {
  fetch(request: Request, env: Env, ctx: ExecutionContext) {
    return handler.fetch(request, env, ctx);
  },
} satisfies ExportedHandler<Env>;
