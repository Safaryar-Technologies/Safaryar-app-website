export default {
  async fetch(request: Request, env: { ASSETS: Fetcher }): Promise<Response> {
    // Serve static files from the uploaded assets bundle
    return env.ASSETS.fetch(request);
  },
};
