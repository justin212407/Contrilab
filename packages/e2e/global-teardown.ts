import { FullConfig } from "@playwright/test";

async function globalTeardown(config: FullConfig) {
  console.log("Global teardown starting...");

  // You can add global teardown logic here, such as:
  // - Cleaning up test data
  // - Stopping additional services
  // - Generating final reports

  console.log("Global teardown completed");
}

export default globalTeardown;
