import React from 'react';
import Link from 'next/link';

interface CustomLinkProps {
  href: string;
  children: React.ReactNode;
}

function CustomLink({ children, href }: CustomLinkProps) {
  return (
    <Link
      href={href}
      style={{
        textDecoration: 'none',
        color: '#037FFF',
      }}
    >
      {children}
    </Link>
  );
}

export default CustomLink;
