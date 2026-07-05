import HelpOutlineOutlinedIcon from '@mui/icons-material/HelpOutlineOutlined';
import { SectionPlaceholder } from '../components/SectionPlaceholder';

export function SupportPage() {
  return (
    <SectionPlaceholder
      icon={HelpOutlineOutlinedIcon}
      title="Support"
      description="Help articles and a way to contact the student services desk will show up here once the support module is connected."
    />
  );
}
