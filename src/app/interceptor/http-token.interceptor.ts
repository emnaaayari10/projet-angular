import { HttpHeaders, HttpInterceptorFn } from '@angular/common/http';
import { KeycloackService } from '../services/keycloack.service';
import { inject } from '@angular/core';

export const httpTokenInterceptor: HttpInterceptorFn = (req, next) => {

  const keycloakService = inject(KeycloackService);

    const token = keycloakService.keycloak.token;

  if (token) {
      const authReq = req.clone({
        headers: new HttpHeaders({
          Authorization: `Bearer ${token}`
        })
      });
      return next(authReq);
    }

  return next(req);
};
