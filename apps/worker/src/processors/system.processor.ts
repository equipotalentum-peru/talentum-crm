import { Logger } from '@nestjs/common';
import { Processor, WorkerHost } from '@nestjs/bullmq';
import type { Job } from 'bullmq';

@Processor('system')
export class SystemProcessor extends WorkerHost {
  private readonly logger = new Logger(SystemProcessor.name);

  async process(
    job: Job,
  ): Promise<{ status: 'ok'; jobId: string }> {
    if (job.name !== 'health-check') {
      throw new Error(`Unsupported system job: ${job.name}`);
    }

    this.logger.log(`Executing health check job: ${job.id}`);

    return {
      status: 'ok',
      jobId: String(job.id),
    };
  }
}