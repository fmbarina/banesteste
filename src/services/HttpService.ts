import { ServiceError } from "../types/ServiceError";

class HttpService {
  async fetchText(url: string): Promise<string> {
    const response = await fetch(url);

    if (!response.ok) {
      throw new ServiceError(
        "http_request_failed",
        `GET ${url} failed with HTTP ${response.status}`,
      );
    }

    return response.text();
  }
}

export default new HttpService();
