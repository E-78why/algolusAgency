import { Accordion, AccordionDetails, AccordionSummary, Link, Stack, Typography } from '@mui/material';
import ExpandMoreOutlinedIcon from '@mui/icons-material/ExpandMoreOutlined';
import type { FaqEntryDto } from '../../api/supportApi';

export function FaqAccordionList({ faqs }: { faqs: FaqEntryDto[] }) {
  return (
    <Stack spacing={2}>
      <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
          Frequently Asked Questions
        </Typography>
        <Link href="#" underline="hover" variant="body2" sx={{ fontWeight: 600 }}>
          View All Articles
        </Link>
      </Stack>

      <Stack spacing={1.5}>
        {faqs.map((faq) => (
          <Accordion
            key={faq.id}
            disableGutters
            elevation={0}
            variant="outlined"
            sx={{ borderRadius: '12px !important', '&:before': { display: 'none' } }}
          >
            <AccordionSummary expandIcon={<ExpandMoreOutlinedIcon />}>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {faq.question}
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {faq.answer}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Stack>
    </Stack>
  );
}
