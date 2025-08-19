import * as React from 'react';
import { type DictionaryType } from '@/get-dictionary';
import { Box, List, ListItem, ListItemText, Typography } from '@mui/material';

export function SolutionUsage(data: DictionaryType['faq']) {
  return (
    <>
      <Box mb={4}>
        <Typography variant="h6" gutterBottom>
          {data.rs9_1}
        </Typography>
        <List>
          <ListItem>
            <ListItemText primary={`1. ${data.rs9_1_a}`} />
          </ListItem>
          <ListItem>
            <ListItemText primary={`2. ${data.rs9_1_b}`} />
          </ListItem>
          <ListItem>
            <ListItemText primary={`3. ${data.rs9_1_c}`} />
          </ListItem>
          <ListItem>
            <ListItemText primary={`4. ${data.rs9_1_d}`} />
          </ListItem>
          <ListItem>
            <ListItemText primary={`5. ${data.rs9_1_e}`} />
          </ListItem>
        </List>
      </Box>

      <Box mb={4}>
        <Typography variant="h6" gutterBottom>
          {data.rs9_2}
        </Typography>
        <List>
          <ListItem>
            <ListItemText primary={`1. ${data.rs9_2_a}`} />
          </ListItem>
          <ListItem>
            <ListItemText primary={`2. ${data.rs9_2_b}`} />
          </ListItem>
          <ListItem>
            <ListItemText primary={`3. ${data.rs9_2_c}`} />
          </ListItem>
          <ListItem>
            <ListItemText primary={`4. ${data.rs9_2_d}`} />
          </ListItem>
        </List>
      </Box>

      <Box mb={4}>
        <Typography variant="h6" gutterBottom>
          {data.rs9_3}
        </Typography>
        <List>
          <ListItem>
            <ListItemText primary={`1. ${data.rs9_3_a}`} />
          </ListItem>
          <ListItem>
            <ListItemText primary={`2. ${data.rs9_3_b}`} />
          </ListItem>
          <ListItem>
            <ListItemText primary={`3. ${data.rs9_3_c}`} />
          </ListItem>
          <ListItem>
            <ListItemText primary={`4. ${data.rs9_3_d}`} />
          </ListItem>
          <ListItem>
            <ListItemText primary={`5. ${data.rs9_3_e}`} />
          </ListItem>
        </List>
      </Box>
    </>
  );
}
