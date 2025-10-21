import type {
  BaseRequestData,
  BaseRequestDto,
  DtoType,
  ResourceType,
} from "./request-dtos";
import type {
  BaseResponseData,
  BaseResponseDto,
  Status,
} from "./response-dtos";

export type Handler = (data: BaseRequestData | undefined) => BaseResponseData;

class Router {
  private routes: Map<DtoType, Map<ResourceType, Handler>>;
  private static instance: Router;

  private constructor() {
    this.routes = new Map();
  }

  public static getInstance(): Router {
    if (!Router.instance) {
      Router.instance = new Router();
    }
    return Router.instance;
  }

  private addRoute(type: DtoType, resource: ResourceType, handler: Handler) {
    if (!this.routes.has(type)) {
      this.routes.set(type, new Map());
    }
    const typeMap = this.routes.get(type)!;
    typeMap.set(resource, handler);
  }

  get(resource: ResourceType, handler: Handler) {
    this.addRoute("GET", resource, handler);
  }

  post(resource: ResourceType, handler: Handler) {
    this.addRoute("POST", resource, handler);
  }

  handle(
    request: BaseRequestDto<DtoType, ResourceType, BaseRequestData>
  ): BaseResponseDto<Status, ResourceType, BaseResponseData> {
    const { type, resource, requestId, data } = request;
    const typeMap = this.routes.get(type);

    if (!typeMap) {
      return {
        status: "error",
        message: `Unsupported type ${type}`,
        requestId,
        resource,
      };
    }

    const handler = typeMap.get(resource);
    if (!handler) {
      return {
        status: "error",
        message: `Resource '${resource}' not found`,
        requestId,
        resource,
      };
    }

    try {
      const response = handler(data);
      return {
        status: "success",
        requestId,
        resource,
        message: "OK",
        data: response,
      };
    } catch (error: any) {
      return {
        status: "error",
        resource,
        requestId,
        message: error.message || "Internal error",
      };
    }
  }
}

export const router = Router.getInstance();
