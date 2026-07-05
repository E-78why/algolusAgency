import { useState } from 'react';
import {
  Box,
  Button,
  Chip,
  Link,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import type { SemesterRecord } from '../../data/mockAcademicData';

function gradeColors(grade: string): { bg: string; color: string } {
  if (grade.startsWith('A')) return { bg: '#E8F7EE', color: '#1F9254' };
  if (grade.startsWith('B')) return { bg: '#EEF2FF', color: '#2F5FE3' };
  if (grade.startsWith('C')) return { bg: '#FFF1E6', color: '#B5540A' };
  return { bg: '#FDECEC', color: '#D33A3A' };
}

export function CourseGradesCard({
  semesters,
  lastUpdated,
}: {
  semesters: SemesterRecord[];
  lastUpdated: string;
}) {
  const [activeLabel, setActiveLabel] = useState(semesters[0].label);
  const activeSemester = semesters.find((semester) => semester.label === activeLabel) ?? semesters[0];

  return (
    <Paper variant="outlined" sx={{ borderRadius: 3, overflow: 'hidden' }}>
      <Stack
        direction="row"
        sx={{ alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1.5, p: 2.5, pb: 2 }}
      >
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
          Course Grades
        </Typography>
        <Stack direction="row" spacing={1}>
          {semesters.map((semester) => {
            const active = semester.label === activeLabel;
            return (
              <Button
                key={semester.label}
                size="small"
                onClick={() => setActiveLabel(semester.label)}
                variant={active ? 'contained' : 'outlined'}
                sx={{
                  bgcolor: active ? 'primary.main' : 'transparent',
                  color: active ? '#fff' : 'text.secondary',
                  borderColor: 'divider',
                  '&:hover': { bgcolor: active ? 'primary.dark' : 'action.hover' },
                }}
              >
                {semester.label}
              </Button>
            );
          })}
        </Stack>
      </Stack>

      <Box sx={{ overflowX: 'auto' }}>
        <Table sx={{ minWidth: 560 }}>
          <TableHead>
            <TableRow>
              {['Course Code', 'Course Title', 'Credits', 'Grade', 'Points'].map((header) => (
                <TableCell
                  key={header}
                  sx={{ color: 'text.secondary', fontWeight: 700, fontSize: 12, letterSpacing: 0.5, border: 0 }}
                >
                  {header.toUpperCase()}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {activeSemester.courses.map((course) => {
              const colors = gradeColors(course.grade);
              return (
                <TableRow key={course.code} sx={{ '&:last-of-type td': { border: 0 } }}>
                  <TableCell sx={{ fontWeight: 700 }}>{course.code}</TableCell>
                  <TableCell sx={{ color: 'primary.main', fontWeight: 500 }}>{course.title}</TableCell>
                  <TableCell>{course.credits.toFixed(1)}</TableCell>
                  <TableCell>
                    <Chip
                      label={course.grade}
                      size="small"
                      sx={{ bgcolor: colors.bg, color: colors.color, fontWeight: 700, minWidth: 44 }}
                    />
                  </TableCell>
                  <TableCell>{course.points.toFixed(2)}</TableCell>
                </TableRow>
              );
            })}
            <TableRow sx={{ bgcolor: '#F7F8FB' }}>
              <TableCell sx={{ fontWeight: 700, border: 0 }}>SEMESTER TOTALS</TableCell>
              <TableCell sx={{ border: 0 }} />
              <TableCell sx={{ fontWeight: 700, border: 0 }}>{activeSemester.totals.credits.toFixed(1)}</TableCell>
              <TableCell sx={{ fontWeight: 700, border: 0 }}>{activeSemester.totals.gpa.toFixed(2)}</TableCell>
              <TableCell sx={{ fontWeight: 700, border: 0 }}>{activeSemester.totals.points.toFixed(2)}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </Box>

      <Stack
        direction="row"
        sx={{ alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1, px: 2.5, py: 2 }}
      >
        <Typography variant="caption" color="text.secondary">
          Last updated: {lastUpdated}
        </Typography>
        <Stack direction="row" spacing={2}>
          <Link href="#" underline="hover" variant="caption" sx={{ fontWeight: 600 }}>
            Grade Appeal Policy
          </Link>
          <Link href="#" underline="hover" variant="caption" sx={{ fontWeight: 600 }}>
            Grading Scale
          </Link>
        </Stack>
      </Stack>
    </Paper>
  );
}
