import { expect, test } from '@playwright/test'
import { open, withPage } from '../../../test/browser/open'

test('avatar writes the same initials in every language of the browser', ({ browser }) =>
  withPage(browser, { locale: 'tr-TR' }, async (page) => {
    await open(page, 'avatar/Extremes')
    await expect(page.getByRole('img', { name: 'ilya ivanov' })).toHaveText('II')
  }))

test('avatar group counts who is left over and says nothing when nobody is', async ({ page }) => {
  await open(page, 'avatar/Preview,avatar/Extremes')
  await expect(page.getByRole('group', { name: 'Readers' })).toHaveText(/\+3$/)
  await expect(page.getByRole('group', { name: 'Everybody' })).toHaveText(/99\+$/)
  await expect(page.getByRole('group', { name: 'Both of them' })).toHaveText('ALAT')
})
