// "Restore a backup" control, used by settings and the first onboarding step.

import { h, toast } from '../ui.js';
import { readBackup, restoreBackup } from '../backup.js';

/**
 * A label-as-button that opens the file picker. A bad file is rejected with an Arabic
 * message and nothing changes; a good one replaces all progress after a confirm.
 */
export function importControl({ label, cls = 'btn block', onDone }) {
  const input = h('input', { type: 'file', accept: '.json,application/json', class: 'visually-hidden' });
  input.addEventListener('change', async () => {
    const file = input.files[0];
    input.value = '';
    if (!file) return;
    const result = await readBackup(file);
    if (!result.ok) { alert(result.error); return; }
    if (!confirm('الاستيراد يستبدل كل تقدّمك الحالي بالنسخة اللي اخترتها. تكمل؟')) return;
    await restoreBackup(result.dump);
    await onDone();
    toast('رجعت النسخة الاحتياطية'); // after navigating, so it shows on the next screen
  });
  return h('label', { class: cls }, label, input); // the label opens the hidden picker
}
