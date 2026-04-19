import serverless from "serverless-http";

import { createServer } from "../../backend/src/index";

export const handler = serverless(createServer());
