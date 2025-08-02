'use client';

import Link from 'next/link';
import {
  Breadcrumbs as MuiBreadcrumbs,
  Typography,
  Link as MuiLink,
} from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type Props = {
  items: BreadcrumbItem[];
};

export default function Breadcrumbs({ items }: Props) {
  return (
    <MuiBreadcrumbs
      separator={<NavigateNextIcon fontSize="small" />}
      aria-label="breadcrumb"
      sx={{ mb: 3 }}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        if (!isLast && item.href) {
          return (
            <MuiLink
              key={index}
              component={Link}
              underline="hover"
              color="inherit"
              href={item.href}
            >
              {item.label}
            </MuiLink>
          );
        }

        return (
          <Typography key={index} color="text.primary" sx={{ fontWeight: 500 }}>
            {item.label}
          </Typography>
        );
      })}
    </MuiBreadcrumbs>
  );
}