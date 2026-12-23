import { IconButton } from '../IconButton';
import { useTranslation } from 'react-i18next';

const focusIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="pointer-events:none">
<path d="M4 8V6a2 2 0 0 1 2-2h2"/>
<path d="M16 4h2a2 2 0 0 1 2 2v2"/>
<path d="M20 16v2a2 2 0 0 1-2 2h-2"/>
<path d="M8 20H6a2 2 0 0 1-2-2v-2"/>
<circle cx="12" cy="12" r="3"/>
</svg>`;

interface Props {
  isFocusMode: boolean;
  onClick: () => void;
}

export const FocusModeButton = ({ isFocusMode, onClick }: Props) => {
  const { t } = useTranslation();

  return (
    <div onClick={onClick}>
      <IconButton
        tooltip={isFocusMode ? t('exit-focus-mode') : t('focus-mode')}
        icon={focusIcon}
        classNames={{
          icon: `${isFocusMode ? 'text-primary' : ''} pointer-events-none`,
        }}
      />
    </div>
  );
};
