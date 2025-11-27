'use client';

import { useEffect } from 'react';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

export default function ClientBootstrap() {
  useEffect(() => {
    // Bootstrap JavaScript is automatically initialized
    // when the component mounts on the client side
  }, []);

  return null;
}