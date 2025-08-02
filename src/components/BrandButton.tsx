import { Button, ButtonProps } from '@mui/material';

export default function BrandButton(props: ButtonProps) {
  const { sx, children, ...other } = props;
  return (
    <Button
      variant="contained"
      size="medium"
      sx={{
        color: '#FFFFFF',
        fontWeight: 'bold',
        px: 4,
        py: 1.5,
        borderRadius: 3,
        border: 'none',
        textTransform: 'none',
        background: 'linear-gradient(90deg, #073C83, #7A2357, #D20F35)',
        backgroundSize: '200% 200%',
        transition: 'background-position 0.5s ease',
        '&:hover': {
          backgroundPosition: 'right center',
        },
        '&.Mui-disabled': {
          color: '#FFFFFF',
        },
        ...sx,
      }}
      {...other}
    >
      {children}
    </Button>
  );
}