# PowerFit — Landing Page para Gimnasio

Landing page moderna y responsive desarrollada con **HTML, CSS y JavaScript vanilla**, orientada a la captación de nuevos clientes para un gimnasio.

El proyecto está pensado como una **demo de una landing page comercial**, donde el objetivo principal no es solamente mostrar información del gimnasio, sino **convertir visitantes en potenciales clientes** mediante llamadas a la acción hacia WhatsApp, Instagram, correo electrónico y formulario de contacto.

> ⚠️ **Proyecto demo:** toda la información, precios, promociones, horarios, imágenes y datos de contacto utilizados son ficticios.

---

## Objetivo del proyecto

PowerFit está diseñado como una landing page para un gimnasio que necesita:

- Presentar rápidamente su propuesta de valor.
- Mostrar sus instalaciones y actividades.
- Explicar qué tipos de entrenamiento ofrece.
- Mostrar planes y precios.
- Destacar promociones.
- Informar horarios.
- Mostrar la ubicación.
- Facilitar el contacto.
- Llevar al usuario hacia WhatsApp, Instagram o correo.
- Adaptarse correctamente a computadoras, tablets y móviles.

La página sigue una estrategia **orientada a conversión**.

El usuario debería poder entrar a la web y responder rápidamente:

> **¿Qué ofrece este gimnasio, cuánto cuesta, dónde está y cómo puedo contactarlos?**

---

# Enfoque de diseño

La landing fue planteada con una estética deportiva, moderna y minimalista.

La identidad visual utiliza principalmente:

```text
┌─────────────────────────────────────────┐
│                                         │
│  NEGRO       → fuerza / elegancia       │
│                                         │
│  BLANCO      → claridad / contraste     │
│                                         │
│  LIMA        → energía / acción         │
│                                         │
└─────────────────────────────────────────┘
```

La combinación permite que los elementos importantes, especialmente los botones y promociones, tengan una jerarquía visual clara.

### Principios utilizados

- Alto contraste.
- Tipografía grande y pesada.
- Imágenes protagonistas.
- Espacios amplios.
- CTAs fácilmente identificables.
- Diseño responsive.
- Animaciones discretas.
- Navegación sencilla.
- Información distribuida progresivamente.

---

# Jerarquía de la web

La página está organizada como un recorrido pensado para acompañar al visitante desde el primer contacto hasta la conversión.

```text
                         POWERFIT
                            │
                            ▼
              ┌──────────────────────────┐
              │                          │
              │       ENTRENÁ.           │
              │   SUPERÁ TUS LÍMITES.    │
              │                          │
              │   [ VER PLANES ]         │
              │   [ CONTACTANOS ]        │
              │                          │
              └──────────────────────────┘
                            │
                            ▼
                   ELEGÍ CÓMO ENTRENAR
                            │
                 ┌──────────┴──────────┐
                 ▼                     ▼
            MUSCULACIÓN            FUNCIONAL
                 │                     │
                 └──────────┬──────────┘
                            ▼
                     CONOCÉ POWERFIT
                            │
                            ▼
                       ESTADÍSTICAS
                            │
                            ▼
                        SERVICIOS
                            │
                            ▼
                        BENEFICIOS
                            │
                            ▼
                         HORARIOS
                            │
                            ▼
                          PLANES
                            │
                            ▼
                        PROMOCIÓN
                            │
                            ▼
                        INSTAGRAM
                            │
                            ▼
                        UBICACIÓN
                            │
                            ▼
                         CONTACTO
                            │
                            ▼
                          FOOTER
```

La estructura no es arbitraria.

Cada sección cumple una función concreta dentro del recorrido del usuario.

---

# 1. Hero

Es la primera sección que ve el visitante.

Su función es comunicar inmediatamente:

- Qué es PowerFit.
- Qué ofrece.
- Cuál es su propuesta.
- Qué debería hacer el usuario a continuación.

Ejemplo conceptual:

