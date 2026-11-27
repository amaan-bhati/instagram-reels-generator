import type {Dep} from '../../../../kit/DepFlow';

/**
 * The three dependencies, as services people actually run.
 *
 * Postgres and Redis stay. "Mail API" is now Stripe, because the request was
 * for logos that carry recognition and a generic mail API has no mark to show.
 * It is also the better example: a payment call is the one nobody wants a test
 * suite hitting for real, which is exactly what the replay beat is about.
 *
 * Latencies and call counts are illustrative, not captured. Replace them with
 * real `keploy record` output before this goes anywhere near docs.
 */
export const RECORD_DEPS: Dep[] = [
  {key: 'postgres', name: 'Postgres', latency: '35ms', calls: '4 calls', fill: 0.58},
  {key: 'redis', name: 'Redis', latency: '12ms', calls: '2 calls', fill: 0.3},
  {key: 'stripe', name: 'Stripe', latency: '48ms', calls: '1 call', fill: 0.42},
];

/** the same three, served from the sandbox, so nothing is really called */
export const REPLAY_DEPS: Dep[] = RECORD_DEPS.map((d) => ({...d, latency: '0ms'}));
