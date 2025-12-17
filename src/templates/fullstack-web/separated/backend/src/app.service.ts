import { Injectable } from "@nestjs/common";

@Injectable()
export class AppService {
  getHello(): string {
    return "{{PROJECT_NAME_PASCAL}} API is running!";
  }
}

