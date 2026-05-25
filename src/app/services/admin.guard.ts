import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { isAdminSignal, isAuthInitialised } from './firebase';
import { effect } from '@angular/core';

export const adminGuard = () => {
  const router = inject(Router);
  
  if (isAuthInitialised() && !isAdminSignal()) {
    router.navigate(['/admin/login']);
    return false;
  }
  
  return true;
};
