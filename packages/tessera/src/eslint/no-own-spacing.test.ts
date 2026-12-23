import { ruleTester } from '../../test/guards/rule-tester.ts'
import { noOwnSpacing } from './no-own-spacing.ts'

const GROUP = "import { Group } from '@mattymroz/tessera/group'\nimport { Text } from '@mattymroz/tessera/text'\n"
const distance = (name: string) => [{ messageId: 'distance', data: { name } }]
const spacer = [{ messageId: 'spacer' }]

ruleTester.run('no-own-spacing', noOwnSpacing, {
  valid: [
    `${GROUP}<Group axis="column" gap="near"><Text>Chapter 12</Text></Group>`,
    `${GROUP}<Text>Long Street 4<br />12-345 Riverside</Text>`,
    `${GROUP}<Text>{street}<br />{city}</Text>`,
    `${GROUP}<Text>12&nbsp;pages</Text>`,
    "import { Chart } from './chart'\n<Chart gap={4} padding={8} />",
  ],
  invalid: [
    { code: `${GROUP}<Group gap={12} />`, errors: distance('gap') },
    { code: `${GROUP}<Group gap="12px" />`, errors: distance('gap') },
    { code: `${GROUP}<Group padding="near" />`, errors: distance('padding') },
    { code: `${GROUP}<Text marginTop={4}>Chapter 12</Text>`, errors: distance('marginTop') },
    { code: `${GROUP}<Text mb="near">Chapter 12</Text>`, errors: distance('mb') },
    { code: `${GROUP}<Group><Text>One</Text><br /><Text>Two</Text></Group>`, errors: spacer },
    { code: `${GROUP}<Text>&nbsp;</Text>`, errors: spacer },
    { code: '<div>&nbsp;<br /></div>', errors: [...spacer, ...spacer] },
  ],
})
