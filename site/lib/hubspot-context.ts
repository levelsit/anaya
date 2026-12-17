/**
 * Collect HubSpot/tracking context for lead submissions (hutk, page_uri, page_name, ip_address).
 * Matches API StoreRequest: hubspot_context.hutk, page_uri, page_name, ip_address.
 * Backend will add request IP if ip_address is missing.
 */
export async function getHubSpotContext(): Promise<{
    hubspot_context?: {
      hutk?: string;
      page_uri?: string;
      page_name?: string;
      ip_address?: string;
    };
  }> {
    if (typeof window === "undefined") return {};
    const getCookie = (name: string): string | undefined => {
      const value = `; ${document.cookie}`;
      const parts = value.split(`; ${name}=`);
      if (parts.length === 2) return parts.pop()?.split(";").shift();
      return undefined;
    };
    const getIpAddress = async (): Promise<string | undefined> => {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3000);
        const response = await fetch("https://api.ipify.org?format=json", {
          method: "GET",
          signal: controller.signal,
        });
        clearTimeout(timeoutId);
        const data = (await response.json()) as { ip?: string };
        return data.ip;
      } catch {
        return undefined;
      }
    };
    const hutk = getCookie("hubspotutk");
    const page_uri = window.location.href;
    const page_name = document.title;
    const ip_address = await getIpAddress();
    const hasAny = hutk ?? page_uri ?? page_name ?? ip_address;
    if (!hasAny) return {};
    return {
      hubspot_context: {
        ...(hutk && { hutk }),
        ...(page_uri && { page_uri }),
        ...(page_name && { page_name }),
        ...(ip_address && { ip_address }),
      },
    };
  }
  