```text
┌──────────────────────────────────────────────┐
│                                              │
│              POWERFIT                        │
│                                              │
│          ENTRENÁ.                            │
│          SUPERÁ TUS LÍMITES.                 │
│                                              │
│     Entrenamiento para alcanzar              │
│     tu mejor versión.                        │
│                                              │
│     [ VER PLANES ]  [ CONTACTANOS ]          │
│                                              │
└──────────────────────────────────────────────┘
```

### ¿Por qué está primero?

Porque el visitante debe comprender el valor del sitio **sin necesidad de hacer scroll**.

Los CTA principales aparecen aquí porque algunos usuarios ya llegan con intención de compra.

---

# 2. Disciplinas

Presenta las principales modalidades de entrenamiento.

```text
┌─────────────────────┐    ┌─────────────────────┐
│                     │    │                     │
│    MUSCULACIÓN      │    │      FUNCIONAL      │
│                     │    │                     │
│  Entrenamiento      │    │  Entrenamiento      │
│  de fuerza.         │    │  dinámico.          │
│                     │    │                     │
└─────────────────────┘    └─────────────────────┘
```

### ¿Por qué está después del Hero?

Primero se comunica **qué es la marca** y luego se explica **qué puede hacer el cliente dentro del gimnasio**.

---

# 3. Conocé PowerFit

Esta sección sirve para construir confianza.

Permite explicar:

- Instalaciones.
- Filosofía.
- Experiencia.
- Diferenciales.
- Forma de trabajo.

La estructura visual combina:

```text
┌──────────────────┐       ┌──────────────────────┐
│                  │       │                      │
│     IMAGEN       │  +    │   CONOCÉ POWERFIT    │
│                  │       │                      │
│                  │       │   Descripción        │
│                  │       │   +                  │
│                  │       │   CTA                │
└──────────────────┘       └──────────────────────┘
```

La imagen aporta contexto visual mientras que el texto construye confianza.

---

# 4. Estadísticas

Esta sección utiliza números para reforzar la percepción de experiencia y comunidad.

Ejemplo:

```text
┌────────────┬────────────┬────────────┬────────────┐
│   1500+    │    15+     │    20+     │     7      │
│            │            │            │            │
│  MIEMBROS  │   AÑOS     │  CLASES    │   DÍAS     │
└────────────┴────────────┴────────────┴────────────┘
```

Los números utilizan JavaScript para realizar un contador animado cuando la sección entra en pantalla.

### ¿Por qué utilizar números?

Porque permiten comunicar rápidamente información que sería más difícil transmitir mediante párrafos.

---

# 5. Servicios

Esta sección explica qué recursos tiene el gimnasio.

Por ejemplo:

- Equipamiento.
- Entrenamiento personalizado.
- Vestuarios.
- Clases.
- Asesoramiento.
- Espacios de entrenamiento.

Se utilizan tarjetas independientes para que la información sea fácilmente escaneable.

```text
┌─────────────┐ ┌─────────────┐ ┌─────────────┐
│     🏋️      │ │     🔥      │ │     👤      │
│             │ │             │ │             │
│ EQUIPAMIENTO│ │ FUNCIONAL   │ │ PERSONAL    │
│             │ │             │ │ TRAINER     │
└─────────────┘ └─────────────┘ └─────────────┘
```

---

# ⭐ 6. Beneficios

Esta sección responde una pregunta importante:

> **¿Por qué debería elegir este gimnasio?**

Se presentan los principales diferenciales de PowerFit.

Por ejemplo:

```text
✓ Equipamiento moderno
✓ Entrenadores especializados
✓ Horarios amplios
✓ Ambiente profesional
✓ Clases grupales
✓ Planes flexibles
```

La intención es transformar características del gimnasio en **razones para elegirlo**.

---

# 7. Horarios

El usuario necesita saber si el gimnasio se adapta a su rutina.

Por eso se incluye:

- Horarios generales.
- Clases.
- Entrenamiento funcional.
- Actividades especiales.

