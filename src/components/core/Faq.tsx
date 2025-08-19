'use client';

// components/Faq.tsx
import * as React from 'react';
import { type DictionaryType } from '@/get-dictionary';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Container,
  List,
  ListItem,
  ListItemText,
  Typography,
} from '@mui/material';
import { Minus } from '@phosphor-icons/react/dist/ssr/Minus';
import { Plus } from '@phosphor-icons/react/dist/ssr/Plus';

import { SolutionUsage } from '../point-identity/QuestionAnswer/SolutionUsage';
import { useDictionary } from './dictionary-provider/DictionaryContext';

const getFaqData = (data: DictionaryType['faq']) => [
  {
    question: data.qs1,
    answer: data.rs1,
  },
  {
    question: data.qs2,
    answer: data.rs2,
  },
  {
    question: data.qs3,
    answer: data.rs3,
  },
  {
    question: data.qs4,
    answer: (
      <>
        <Typography component="p" variant="h6" gutterBottom>
          {data.rs4}
        </Typography>
        <List>
          <ListItem>
            <ListItemText primary={data.rs4_l1} />
          </ListItem>
          <ListItem>
            <ListItemText primary={data.rs4_l2} />
          </ListItem>
        </List>
      </>
    ),
  },
  {
    question: data.qs5,
    answer: data.rs5,
  },
  {
    question: data.qs6,
    answer: data.rs6,
  },
  {
    question: data.qs7,
    answer: data.rs7,
  },
  {
    question: data.qs8,
    answer: data.rs8,
  },
  {
    question: data.qs9,
    answer: SolutionUsage(data),
  },
];

interface FaqProps {
  pt?: number;
}

const Faq: React.FC<FaqProps> = ({ pt }) => {
  const { faq: localizedFaq } = useDictionary();
  const faqData = getFaqData(localizedFaq);

  const [expanded, setExpanded] = React.useState<number | false>(false);

  const handleChange =
    (panel: number) =>
    (event: React.ChangeEvent<object>, isExpanded: boolean): void => {
      setExpanded(isExpanded ? panel : false);
    };

  return (
    <Box sx={{ bgcolor: 'background.level2', width: '100vw', pb: 8, pt }}>
      <Container maxWidth="lg">
        <Typography variant="h4" textAlign="center" mb={4} gutterBottom>
          {localizedFaq.title}
        </Typography>
        {faqData.map((faq, index) => (
          <Accordion key={index} expanded={expanded === index} onChange={handleChange(index)}>
            <AccordionSummary expandIcon={expanded === index ? <Minus /> : <Plus />}>
              <Typography fontWeight={500}>{faq.question}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography component="div">{faq.answer}</Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Container>
    </Box>
  );
};

export default Faq;
