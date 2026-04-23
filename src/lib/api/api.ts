/**
 * Api.ts
 * In this Component All fetch methods like GET,POST,PATCH are defined commonly so we can use ApiUtil class throughout the Project.
 */

import Utils from "../utils";
import AuthUtil from "../utils/auth";
import { StoreUtil } from "../utils/store";

// Base URL for API requests
const BASEURL = process.env.NEXT_PUBLIC_API_BASEURL || "/";
// Token keys
const VITE_PUBLIC_ACCESS_TOKEN_KEY =
  process.env.NEXT_PUBLIC_ACCESS_TOKEN_KEY || "";
const VITE_PUBLIC_REFRESH_TOKEN_KEY =
  process.env.NEXT_PUBLIC_REFRESH_TOKEN_KEY || "";
if (typeof window !== "undefined") {
  // Get the site's base URL from the window location
  const VITE_PUBLIC_SITE_BASEURL = window.location.origin || "/";
}

// Default headers for API requests
const DEFAULT_HEADERS: RequestInit = {
  method: "GET",
  mode: "cors",
  cache: "no-cache",
  credentials: "same-origin",
  headers: {
    "Content-Type": "application/json",
  },
  redirect: "follow",
  referrer: "no-referrer",
};
// Class definition for ApiUtil
class ApiUtil {
  /**
   * Get an instance of the ApiUtil class
   */
  static getClientInstance() {
    return new ApiUtil();
  }

  private abortControllers: Array<AbortController> = [];

  /**
   * Validate the request data
   */
  private validateRequest(data: any) {
    if (data.constructor.name == "FormData") return data;
    else return JSON.stringify(data);
  }

  /**
   * Validate the API response
   */
  private async validateResponse(response: Response) {
    const contentType = response.headers.get("content-type");
    if (contentType?.includes("application/json")) {
      const data = await response.json();
      const token = data?.data?.authToken;
      if (token) AuthUtil.setToken(token);
      return await data;
    } else if (contentType?.includes("application/octet-stream")) {
      return await response.blob();
    }
  }
  /**
   * Common function for making API requests
   */
  private async apiFetch(
    url: string,
    requestInit: RequestInit = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    },
    requestData: object | undefined = undefined
  ): Promise<any> {
    try {
      if (!url) throw "No url provided";

      // Create AbortController for this request
      const controller = new AbortController();
      this.abortControllers.push(controller);

      const init = {
        ...DEFAULT_HEADERS,
        ...requestInit,
        signal: controller.signal, // Add abort signal
        ...(requestData ? { body: this.validateRequest(requestData) } : {}),
      };
      init.headers = {
        ...(init.headers ?? {}),
        ...AuthUtil.getToken() && { Authorization: `${AuthUtil.getToken()}` },
      };

      const response = await fetch(`${BASEURL}${url}`, init);

      // Remove controller after successful response
      this.abortControllers = this.abortControllers.filter(
        (c) => c !== controller
      );

      if (response.status >= 200 && response.status <= 299) {
        return this.validateResponse(response);
      } else {
        if (response.status == 403 || response.status == 401) {
          StoreUtil.removeCookie(VITE_PUBLIC_ACCESS_TOKEN_KEY);
          StoreUtil.removeCookie(VITE_PUBLIC_REFRESH_TOKEN_KEY);
          StoreUtil.removeAllCookies();
          Utils.sleep(1500);

          // reload to site main page
          Utils.redirectUrl("/login");
        }
        throw new Error(`${response.status} ${response.statusText}`);
      }
    } catch (error: any) {
      // Check if the error is due to request abortion (page refresh, navigation, etc.)
      if (error.name === "AbortError" || error.message?.includes("aborted")) {
        console.log(
          "Request was aborted (likely due to page refresh/navigation)"
        );
        return null; // Return null or handle gracefully without triggering logout
      }

      // For other network errors or fetch failures, don't trigger logout
      if (error instanceof TypeError && error.message?.includes("fetch")) {
        console.error("Network error:", error);
        throw error; // Re-throw so calling code can handle appropriately
      }

      this.errorHandler(error);
      throw error; // Re-throw the error so calling code can handle it
    }
  }
  /**
   * Make a GET request
   */
  public get = async (url: string, data = {}, headers = {}): Promise<any> => {
    return await this.apiFetch(`${url}${Utils.getQueryString(data)}`, {
      ...(headers ? { headers } : {}),
      method: "GET",
    });
  };
  /**
   * Make a POST request
   */
  public post = async (url: string, data = {}, headers?: any): Promise<any> => {
    return await this.apiFetch(
      url,
      {
        ...(headers ? { headers } : {}),
        method: "POST",
      },
      data
    );
  };
  /**
   * Make a patch request
   */
  public async patch(url: string, data = {}, headers?: any): Promise<any> {
    return await this.apiFetch(
      // `${url}${Utils.getQueryString(data)}`,
      `${url}`,
      {
        ...(headers ? { headers } : {}),
        method: "PATCH",
      },
      data
    );
  }
  /**
   * Make a delete request
   */
  public async delete(url: string, data = {}, headers?: any): Promise<any> {
    return await this.apiFetch(
      `${url}${Utils.getQueryString(data)}`,
      {
        ...(headers ? { headers } : {}),
        method: "DELETE",
      },
      data
    );
  }
  // Handle API request errors
  public errorHandler(error: any) {
    console.error(error);
  }
  // Abort all ongoing API requests
  public abortAllRequests = () => {
    for (let controller of this.abortControllers) {
      controller.abort();
    }
    this.abortControllers = [];
  };
  // Handler for aborted requests
  public abortRequestHandler = (abort: any) => {};
}
// Singleton instance of ApiUtil
const apiUtil: ApiUtil = ApiUtil.getClientInstance();
export { apiUtil as default };
