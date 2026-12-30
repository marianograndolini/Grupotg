# Presupuestador Grupo TG

Herramienta para cotizar venta de mármol por metro cuadrado, con acceso por mail y un presupuesto imprimible.

## Uso

1. El usuario ingresa su mail y recibe un código de verificación.
2. Completa nombre, apellido y teléfono.
3. Arma el presupuesto en la pestaña **Presupuesto**.
4. Modifica sus datos personales en la pestaña **Datos**.

## Puntos de extensión

### Logo

El logo todavía no está cargado. La interfaz y el presupuesto reservan un recuadro (`data-logo-slot="grupo-tg"`).

Cuando llegue el archivo:

1. Copiarlo a `public/logo-grupo-tg.svg` (o `.png`).
2. En `src/data/catalog.ts`, poner `company.logoSrc` en `"/logo-grupo-tg.svg"`.

### Catálogo de productos

`products` en `src/data/catalog.ts` empieza vacío. Cada producto admite:

- `id`, `name`, `material`, `pricePerM2`
- opcionales: `thicknessMm`, `finish`, `notes`, `active`

Mientras el listado esté vacío, cada pieza se cotiza a mano con nombre, material y precio por m².

### Extras

`extras` en el mismo archivo ya incluye envío, ingletado y traforo. Para sumar otro adicional, agregar una fila con `id`, `name`, `unit`, `unitPrice`, `hint` y `active`.

Si `unitPrice` es `null`, el precio se carga al armar el presupuesto.

### IVA

`company.taxRate` está en `null`. Cuando se defina la alícuota, el presupuesto calcula el impuesto.

## Correo

El código se envía con `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` y `MAIL_FROM`. En la vista local, si esas variables no están, el código se muestra en pantalla para poder probar el acceso.

## Desarrollo

```bash
npm install
npm run dev
npm test
npm run build
```
