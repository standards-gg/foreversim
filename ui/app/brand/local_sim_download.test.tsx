import { SimToolbarView } from '@app/header/SimToolbar/SimToolbar';
import { render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';

vi.mock('@i18n/config', () => ({ default: { t: (key: string) => key } }));
// The test page counts as the local sim, which never offers itself: ask as the hosted site does.
vi.mock('@ui-kit/utils/dom', async importOriginal => ({ ...(await importOriginal<typeof import('@ui-kit/utils/dom')>()), isNative: () => false }));

it('offers no local sim download in the spec page toolbar', () => {
	render(<SimToolbarView knownIssues={[]} outdatedNativeSim={false} onOpenSettings={() => {}} />);

	const downloads = screen.queryAllByRole('link').filter(link => link.getAttribute('aria-label') === 'info.download_native_sim');
	expect(downloads, 'the toolbar links a local sim download the site does not publish').toHaveLength(0);
});
