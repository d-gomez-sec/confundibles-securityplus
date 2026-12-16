# Estudio Security+ · SY0-701

**▶ Pruébalo aquí:** https://d-gomez-sec.github.io/confundibles-securityplus/

Un entrenador de refuerzo para el examen SY0-701. Se centra en los pares de conceptos que CompTIA usa para hacer dudar, con repaso espaciado, examen simulado y ejercicios de cálculo de riesgo con números reales.

No sustituye al temario: para eso están Professor Messer y los objetivos oficiales. Está pensado para donde más puntos se pierden, que es confundir dos o tres términos parecidos y fallar las fórmulas que hay que saber hacer a mano. Funciona en el móvil, sin conexión, y crece con lo que cada uno va fallando, así que sirve también cuando no tienes a mano un simulador completo como ExamCompass.

---

## Cuatro modos de estudio

| Modo | Qué hace |
|---|---|
| 🔀 Ronda libre | Preguntas al azar de los dominios que elijas. No recuerda nada entre sesiones. |
| 🔁 Repaso inteligente | Primero lo que has fallado, después lo que toca repasar y luego lo que aún no has visto, con repaso espaciado. |
| ⏱ Examen simulado | 15, 30 o 50 preguntas de todos los dominios, un minuto por pregunta, y la corrección al final. |
| 🧮 Cálculo (5.2) | Ejercicios de SLE y ALE generados en el momento, con valores distintos cada vez. Hace falta calculadora. |

### Repaso espaciado

Cada confundible está en una de cinco «cajas» (un sistema Leitner simplificado). Si lo fallas, vuelve a la caja 0 y te lo vuelve a preguntar enseguida. Si aciertas, sube de caja y el siguiente repaso se aleja: 1, 3, 7 y 16 días. El modo Repaso inteligente monta la ronda en tres capas: primero lo fallado, después lo que ya toca de las demás cajas (lo más atrasado primero) y, si queda hueco, tarjetas nuevas. Si no hay bastante pendiente, completa con preguntas al azar. Arriba, un panel muestra el porcentaje de acierto histórico por dominio y cuántas preguntas tienes pendientes.

### Examen simulado

Mezcla los cinco dominios sin hacer caso del filtro, como el examen real. No corrige pregunta a pregunta: lo corrige todo al final, con la revisión de cada una. El porcentaje final es orientativo, porque CompTIA puntúa en su propia escala (de 100 a 900, se aprueba con 750) y no se puede reproducir aquí.

### Cálculo de riesgo (dominio 5.2)

No hay una lista fija de ejercicios: cada uno se inventa en el momento con un activo, un incidente y valores de AV, EF y ARO elegidos al azar. Se resuelve en tres pasos con una calculadora de verdad:

1. **SLE** = AV × EF
2. **ALE** = SLE × ARO. Al comprobar el paso 1 se enseña el SLE correcto, para que un error en el primer paso no arrastre al segundo.
3. **Decisión de inversión.** Se compara lo que cuesta protegerse con el ALE, que es para lo que sirve el número: si proteger algo cuesta más que su ALE, no compensa.

El progreso (aciertos por paso) se guarda en el dispositivo.

### En inglés, con traducción a mano

El contenido está en inglés, como el examen y como el material más avanzado (BTL1, CySA+). Cada pregunta tiene un botón que la traduce al español, con sus opciones y la explicación, por si alguna se atraganta. Al pasar a la siguiente vuelve al inglés: la traducción es para un apuro puntual.

### Tus propios confundibles

Si fallas algo en ExamCompass o en otro simulador, puedes añadirlo aquí con su pista y su diferencia. Entra directamente en las rondas y se guarda en el dispositivo.

### Copia de seguridad

El progreso y tus confundibles se guardan en el navegador: se pierden si borras los datos de navegación y no pasan solos del móvil al ordenador. El panel **Copia de seguridad** los exporta a un archivo `.json` y los vuelve a importar en otro navegador. El archivo se queda en tu dispositivo y no se envía a ningún sitio. Al importar, cada campo se limpia antes de guardarse, porque un archivo que viene de fuera puede traer cualquier cosa.

---

## Contenido: 149 confundibles en los cinco dominios

