import { Badge } from '@mattymroz/tessera/badge'
import { Button } from '@mattymroz/tessera/button'
import { Card, CardActions, CardHeader } from '@mattymroz/tessera/card'
import { Tab, TabPanel, Tabs, TabsList } from '@mattymroz/tessera/tabs'
import { Text } from '@mattymroz/tessera/text'

export function Drawing() {
  return (
    <Card>
      <CardHeader
        level={2}
        title="Ground floor"
        description="A1.02, revision 6"
        action={
          <Badge tone="warning" dot size="md">
            In review
          </Badge>
        }
      />
      <Tabs defaultValue="notes">
        <TabsList aria-label="Drawing">
          <Tab value="notes">Notes</Tab>
          <Tab value="files">Files</Tab>
          <Tab value="people">People</Tab>
        </TabsList>
        <TabPanel value="notes">
          <Text as="p">Move the door of the study 20 cm to the left.</Text>
        </TabPanel>
        <TabPanel value="files">
          <Text as="p">ground-floor.dwg, site-model.skp</Text>
        </TabPanel>
        <TabPanel value="people">
          <Text as="p">Two architects and one engineer.</Text>
        </TabPanel>
      </Tabs>
      <CardActions>
        <Button variant="soft">Comment</Button>
        <Button variant="solid">Approve</Button>
      </CardActions>
    </Card>
  )
}
