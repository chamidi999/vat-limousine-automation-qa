
import type { BrowserContext } from '@playwright/test';

export async function enableNetworkSafety(
  context: BrowserContext
): Promise<void> {

  // Block external HTTP requests
  await context.route('**/*', async (route) => {

    const requestMethod = route.request().method();

    console.log(`[BLOCKED] ${requestMethod} request`);

    await route.abort('blockedbyclient');

  });

  // Block WebSocket connections
  await context.routeWebSocket('**/*', (ws) => {

    console.log('[BLOCKED] WebSocket connection');

    ws.close();

  });

}
