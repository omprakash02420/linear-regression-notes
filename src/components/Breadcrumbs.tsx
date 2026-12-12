import React from 'react';
import { Breadcrumbs as MuiBreadcrumbs, Link, Typography } from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

export interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items }) => {
  return (
    <MuiBreadcrumbs
      separator={<NavigateNextIcon fontSize="small" />}
      aria-label="breadcrumb"
      sx={{ mb: 2 }}
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        if (isLast || !item.onClick) {
          return (
            <Typography
              key={idx}
              variant="body2"
              color={isLast ? 'text.primary' : 'text.secondary'}
              fontWeight={isLast ? 600 : 400}
            >
              {item.label}
            </Typography>
          );
        }
        return (
          <Link
            key={idx}
            component="button"
            variant="body2"
            underline="hover"
            color="text.secondary"
            onClick={item.onClick}
          >
            {item.label}
          </Link>
        );
      })}
    </MuiBreadcrumbs>
  );
};