La tabla permite consultar rápidamente la información.

En dispositivos pequeños se utiliza scroll horizontal para evitar romper el diseño.

---

# 8. Planes

Es una de las secciones más importantes para la conversión.

Se muestran diferentes alternativas:

```text
┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐
│   BÁSICO   │ │  ESTÁNDAR  │ │  PREMIUM   │ │  FUNCIONAL │
│            │ │            │ │ RECOMENDADO │ │            │
│  $1.200    │ │  $1.600    │ │  $2.000    │ │  $1.500    │
│            │ │            │ │            │ │            │
│ ✓ ...      │ │ ✓ ...      │ │ ✓ ...      │ │ ✓ ...      │
│ ✓ ...      │ │ ✓ ...      │ │ ✓ ...      │ │ ✓ ...      │
│            │ │            │ │            │ │            │
│ [ELEGIR]   │ │ [ELEGIR]   │ │ [ELEGIR]   │ │ [ELEGIR]   │
└────────────┘ └────────────┘ └────────────┘ └────────────┘
```

El plan recomendado recibe un tratamiento visual diferente.

### ¿Por qué?

Para utilizar **jerarquía visual** y ayudar al usuario a identificar rápidamente cuál es la opción que el negocio quiere destacar.

---

# 9. Promoción

Se utiliza como segundo gran CTA.

Ejemplo:

```text
┌─────────────────────────────────────┐
│                                     │
│          OFERTA ESPECIAL            │
│                                     │
│             20% OFF                 │
│                                     │
│       Primer mes para nuevos        │
│              socios                 │
│                                     │
│          [ APROVECHAR ]             │
│                                     │
└─────────────────────────────────────┘
```

La promoción tiene como objetivo generar **urgencia y acción**.

---

# 10. Instagram

Instagram funciona como una vía de contacto y también como elemento de confianza.

Permite que el visitante pueda:

- Ver contenido del gimnasio.
- Conocer el ambiente.
- Ver entrenamientos.
- Conocer novedades.
- Seguir la cuenta.

El CTA dirige al perfil de Instagram.

---

# 11. Ubicación

Esta sección responde:

> **¿Dónde está el gimnasio?**

Incluye:

- Dirección.
- Horarios.
- Información de contacto.
- Mapa.
- CTA para obtener indicaciones.

La información y el mapa se presentan juntos.

```text
┌──────────────────────┐    ┌────────────────────────┐
│                      │    │                        │
│      DIRECCIÓN       │    │                        │
│                      │    │         MAPA           │
│      HORARIOS        │    │                        │
│                      │    │                        │
│   [ CÓMO LLEGAR ]    │    │                        │
│                      │    │                        │
└──────────────────────┘    └────────────────────────┘
```

---

# 12. Contacto

Es el punto principal de conversión.

El usuario puede contactar mediante:

- WhatsApp.
- Instagram.
- Email.
- Formulario.

El formulario incluye validación básica mediante JavaScript.

Actualmente el envío es simulado porque esta demo no posee backend.

---

# 13. Footer

El footer contiene:

- Identidad de la marca.
- Navegación.
- Redes sociales.
- Información adicional.
- Copyright.

También utiliza JavaScript para actualizar automáticamente el año.

---

# Estructura del proyecto

La estructura es deliberadamente sencilla.

```text
powerfit/
│
├── index.html
│
├── css/
│   ├── styles.css
│   └── responsive.css
│
├── js/
│   └── main.js
│
├── img/
│   ├── hero.jpg
│   ├── musculacion.jpg
│   ├── funcional.jpg
│   └── nosotros.jpg
│
└── README.md
```

---

# Responsabilidad de cada archivo

## `index.html`

Contiene la **estructura y el contenido** de la página.

Aquí se encuentran:

- Header.
- Hero.
- Disciplinas.
- Información del gimnasio.
- Estadísticas.
- Servicios.
- Beneficios.
- Horarios.
- Planes.
- Promoción.
- Instagram.
- Ubicación.
- Contacto.
- Footer.

