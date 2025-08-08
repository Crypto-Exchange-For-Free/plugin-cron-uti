import { setUpSequelize } from "./sequelize";
import { CronJob } from "cron";
import { scan } from "./controllers/scan";
import { getCronjobTime } from "./setup";

const main = async () => {
  setUpSequelize();

  let time = await getCronjobTime();

  const refundCronjob = new CronJob(
    time,
    async () => {
      await scan();
      time = await getCronjobTime();
    },
    null,
    true,
    "America/Los_Angeles"
  );
  refundCronjob.start();
}

main();
