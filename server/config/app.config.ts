import { MiddlewareConsumer } from "@nestjs/common";
import { LoggerMiddleware } from "../middlewares/logger.middleware";
import { RateLimiterMiddleware } from "../middlewares/rate-limiter.middleware";

export const appConfig = (customer: MiddlewareConsumer): void => {
  customer.apply(LoggerMiddleware).forRoutes("*");
  customer.apply(RateLimiterMiddleware).forRoutes("*");
};