El HTML no debería encargarse de comportamientos ni estilos complejos.

Su responsabilidad es definir la estructura semántica del documento.

---

# `css/styles.css`

Contiene el **diseño principal**.

Se encarga de:

- Colores.
- Tipografías.
- Espaciados.
- Layout.
- Grid.
- Flexbox.
- Botones.
- Tarjetas.
- Header.
- Hero.
- Formularios.
- Footer.
- Animaciones base.
- Estados `hover`.

La idea es que este archivo represente principalmente el diseño para pantallas grandes.

---

# `css/responsive.css`

Contiene exclusivamente las adaptaciones responsive.

Se utilizan diferentes breakpoints:

```text
Desktop
   │
   ├── > 1100px
   │
   ▼
Tablet grande
   │
   ├── ≤ 1100px
   │
   ▼
Tablet
   │
   ├── ≤ 900px
   │
   ▼
Mobile
   │
   ├── ≤ 700px
   │
   ▼
Mobile pequeño
   │
   └── ≤ 480px
```

### ¿Por qué separar los archivos?

Porque permite mantener una separación clara entre:

```text
styles.css
    ↓
¿Cómo se ve la web?

responsive.css
    ↓
¿Cómo se adapta a diferentes pantallas?
```

Esto facilita el mantenimiento y evita terminar con un único CSS enorme y difícil de modificar.

---

# `js/main.js`

Contiene toda la lógica de interacción del sitio.

Actualmente se encarga de:

```text
main.js
│
├── Header al hacer scroll
│
├── Menú móvil
│
├── Navegación activa
│
├── Smooth scroll
│
├── Botón volver arriba
│
├── Animaciones al hacer scroll
│
├── Contadores
│
├── Validación del formulario
│
├── Mensajes del formulario
│
├── Año automático del footer
│
└── Botón de WhatsApp
```

### ¿Por qué JavaScript vanilla?

Porque esta landing no necesita un framework.

No existe una aplicación compleja con:

- Estado global.
- Componentes.
- Routing.
- Autenticación.
- Consumo intensivo de APIs.
- Gestión compleja de datos.

Por lo tanto, utilizar React, Vue o Angular agregaría complejidad innecesaria.

Para una landing page de este tipo:

```text
HTML
   +
CSS
   +
JavaScript
   =
Landing rápida y sencilla
```

---

# `img/`

Contiene los recursos visuales.

```text
img/
│
├── hero.jpg
├── musculacion.jpg
├── funcional.jpg
└── nosotros.jpg
```

Las imágenes se mantienen fuera del HTML para separar:

```text
Contenido
    ↓
index.html

Presentación
    ↓
CSS

Recursos visuales
    ↓
img/
```

Esto también facilita posteriormente reemplazar las imágenes ficticias por fotografías reales del gimnasio.

---

# Sistema visual

El proyecto utiliza variables CSS para centralizar los valores principales.

Ejemplo conceptual:

```css
:root {

    --color-black: #0b0b0b;

    --color-white: #ffffff;

    --color-primary: #d7ff00;

    --color-gray: #8d8d8d;

}
```

Esto permite cambiar rápidamente la identidad visual.

Por ejemplo, si el gimnasio quisiera utilizar rojo:

```text
Lima
  ↓
Rojo
```

se podría modificar principalmente:

```css
--color-primary
```

sin tener que buscar manualmente todos los colores dentro del CSS.

---

# 📱 Responsive Design

La página está pensada para funcionar en:

```text
┌─────────────────────────────┐
│                             │
│          DESKTOP            │
│                             │
│       1200px +              │
│                             │
└─────────────────────────────┘

┌───────────────────────┐
│                       │
│        TABLET         │
│                       │
│       ~768px          │
│                       │
└───────────────────────┘

┌─────────────────┐
│                 │
│     MOBILE      │
│                 │
│     ~375px      │
│                 │
└─────────────────┘
```

