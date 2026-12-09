# Migración al repositorio oficial

Origen: `github.com/0c1av10/devfestdec2026oct` (temporal). Destino: `github.com/gdg-caracas/devfestdec2026`.

## Opción A: conservar historial (recomendada)

```bash
git clone --mirror https://github.com/0c1av10/devfestdec2026oct.git
cd devfestdec2026oct.git
git push --mirror https://github.com/gdg-caracas/devfestdec2026.git
```

Requiere permiso de escritura en `gdg-caracas/devfestdec2026` y que el destino esté vacío (o aceptar que `--mirror` reemplaza sus ramas).

## Opción B: transferir el repositorio

GitHub → *Settings → Danger zone → Transfer ownership* → organización `gdg-caracas`, nombre `devfestdec2026`. Conserva issues, PRs y redirige la URL antigua.

## Después de migrar

1. Revisar que `.github/workflows/ci.yml` corra en el nuevo repo (Actions habilitado).
2. Proteger `main`: PR obligatorio + CI verde.
3. Conectar Firebase App Hosting al repo nuevo (ver `docs/CONFIGURACION.md`).
4. Actualizar `NEXT_PUBLIC_SITE_URL` con el dominio oficial.
5. Archivar el repo temporal.
