export function summarizePaidOrders(orders) {
  const paid = orders.filter((o) => o.status === 'paid');
  const grouped = Object.groupBy(paid, (o) => o.category);

  return Object.entries(grouped)
    .map(([category, list]) => {
      const total = list.reduce((sum, o) => sum + o.cents, 0);
      return {
        category,
        total,
        formatted: `$${(total / 100).toFixed(2)}`,
      };
    })
    .toSorted((a, b) => b.total - a.total);
}
