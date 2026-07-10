import { Box, Link, Paper, Stack, Typography } from '@mui/material';
import LanguageOutlinedIcon from '@mui/icons-material/LanguageOutlined';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import type { FinancialAidResourceLinkDto } from '../../api/financialAidApi';

const iconByLabel: Record<string, typeof LanguageOutlinedIcon> = {
  'FAFSA Official Site': LanguageOutlinedIcon,
  'Scholarship Search': SearchOutlinedIcon,
  'Loan Master Promissory Note': DescriptionOutlinedIcon,
};

export function ResourcesCard({ resources }: { resources: FinancialAidResourceLinkDto[] }) {
  return (
    <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3 }}>
      <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
        Resources
      </Typography>

      <Stack spacing={1.75}>
        {resources.map((resource) => {
          const Icon = iconByLabel[resource.label] ?? DescriptionOutlinedIcon;
          return (
            <Link
              key={resource.id}
              href={resource.href}
              underline="none"
              sx={{ color: 'text.primary' }}
            >
              <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
                <Box
                  sx={{
                    width: 30,
                    height: 30,
                    borderRadius: 1.5,
                    bgcolor: '#EEF2FF',
                    color: 'primary.main',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon sx={{ fontSize: 16 }} />
                </Box>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {resource.label}
                </Typography>
              </Stack>
            </Link>
          );
        })}
      </Stack>
    </Paper>
  );
}