| Dominio | Confundibles | Incluye |
|---|---|---|
| 1 · Conceptos generales | 42 | Categorías y tipos de control, zero trust (planos, PE/PA/PEP), tecnología de engaño (honeypot/honeynet/honeyfile/honeytoken), PKI y custodia de claves, cifrado de disco (SED/FDE/EFS), TPM/HSM, criptografía simétrica y asimétrica, hashing y salt |
| 2 · Amenazas y vulnerabilidades | 35 | SQLi/XSS/CSRF/inyección de comandos/LDAP, directory traversal, ataques a contraseñas (spraying, stuffing, fuerza bruta, diccionario, birthday), replay, ingeniería social, actores de amenaza, tipos de malware |
| 3 · Arquitectura de seguridad | 19 | Screened subnet/VLAN, air gap, SASE, IoT/OT/ICS, contenedores y máquinas virtuales, jump server, proxies, WAF/NGFW/UTM, fail-open/closed, estados del dato, sitios de recuperación (hot/warm/cold), copias (incremental/diferencial, snapshot/replicación/journaling), SAI y generador |
| 4 · Operaciones de seguridad | 35 | Modelos de control de acceso (MAC/DAC/RBAC/reglas/ABAC), políticas de contraseñas, federación/SSO, OAuth/SAML, PAM, IDS/IPS, SIEM/SOAR, fases de respuesta a incidentes, forense, CVE/CVSS, escaneo y pentest, correo (SPF/DKIM/DMARC, SMTPS/STARTTLS), Wi-Fi Personal/Enterprise, BYOD/COPE/CYOD, NAC/802.1X |
| 5 · Gestión, riesgo y cumplimiento | 18 | RTO/RPO, MTBF/MTTR, BIA/BCP, tipos de acuerdo (SLA/MOU/MSA/NDA/BPA/SOW), análisis cualitativo y cuantitativo, apetito y tolerancia al riesgo, roles sobre los datos, tipos de pentest |

El reparto no sigue los pesos del examen: el catálogo crece con lo que se falla en los simulacros.

Las preguntas de 3 a 6 opciones (tipos de acuerdo, modelos de control de acceso, técnicas de privacidad, tecnología de engaño) muestran siempre todas las alternativas juntas, para obligar a distinguir entre varios términos a la vez.

---

## Uso

Abre `index.html` en cualquier navegador. Es un solo archivo, no hay que instalar nada y funciona sin conexión. Todo el progreso se guarda en el dispositivo.

### Comprobar antes de publicar

```
node validar.js
```

Comprueba, sin dependencias, que cada tarjeta está completa, que la parte en inglés está en inglés y la traducción en español, que no hay tarjetas repetidas, que la tabla de migración del historial apunta a tarjetas que existen y que SLE y ALE cuadran en 5000 ejercicios de cálculo generados al azar. Necesitas tener Node.js instalado.

---

## Advertencia sobre el contenido

Es material de refuerzo y no cubre todos los objetivos oficiales. Si algo de aquí contradice a Professor Messer o a los objetivos oficiales de CompTIA, haz caso a Messer.

---

## Lo que me llevo

- El motor de preguntas ya admitía más de dos opciones. Al plantear el ejercicio de los seis tipos de acuerdo resultó que la estructura (una lista de opciones y el índice de la correcta) nunca estuvo limitada a pares; solo se usaba así. Las preguntas de 3, 4 y 6 opciones entraron sin tocar el motor.
- El repaso espaciado necesita que cada tarjeta tenga una identidad estable. Si el identificador depende de la posición en la lista, al reordenar o ampliar el catálogo el sistema ya no sabe qué fallaste ayer. Sacarlo de un hash del contenido lo resuelve sin mantener identificadores a mano. El precio es que corregir el texto de una tarjeta le cambia el identificador, y para no perder su historial hay una pequeña tabla de migración.
- Un ejercicio de cálculo con una lista fija se acaba memorizando. Generar los valores en el momento obliga a aplicar la fórmula.
- Separar el paso 1 del paso 2 hace la corrección más justa. Si el paso 2 parte siempre del SLE correcto, un error en el primer cálculo no cuenta dos veces.
- Probar con datos generados encuentra fallos que un caso fijo no encuentra. Al generar miles de ejercicios y comprobarlos con un script apareció una frase mal construida, «El valor de el CRM», que solo salía cuando el activo elegido al azar empezaba por «el».

---

## Licencia

MIT, ver [LICENSE](LICENSE).
