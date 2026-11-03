import { PlatformRole } from "../../modules/database/entities";

export interface AuthUser {
  sub: string;
  email: string;
  platformRole: PlatformRole;
}