En móvil se realizan modificaciones como:

- Menú hamburguesa.
- Grids convertidos en columnas.
- Botones a ancho completo.
- Formularios verticales.
- Ajuste de tamaños de texto.
- Reducción de espacios.
- Planes apilados.
- Adaptación de estadísticas.
- Tablas con scroll horizontal.
- Mapa reducido.
- Footer vertical.

---

# Flujo de conversión

La landing no solamente informa.

Está diseñada para llevar al visitante hacia diferentes puntos de conversión.

```text
                    VISITANTE
                        │
                        ▼
                      HERO
                        │
              ┌─────────┴─────────┐
              │                   │
              ▼                   ▼
          VER PLANES         CONOCER MÁS
              │                   │
              │                   ▼
              │              SERVICIOS
              │                   │
              └─────────┬─────────┘
                        ▼
                      PLANES
                        │
                        ▼
                    PROMOCIÓN
                        │
                        ▼
                    CONTACTO
                        │
             ┌──────────┼──────────┐
             ▼          ▼          ▼
         WhatsApp    Instagram    Email
```

El usuario no está obligado a recorrer toda la página.

Puede convertir desde diferentes puntos.

---

# Estrategia de CTA

Los llamados a la acción se distribuyen estratégicamente.

### Hero

```text
[ VER PLANES ]
[ CONTACTANOS ]
```

### Planes

```text
[ ELEGIR PLAN ]
```

### Promoción

```text
[ APROVECHAR ]
```

### Instagram

```text
[ SEGUIRNOS ]
```

### Ubicación

```text
[ CÓMO LLEGAR ]
```

### Contacto

```text
[ ENVIAR CONSULTA ]
```

Además, WhatsApp permanece disponible mediante un botón flotante.

---

# WhatsApp

El botón flotante permite mantener una vía de contacto visible mientras el usuario navega.

Conceptualmente:

```text
┌───────────────────────────────────┐
│                                   │
│                                   │
│                                   │
│                                   │
│                                   │
│                            ┌────┐ │
│                            │ 💬 │ │
│                            └────┘ │
└───────────────────────────────────┘
```

Esto es especialmente importante en una landing cuyo objetivo principal es captar clientes.

---

# Tecnologías

El proyecto utiliza únicamente tecnologías web estándar:

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura semántica |
| CSS3 | Diseño y responsive |
| JavaScript ES6+ | Interacciones |
| Font Awesome | Iconografía |
| Google Fonts | Tipografía |

No se utiliza ningún framework frontend.

---

# Dependencias externas

La página puede utilizar recursos externos como:

- Google Fonts.
- Font Awesome.
- Google Maps.

Estas dependencias permiten mantener el proyecto ligero sin agregar un sistema de build.

---

# Instalación

No es necesario instalar Node.js ni ejecutar un servidor de desarrollo.

Simplemente clonar el repositorio:

```bash
git clone <URL_DEL_REPOSITORIO>
```

Entrar en la carpeta:

```bash
cd powerfit
```

Y abrir:

```text
index.html
```

También puede utilizarse **Live Server** desde Visual Studio Code para obtener recarga automática.

---

# Despliegue

Al tratarse de una página estática, puede desplegarse fácilmente en:

```text
GitHub Pages
       │
       ├── HTML
       ├── CSS
       ├── JavaScript
       └── Imágenes
```

No necesita un backend para funcionar como demo.

---

# Estado actual del proyecto

### Implementado

- [x] Landing page completa.
- [x] Diseño desktop.
- [x] Diseño responsive.
- [x] Header.
- [x] Menú mobile.
- [x] Hero.
- [x] Disciplinas.
- [x] Información del gimnasio.
- [x] Estadísticas.
- [x] Servicios.
- [x] Beneficios.
- [x] Horarios.
- [x] Planes.
- [x] Promoción.
- [x] Instagram.
- [x] Ubicación.
- [x] Formulario de contacto.
- [x] WhatsApp flotante.
- [x] Navegación smooth.
- [x] Botón volver arriba.
- [x] Animaciones discretas.
- [x] Contadores.
- [x] Validación básica del formulario.

