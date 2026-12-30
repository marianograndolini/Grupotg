# MARMOLER**IA**

Herramienta de Grupo TG para presupuestar venta de mármol.

Herramienta para cotizar venta de mármol por metro cuadrado, con acceso por mail y un presupuesto imprimible.

## Uso

1. El usuario ingresa su mail y recibe un código de verificación.
2. Completa nombre, apellido y teléfono.
3. Arma el presupuesto en la pestaña **Presupuesto**.
4. Modifica sus datos personales en la pestaña **Datos**.

## Puntos de extensión

### Logo y tipografía

Se usan las marcas y tipografías de grupotgsrl.com:

- Encabezado: **GRUPO TG** en Montserrat.
- Presupuesto: **GRUPO TG** en Archivo, con el lema **Lusso accessibile.**
- Títulos: Archivo. Texto: Work Sans.

El sitio no publica un archivo de logo en imagen. Si más adelante llega uno, se puede reemplazar el componente `LogoSlot`.

### Catálogo de productos

`src/data/products.ts` tiene la lista de octubre 2026, agrupada por familia. Cada material trae:

- costo de marmolería
- costo CMM
- PSP

En **Costos internos** se elige si el costo es marmolería o CMM, y el recargo sobre el PSP arranca en 15% y se puede subir o bajar. Con eso se calculan el costo y el margen bruto. Esa parte no se imprime en el presupuesto del cliente.

Los granitos nacionales tienen el material y el PSP en pesos, y el CMM en dólares. Para el margen hace falta cargar la cotización del dólar.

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
