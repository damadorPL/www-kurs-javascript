export function attachNotesDelegation(notesEl, onLog = () => {}) {
  const handleClick = (event) => {
    const btn = event.target.closest('button[data-action]');
    if (!btn || !notesEl.contains(btn)) return;

    const item = btn.closest('li[data-id]');
    if (!item) return;

    if (btn.dataset.action === 'pin') {
      const pinned = item.classList.toggle('pinned');
      onLog(`notatka ${item.dataset.id} przypięta: ${pinned}`);
    } else if (btn.dataset.action === 'delete') {
      item.remove();
      onLog(`notatka ${item.dataset.id} usunięta`);
    }
  };

  notesEl.addEventListener('click', handleClick);
  return () => notesEl.removeEventListener('click', handleClick);
}