### Pendiente para una versión real

- [ ] Conectar formulario con backend.
- [ ] Configurar email real.
- [ ] Configurar WhatsApp real.
- [ ] Reemplazar información ficticia.
- [ ] Reemplazar imágenes demo.
- [ ] Configurar Google Maps real.
- [ ] Agregar analítica.
- [ ] SEO.
- [ ] Open Graph.
- [ ] Favicon.
- [ ] Optimización de imágenes.
- [ ] Configuración de dominio.

---

# 🔮 Posibles mejoras futuras

La estructura permite evolucionar el proyecto sin necesidad de reescribirlo completamente.

Algunas mejoras posibles:

```text
POWERFIT
   │
   ├── Landing
   │
   ├── Backend
   │     └── Formulario
   │
   ├── CRM
   │     └── Leads
   │
   ├── Analytics
   │     └── Conversiones
   │
   └── Automatización
         ├── WhatsApp
         └── Email
```

También podría evolucionar hacia:

- Sistema de reservas.
- Gestión de clases.
- Registro de socios.
- Pagos online.

Pero esas funcionalidades **no forman parte del alcance de esta landing**.

---

# Principio arquitectónico

Aunque se trata de un proyecto pequeño, se decidió mantener una separación clara de responsabilidades:

```text
                    POWERFIT
                       │
          ┌────────────┼────────────┐
          │            │            │
          ▼            ▼            ▼
       HTML5          CSS3       JavaScript
          │            │            │
          │            │            │
       Estructura    Diseño      Comportamiento
          │            │            │
          ▼            ▼            ▼
       contenido    apariencia   interacción
```

Esto permite modificar una parte sin afectar innecesariamente a las demás.

Por ejemplo:

### Cambiar colores

```text
styles.css
```

### Cambiar contenido

```text
index.html
```

### Cambiar comportamiento del menú

```text
main.js
```

### Adaptar móvil

```text
responsive.css
```

### Cambiar fotografías

```text
img/
```

Esta separación hace que el proyecto sea fácil de mantener y reutilizar para otras landing pages.

---

# Reutilización

Uno de los objetivos secundarios del proyecto es utilizarlo como **base para futuras landing pages**.

La estructura puede reutilizarse para:

```text
powerfit/
      ↓
      gimnasio

restaurant/
      ↓
      restaurante

dentist/
      ↓
      clínica odontológica

lawyer/
      ↓
      estudio jurídico

real-estate/
      ↓
      inmobiliaria

agency/
      ↓
      agencia digital
```

La arquitectura base puede mantenerse y cambiar principalmente:

- Contenido.
- Colores.
- Imágenes.
- Secciones.
- CTAs.
- Información comercial.

Esto convierte al proyecto en una buena base para crear diferentes landing pages comerciales con HTML, CSS y JavaScript.

---

# Resumen

PowerFit es una landing page estática enfocada en **captación y conversión de clientes**.

Su estructura sigue un recorrido intencional:

```text
ATRAER
  ↓
PRESENTAR
  ↓
GENERAR CONFIANZA
  ↓
MOSTRAR SERVICIOS
  ↓
MOSTRAR PRECIOS
  ↓
CREAR URGENCIA
  ↓
FACILITAR CONTACTO
  ↓
CONVERTIR
```

La decisión de utilizar **HTML + CSS + JavaScript vanilla** permite mantener el proyecto:

- Ligero.
- Rápido.
- Fácil de entender.
- Fácil de desplegar.
- Fácil de modificar.
- Sin dependencias innecesarias.

La separación entre `styles.css`, `responsive.css`, `main.js` e `img/` permite además mantener una estructura limpia y reutilizable para futuros proyectos de landing pages.