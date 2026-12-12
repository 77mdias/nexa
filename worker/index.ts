// Entrada do Worker na Cloudflare (cloudflare.config.ts). Todas as páginas são do vinext.
import handler from "vinext/server/fetch-handler";

export default {
  fetch(request: Request, env: Env, ctx: ExecutionContext) {
    const url = new URL(request.url);
    // Produção só em https. No dev e no preview o host é localhost e nada muda.
    if (url.protocol === "http:" && url.hostname.endsWith(".wdias.tech")) {
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }
    return handler.fetch(request, env, ctx);
  },
} satisfies ExportedHandler<Env>;
