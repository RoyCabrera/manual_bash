
import { Section } from './types';

export const BASH_CONTENT: Section[] = [
  {
    id: 'variables-io',
    title: '🟢 Variables y E/S',
    icon: 'fa-terminal',
    color: 'text-green-500',
    topics: [
      {
        id: 'vars',
        title: 'Variables y Sustitución',
        description: 'Bash maneja variables locales, globales y de entorno. La sustitución de comandos $(...) permite ejecutar un comando y guardar su salida en una variable te permite integrarlo dinámicamente.',
        level: 'beginner',
        proTip: 'Usa siempre comillas dobles "$VAR" al imprimir o evaluar variables. Esto previene que el script falle si la variable contiene espacios o está vacía.',
        examples: [
          {
            title: 'Sustitución de Comandos',
            description: 'La sintaxis $(...) ejecuta el comando "date" y reemplaza la expresión con su resultado textual, asignándolo a la variable FECHA para usarlo después.',
            code: `FECHA=$(date +%Y-%m-%d)\necho "Hoy es $FECHA"`,
            flags: [
              { flag: "+%Y-%m-%d", meaning: "Formato de fecha: Año-Mes-Día" }
            ],
            output: "Hoy es 2025-05-21"
          },
          {
            title: 'Variables Especiales',
            description: 'Variables automáticas: $0 es el nombre del script, $# cuenta los argumentos recibidos y $? guarda el código de salida del último comando (0 = éxito, otro = error).',
            code: `echo "Ejecutando: $0"\necho "Argumentos: $#"\nls /no/existe\necho "Error anterior: $?"`,
            flags: [],
            output: "Ejecutando: ./script.sh\\nArgumentos: 0\\nls: no se puede acceder a '/no/existe': No existe el fichero o el directorio\\nError anterior: 2"
          }
        ]
      },
      {
        id: 'io-redirection',
        title: 'Entrada / Salida y Redirección',
        description: 'En Unix todo es una corriente de texto. Puedes redirigir la Salida Estándar (1) y el Error Estándar (2) a archivos o dispositivos.',
        level: 'beginner',
        proTip: '¡Cuidado con el operador > "simple"! Este sobrescribe el archivo completo. Si quieres seguridad usa "set -o noclobber" para evitar borrar datos por accidente.',
        examples: [
          {
            title: 'Redirección de Errores',
            description: 'Usa "2>" para separar los mensajes de error del flujo normal. Enviar a /dev/null es útil para silenciar comandos ruidosos.',
            code: `find /etc -name "hosts" 2> /dev/null`,
            flags: [
              { flag: "2>", meaning: "Redirige el flujo de Error Estándar (stderr)" },
              { flag: "/dev/null", meaning: "Dispositivo virtual que descarta todo lo que recibe" }
            ],
            output: "/etc/hosts\\n(Los errores de permiso denegado no se muestran)"
          },
          {
            title: 'Append y Stdin',
            description: 'Usa ">>" para agregar texto al final de un archivo sin sobreescribirlo. "read" pausa el script esperando entrada del teclado.',
            code: `echo "Log entry" >> logs.txt\nread -p "Nombre: " USER_NAME\necho "Hola $USER_NAME"`,
            flags: [
              { flag: ">>", meaning: "Añade al final del archivo sin borrar el contenido previo" },
              { flag: "-p", meaning: "Prompt: muestra un mensaje antes de esperar la entrada" }
            ],
            output: "Nombre: Roy\\nHola Roy"
          }
        ]
      }
    ]
  },
  {
    id: 'control-flow',
    title: '🟢 Lógica y Bucles',
    icon: 'fa-code-branch',
    color: 'text-green-500',
    topics: [
      {
        id: 'if-elif',
        title: 'Condicionales (if, elif, else)',
        description: 'Permite bifurcar la ejecución. El bloque "elif" permite evaluar múltiples condiciones en cadena. Se prefiere [[ ]] sobre [ ] por ser más moderno y seguro.',
        level: 'beginner',
        proTip: 'Acostúmbrate a usar siempre [[ ... ]] en lugar de [ ... ]. La versión doble corchete es más moderna, evita muchos errores de sintaxis y permite usar operadores lógicos && y || de forma natural.',
        examples: [
          {
            title: 'Estructura Completa elif',
            description: 'Evalúa condiciones en orden descendente. Si la primera se cumple, se ignora el resto. "else" captura cualquier caso no cubierto.',
            code: `SCORE=85\nif [[ $SCORE -ge 90 ]]; then\n  echo "Excelente"\nelif [[ $SCORE -ge 70 ]]; then\n  echo "Bueno"\nelse\n  echo "Insuficiente"\nfi`,
            flags: [
              { flag: "-ge", meaning: "Greater or Equal (Mayor o igual que)" }
            ],
            output: "Bueno"
          },
          {
            title: 'Operadores de Archivos',
            description: 'Antes de operar sobre un archivo, es vital verificar si existe y si es del tipo correcto (archivo, directorio, enlace) para evitar errores fatales.',
            code: `DIR="/var/www"\nif [[ -d "$DIR" ]]; then\n  echo "El servidor web tiene su carpeta"\nfi`,
            flags: [
              { flag: "-d", meaning: "Directory: Verdadero si el archivo existe y es un directorio" }
            ],
            output: "El servidor web tiene su carpeta"
          }
        ]
      },
      {
        id: 'comparison-ops',
        title: 'Operadores de Comparación',
        description: 'Bash distingue entre comparar números (-eq, -lt) y comparar cadenas (=, !=). Usar el operador incorrecto puede dar resultados inesperados.',
        level: 'beginner',
        proTip: 'Recuerda: -eq, -lt, -gt son SOLO para números. Para texto usa ==, !=, <, >. Mezclarlos es la causa #1 de bugs lógicos en scripts de Bash.',
        examples: [
          {
            title: 'Comparación Numérica',
            description: 'Usamos banderas específicas (-ge, -eq) porque los operadores matemáticos estándar como > o < se interpretan como redirecciones fuera de [[ ]].',
            code: `EDAD=18\nif [[ $EDAD -ge 18 ]]; then\n  echo "Mayor de edad"\nfi\n\n# Otros ejemplos:\n# -eq (igual), -ne (distinto)\n# -lt (menor), -le (menor o igual)\n# -gt (mayor), -ge (mayor o igual)`,
            flags: [
              { flag: "-eq", meaning: "Equal: Igual a (=)" },
              { flag: "-ne", meaning: "Not Equal: Distinto de (!=)" },
              { flag: "-lt", meaning: "Less Than: Menor que (<)" },
              { flag: "-le", meaning: "Less or Equal: Menor o igual que (<=)" },
              { flag: "-gt", meaning: "Greater Than: Mayor que (>)" },
              { flag: "-ge", meaning: "Greater or Equal: Mayor o igual que (>=)" }
            ],
            output: "Mayor de edad"
          },
          {
            title: 'Operadores Lógicos Booleanos',
            description: 'Permiten lógica compleja. "&&" (AND) ejecuta el segundo comando solo si el primero tuvo éxito (o es verdadero). "||" (OR) ejecuta si el primero falla.',
            code: `if [[ $USER == "root" && -f "/etc/shadow" ]]; then\n  echo "Usuario root y archivo existe"\nfi\n\nif [[ $AGE -lt 18 || $AGE -ge 65 ]]; then\n  echo "Descuento aplicado"\nfi\n\nif [[ ! -d "/tmp/backup" ]]; then\n  mkdir /tmp/backup\nfi`,
            flags: [
              { flag: "&&", meaning: "AND: Ambas condiciones deben ser verdaderas" },
              { flag: "||", meaning: "OR: Al menos una condición debe ser verdadera" },
              { flag: "!", meaning: "NOT: Invierte el resultado (Verdadero <-> Falso)" }
            ],
            output: "(Depende del sistema... por ejemplo:)\\nUsuario root y archivo existe"
          }
        ]
      },
      {
        id: 'loops-all',
        title: 'Bucles (for, while, until)',
        description: 'Automatiza tareas repetitivas. "for" es ideal cuando conoces la lista de elementos; "while" es mejor para procesar flujos de datos continuos.',
        level: 'beginner',
        proTip: 'Para iterar rangos de números, usa la sintaxis de llaves {1..10}. Es más rápida y portable que llamar al comando externo "seq".',
        examples: [
          {
            title: 'For con Globbing',
            description: 'El uso de comodines (globbing) como "*.log" permite iterar sobre archivos reales en el disco de manera segura y eficiente.',
            code: `for file in *.log; do\n  mv "$file" "$file.old"\ndone`,
            flags: [
              { flag: "*.log", meaning: "Globbing: Patrón que coincide con cualquier archivo que termine en .log" }
            ],
            output: "(No produce salida, pero renombra archivos: error.log -> error.log.old)"
          },
          {
            title: 'While leyendo archivo',
            description: 'Lee un archivo línea por línea usando "read". Es la forma más eficiente de memoria para procesar archivos de texto grandes en Bash.',
            code: `while read -r linea; do\n  echo "Dato: $linea"\ndone < usuarios.txt`,
            flags: [
              { flag: "-r", meaning: "Raw: No permite que las barras invertidas (\\) escapen caracteres" }
            ],
            output: "Dato: root\\nDato: ubuntu\\nDato: roy"
          }
        ]
      }
    ]
  },
  {
    id: 'functions-logic',
    title: '🟢 Funciones',
    icon: 'fa-cube',
    color: 'text-green-500',
    topics: [
      {
        id: 'funcs',
        title: 'Declaración y Retorno',
        description: 'Las funciones encapsulan lógica para reutilizarla. Las variables globales son peligrosas, por eso usamos "local" para aislar datos. El "return" es solo para estados, no datos.',
        level: 'beginner',
        proTip: 'Define SIEMPRE tus variables internas como "local" (ej: local resultado=0). Si no lo haces, serán globales y podrían sobrescribir variables importantes de tu script principal.',
        examples: [
          {
            title: 'Función con Parámetros',
            description: 'Las funciones reciben argumentos en $1, $2, etc., similar a los scripts. "local" asegura que la variable "res" no sobrescriba nada fuera de la función.',
            code: `sumar() {\n  local res=$(( $1 + $2 ))\n  echo $res\n}\n\nRESULTADO=$(sumar 5 10)`,
            flags: [
              { flag: "local", meaning: "Define la variable solo dentro del ámbito de la función" }
            ],
            output: "(La variable RESULTADO ahora contiene: 15)"
          },
          {
            title: 'Source / . (Punto)',
            description: 'A diferencia de ejecutar un script (que crea un subproceso nuevo), "source" carga el código en tu terminal actual, permitiendo usar sus funciones y variables.',
            code: `source utils.sh\nlimpiar_temporales`,
            flags: [
              { flag: "source", meaning: "Ejecuta el script en el entorno actual (mantiene variables)" }
            ],
            output: "Archivos temporales eliminados correctamente."
          }
        ]
      }
    ]
  },
  {
    id: 'text-processing',
    title: '🟡 Manejo de Texto',
    icon: 'fa-file-alt',
    color: 'text-yellow-500',
    topics: [
      {
        id: 'basic-text-tools',
        title: 'Cat, Sort y WC',
        description: 'Los bloques de construcción básicos. Se suelen unir con tuberías (|) para crear pipelines de procesamiento de datos poderosos.',
        level: 'intermediate',
        proTip: 'Usa "sort -u" en lugar de "sort | uniq". Obtienes el mismo resultado (lista ordenada sin duplicados) pero ahorras crear un pipe extra, lo que es mas eficiente.',
        examples: [
          {
            title: 'Concatenar y Contar',
            description: 'Canaliza el contenido de un archivo (cat) hacia una herramienta de conteo (wc). "-l" cuenta saltos de línea, útil para saber la cantidad de registros.',
            code: `cat /etc/passwd | wc -l`,
            flags: [
              { flag: "wc", meaning: "Word Count: cuenta palabras, líneas o bytes" },
              { flag: "-l", meaning: "Lines: Cuenta únicamente el número de líneas" }
            ],
            output: "48"
          },
          {
            title: 'Ordenar y Unificar',
            description: '"sort" organiza las líneas alfabéticamente (necesario para "uniq"). "uniq" solo detecta duplicados si están uno al lado del otro.',
            code: `sort lista.txt | uniq`,
            flags: [
              { flag: "sort", meaning: "Ordena las líneas de un archivo de texto" },
              { flag: "uniq", meaning: "Omite las líneas repetidas adyacentes" }
            ],
            output: "Amarillo\\nAzul\\nRojo"
          }
        ]
      },
      {
        id: 'grep-sed-awk',
        title: 'Grep, Sed y Awk',
        description: 'Herramientas avanzadas: Grep para buscar filas, Awk para procesar columnas y Sed para editar flujos de texto.',
        level: 'intermediate',
        proTip: 'Cuando uses Sed o Awk, empieza probando sin modificar el archivo original. Solo cuando estés 100% seguro de tu regex añade el flag "-i" (in-place) en Sed.',
        examples: [
          {
            title: 'Grep Recursivo',
            description: 'Potente buscador. Con "-r" explora todo el árbol de directorios. Es ideal para encontrar dónde se define una variable o config en un proyecto.',
            code: `grep -ri "password" /etc/`,
            flags: [
              { flag: "-r", meaning: "Recursive: Busca en subdirectorios" },
              { flag: "-i", meaning: "Ignore-case: No distingue entre mayúsculas y minúsculas" }
            ],
            output: "/etc/shadow:root:!::0:99999:7:::\\n/etc/ssh/sshd_config:PasswordAuthentication no"
          },
          {
            title: 'Awk: Filtro de Columnas',
            description: 'Awk ve el texto como una tabla. Aquí usamos ":" como separador y filtramos filas donde la columna 7 sea "/bin/bash", imprimiendo solo el nombre (columna 1).',
            code: `awk -F: '$7 == "/bin/bash" { print $1 }' /etc/passwd`,
            flags: [
              { flag: "-F:", meaning: "Field Separator: Define el carácter ':' como separador de columnas" }
            ],
            output: "root\\nroy"
          },
          {
            title: 'Sed: Reemplazo global',
            description: '"Stream Editor". Realiza sustituciones de texto rápidas usando expresiones regulares sin necesidad de abrir un editor interactivo.',
            code: `sed -i 's/localhost/127.0.0.1/g' config.txt`,
            flags: [
              { flag: "-i", meaning: "In-place: Guarda los cambios directamente en el archivo" },
              { flag: "g", meaning: "Global: Reemplaza todas las apariciones en cada línea" }
            ],
            output: "(Sin salida en pantalla, archivo config.txt modificado)"
          }
        ]
      }
    ]
  },
  {
    id: 'processes',
    title: '🟡 Procesos y Señales',
    icon: 'fa-tasks',
    color: 'text-yellow-500',
    topics: [
      {
        id: 'proc-mgmt',
        title: 'Gestión de Procesos',
        description: 'Cada programa es un proceso con un ID (PID). Bash te permite pausarlos, enviarlos al fondo o traerlos al frente para multitarea en terminal.',
        level: 'intermediate',
        proTip: 'Si tienes acceso a instalar paquetes, usa "htop" en lugar de "top". Es mucho más amigable, visual y permite matar procesos con F9 sin memorizar PIDs.',
        examples: [
          {
            title: 'Segundo Plano (Background)',
            description: 'Añadir "&" libera tu terminal inmediatamente mientras el comando sigue corriendo. "jobs" te muestra qué está corriendo y "fg" lo recupera.',
            code: `./backup.sh &\njobs\nfg %1`,
            flags: [
              { flag: "&", meaning: "Envía el comando al fondo (background)" },
              { flag: "jobs", meaning: "Lista las tareas que se ejecutan en segundo plano" },
              { flag: "fg", meaning: "Foreground: Trae una tarea del fondo al frente" }
            ],
            output: "[1] 12345\\n[1]+  Running                 ./backup.sh &"
          },
          {
            title: 'Matar Procesos',
            description: 'Si un programa se cuelga, puedes buscar su PID con "ps" y enviarle una señal. "kill" normal pide terminar; "kill -9" fuerza el cierre inmediato sin guardar datos.',
            code: `ps aux | grep nginx\nkill -9 1234`,
            flags: [
              { flag: "ps aux", meaning: "Lista todos los procesos del sistema con detalles" },
              { flag: "-9", meaning: "Señal SIGKILL: Fuerza el cierre inmediato del proceso" }
            ],
            output: "root      1234  0.0  0.1  1024  512 ?        Ss   10:00   0:00 nginx: master process\\n(Proceso 1234 terminado)"
          }
        ]
      }
    ]
  },
  {
    id: 'advanced-bash',
    title: '🔴 Avanzado y Seguridad',
    icon: 'fa-user-shield',
    color: 'text-red-500',
    topics: [
      {
        id: 'error-mgmt',
        title: 'Manejo de Errores Profesional',
        description: 'Bash por defecto ignora errores y sigue ejecutando. Estas configuraciones cambian ese comportamiento para crear scripts robustos tipo "código de producción".',
        level: 'advanced',
        proTip: 'Conmemoriza el "Shebang de seguridad": #!/bin/bash seguido de set -euo pipefail. Esto ahorra horas de debugging de errores silenciosos.',
        examples: [
          {
            title: 'Modo de Seguridad (Fail Fast)',
            description: 'Este "conjuro" es esencial. Detiene la ejecución si hay cualquier error (-e), si usas variables vacías (-u) o si algo falla en medio de un pipe (-o pipefail).',
            code: `set -euo pipefail`,
            flags: [
              { flag: "-e", meaning: "Exit: Sale inmediatamente si un comando falla" },
              { flag: "-u", meaning: "Unset: Falla si se intenta usar una variable no definida" },
              { flag: "pipefail", meaning: "Captura errores que ocurren dentro de un pipe (|)" }
            ],
            output: "(No produce salida, pero cambia el comportamiento del shell)"
          },
          {
            title: 'Trap de Señales',
            description: 'Es como un bloque "finally" o "catch". Define código que se ejecutará garantizadamente cuando el script termine o sea interrumpido por el usuario.',
            code: `trap 'rm -f /tmp/lock; exit' INT TERM EXIT`,
            flags: [
              { flag: "INT", meaning: "Señal de interrupción (Ctrl+C)" },
              { flag: "TERM", meaning: "Señal de terminación suave" }
            ],
            output: "(Al presionar Ctrl+C):\\nLimpiando archivos temporales..."
          }
        ]
      },
      {
        id: 'advanced-exec',
        title: 'Subshells y Xargs',
        description: 'Técnicas para manejar grandes volúmenes de datos o aislar entornos de ejecución.',
        level: 'advanced',
        proTip: 'Cuando uses xargs, añade siempre la bandera "-r" (o --no-run-if-empty). Esto evita que el comando se ejecute (y quizás dé error) si la lista de entrada está vacía.',
        examples: [
          {
            title: 'Xargs con find',
            description: 'Xargs convierte la lista de archivos de "find" en argumentos para "rm". Usar "-print0" y "-0" es la única forma 100% segura de manejar archivos con espacios en el nombre.',
            code: `find /tmp -mtime +30 -print0 | xargs -0 rm`,
            flags: [
              { flag: "-mtime +30", meaning: "Archivos modificados hace más de 30 días" },
              { flag: "-print0", meaning: "Usa el carácter nulo como separador (seguro para espacios)" },
              { flag: "-0", meaning: "Indica a xargs que lea la entrada separada por nulos" }
            ],
            output: "(Archivos eliminados silenciosamente)"
          },
          {
            title: 'Subshell (Agrupación)',
            description: 'Los paréntesis ( ) crean un proceso hijo. Cambiar de directorio dentro de ellos NO afecta a tu script principal, lo que evita desastres de rutas relativas.',
            code: `(cd /var/log && tar -czf logs.tar.gz *.log)`,
            flags: [
              { flag: "( )", meaning: "Ejecuta los comandos en una sub-shell independiente" }
            ],
            output: "(Se crea el archivo logs.tar.gz en /var/log)"
          }
        ]
      }
    ]
  }
];
