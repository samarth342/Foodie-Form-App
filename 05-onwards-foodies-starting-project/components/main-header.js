'use client';

import Link from 'next/link';
import React from 'react';
import logoimage from '@/assets/logo.png';
import classes from './main-header.module.css';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export const Mainheader = () => {
  const path = usePathname();

  return (
    <header className={classes.header}>
      <Link className={classes.logo} href="/">
        <Image src={logoimage} alt="Logo" width={50} height={50} />
      </Link>

      <nav className={classes.nav}>
        <ul>
          <li>
            <Link
              href="/meals"
              className={`${classes.link} ${path.startsWith('/meals') ? classes.active : ''}`}
            >
              Browse Meals
            </Link>
          </li>
          <li>
            <Link
              href="/community"
              className={`${classes.link} ${path.startsWith('/community') ? classes.active : ''}`}
            >
              Foodie Community
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};
