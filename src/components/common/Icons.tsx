import type { BrandName } from '../../types/index.js';
import bootstrap from '../../assets/brands/bootstrap.svg';
import css from '../../assets/brands/css.svg';
import express from '../../assets/brands/express.svg';
import facebook from '../../assets/brands/facebook.svg';
import firebase from '../../assets/brands/firebase.svg';
import git from '../../assets/brands/git.svg';
import github from '../../assets/brands/github.svg';
import html5 from '../../assets/brands/html5.svg';
import instagram from '../../assets/brands/instagram.svg';
import javascript from '../../assets/brands/javascript.svg';
import linux from '../../assets/brands/linux.svg';
import mysql from '../../assets/brands/mysql.svg';
import nodedotjs from '../../assets/brands/nodedotjs.svg';
import php from '../../assets/brands/php.svg';
import python from '../../assets/brands/python.svg';
import react from '../../assets/brands/react.svg';
import tailwindcss from '../../assets/brands/tailwindcss.svg';

const brands: Record<BrandName, string> = {
  bootstrap, css, express, facebook, firebase, git, github, html5, instagram,
  javascript, linux, mysql, nodedotjs, php, python, react, tailwindcss,
};

export function BrandIcon({ brand, size = 16 }: { brand: BrandName; size?: number }) {
  const maskImage = `url("${brands[brand]}")`;

  return (
    <span
      aria-hidden="true"
      className="brand-icon"
      data-brand={brand}
      style={{ width: size, height: size, maskImage, WebkitMaskImage: maskImage }}
    />
  );
}
