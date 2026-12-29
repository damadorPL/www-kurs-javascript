export async function summarizeBatch(jobs) {
  const settled = await Promise.allSettled(
    jobs.map(([, promise]) => promise)
  );

  const ok = [];
  const failed = [];

  settled.forEach((result, i) => {
    const [name] = jobs[i];
    if (result.status === 'fulfilled') {
      ok.push(name);
    } else {
      failed.push(`${name}: ${result.reason?.message ?? String(result.reason)}`);
    }
  });

  return { ok, failed };
}
