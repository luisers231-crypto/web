// Datos de la aplicación
const properties = {
    organizacion: {
        title: "Organización",
        description: "Los seres vivos presentan una estructura organizada en niveles jerárquicos.",
        icon: "bi-layers",
        activities: [
            {
                type: "drag-drop",
                title: "Ordena los niveles de organización",
                items: ["Átomo", "Molécula", "Célula", "Tejido", "Órgano", "Sistema", "Organismo"],
                zones: ["Nivel 1", "Nivel 2", "Nivel 3", "Nivel 4", "Nivel 5", "Nivel 6", "Nivel 7"]
            },
            {
                type: "multiple-choice",
                title: "¿Cuál es el nivel más básico de organización?",
                question: "¿Cuál es el nivel más básico de organización de la materia viva?",
                options: ["Célula", "Tejido", "Átomo", "Molécula"],
                correct: 2
            },
            {
                type: "complete",
                title: "Completa la frase",
                sentence: "Los ___ están formados por células similares que trabajan juntas.",
                answer: "tejidos"
            },
            {
                type: "matching",
                title: "Une los conceptos",
                pairs: [
                    {left: "Célula", right: "Unidad básica de la vida"},
                    {left: "Tejido", right: "Conjunto de células"},
                    {left: "Órgano", right: "Conjunto de tejidos"},
                    {left: "Sistema", right: "Conjunto de órganos"}
                ]
            },
            {
                type: "true-false",
                title: "Verdadero o Falso",
                statement: "Un organismo es el nivel más alto de organización biológica.",
                answer: false
            },
            {
                type: "word-search",
                title: "Encuentra las palabras",
                words: ["CELULA", "TEJIDO", "ORGANO", "SISTEMA"],
                grid: generateWordSearchGrid()
            },
            {
                type: "flip-cards",
                title: "Tarjetas de memoria",
                cards: [
                    {front: "Unidad básica", back: "Célula"},
                    {front: "Conjunto de células", back: "Tejido"},
                    {front: "Conjunto de tejidos", back: "Órgano"},
                    {front: "Conjunto de órganos", back: "Sistema"}
                ]
            },
            {
                type: "puzzle",
                title: "Arma el rompecabezas",
                pieces: ["Á", "T", "O", "M", "O"],
                correct: "ATOMO"
            },
            {
                type: "timeline",
                title: "Ordena cronológicamente",
                events: [
                    {order: 1, text: "Formación de moléculas"},
                    {order: 2, text: "Formación de células"},
                    {order: 3, text: "Formación de tejidos"},
                    {order: 4, text: "Formación de órganos"}
                ]
            },
            {
                type: "classification",
                title: "Clasifica los elementos",
                items: [
                    {name: "Corazón", category: "Órgano"},
                    {name: "Músculo", category: "Tejido"},
                    {name: "Sistema nervioso", category: "Sistema"},
                    {name: "Neurona", category: "Célula"}
                ]
            }
        ]
    },
    metabolismo: {
        title: "Metabolismo",
        description: "Conjunto de reacciones químicas que ocurren en los seres vivos.",
        icon: "bi-lightning-charge",
        activities: [
            {
                type: "drag-drop",
                title: "Clasifica los procesos metabólicos",
                items: ["Fotosíntesis", "Respiración", "Fermentación", "Glucólisis"],
                zones: ["Anabolismo", "Catabolismo", "Catabolismo", "Catabolismo"]
            },
            {
                type: "multiple-choice",
                title: "¿Qué es el metabolismo?",
                question: "¿Qué representa el metabolismo en los seres vivos?",
                options: [
                    "Solo la digestión de alimentos",
                    "El conjunto de todas las reacciones químicas",
                    "Solo la producción de energía",
                    "El crecimiento del organismo"
                ],
                correct: 1
            },
            {
                type: "complete",
                title: "Completa la frase",
                sentence: "El ___ es el proceso de descomposición de moléculas complejas.",
                answer: "catabolismo"
            },
            {
                type: "matching",
                title: "Une proceso con descripción",
                pairs: [
                    {left: "Anabolismo", right: "Construye moléculas complejas"},
                    {left: "Catabolismo", right: "Descompone moléculas"},
                    {left: "ATP", right: "Molécula energética"},
                    {left: "Enzimas", right: "Catalizadores biológicos"}
                ]
            },
            {
                type: "true-false",
                title: "Verdadero o Falso",
                statement: "La fotosíntesis es un proceso catabólico.",
                answer: false
            },
            {
                type: "word-search",
                title: "Encuentra términos metabólicos",
                words: ["ATP", "ENZIMA", "GLUCOSA", "ENERGIA"],
                grid: generateWordSearchGrid()
            },
            {
                type: "flip-cards",
                title: "Tarjetas de metabolismo",
                cards: [
                    {front: "Energía celular", back: "ATP"},
                    {front: "Construcción", back: "Anabolismo"},
                    {front: "Descomposición", back: "Catabolismo"},
                    {front: "Catalizador", back: "Enzima"}
                ]
            },
            {
                type: "puzzle",
                title: "Arma la palabra",
                pieces: ["M", "E", "T", "A", "B", "O", "L", "I", "S", "M", "O"],
                correct: "METABOLISMO"
            },
            {
                type: "classification",
                title: "Clasifica los procesos",
                items: [
                    {name: "Síntesis de proteínas", category: "Anabolismo"},
                    {name: "Respiración celular", category: "Catabolismo"},
                    {name: "Fotosíntesis", category: "Anabolismo"},
                    {name: "Glucólisis", category: "Catabolismo"}
                ]
            },
            {
                type: "sequence",
                title: "Ordena el proceso",
                steps: [
                    "Ingestión de nutrientes",
                    "Digestión",
                    "Absorción",
                    "Metabolismo celular",
                    "Eliminación de desechos"
                ]
            }
        ]
    },
    homeostasis: {
        title: "Homeostasis",
        description: "Mantenimiento del equilibrio interno del organismo.",
        icon: "bi-shield-check",
        activities: [
            {
                type: "drag-drop",
                title: "Asocia el mecanismo con su función",
                items: ["Temperatura", "pH", "Glucosa", "Presión arterial"],
                zones: ["Termorregulación", "Regulación del pH", "Regulación glucémica", "Regulación de presión"]
            },
            {
                type: "multiple-choice",
                title: "¿Qué es la homeostasis?",
                question: "¿Qué define la homeostasis en los seres vivos?",
                options: [
                    "El crecimiento del organismo",
                    "La capacidad de reproducirse",
                    "El mantenimiento del equilibrio interno",
                    "La respuesta a estímulos"
                ],
                correct: 2
            },
            {
                type: "complete",
                title: "Completa la frase",
                sentence: "La ___ es el proceso de mantener constante la temperatura corporal.",
                answer: "termorregulación"
            },
            {
                type: "matching",
                title: "Une variable con mecanismo",
                pairs: [
                    {left: "Temperatura", right: "Sudoración y escalofríos"},
                    {left: "Glucosa", right: "Insulina y glucagón"},
                    {left: "Agua", right: "Sed y riñones"},
                    {left: "pH", right: "Sistemas buffer"}
                ]
            },
            {
                type: "true-false",
                title: "Verdadero o Falso",
                statement: "La homeostasis solo ocurre en animales.",
                answer: false
            },
            {
                type: "word-search",
                title: "Encuentra términos de homeostasis",
                words: ["EQUILIBRIO", "TEMPERATURA", "PH", "REGULACION"],
                grid: generateWordSearchGrid()
            },
            {
                type: "flip-cards",
                title: "Tarjetas de homeostasis",
                cards: [
                    {front: "Control de temperatura", back: "Homeotermia"},
                    {front: "Control de agua", back: "Osmorregulación"},
                    {front: "Control de glucosa", back: "Glucorregulación"},
                    {front: "Control de pH", back: "Regulación ácido-base"}
                ]
            },
            {
                type: "puzzle",
                title: "Arma la palabra",
                pieces: ["H", "O", "M", "E", "O", "S", "T", "A", "S", "I", "S"],
                correct: "HOMEOSTASIS"
            },
            {
                type: "classification",
                title: "Clasifica los mecanismos",
                items: [
                    {name: "Sudoración", category: "Enfriamiento"},
                    {name: "Escalofríos", category: "Calentamiento"},
                    {name: "Sed", category: "Hidratación"},
                    {name: "Insulina", category: "Regulación glucosa"}
                ]
            },
            {
                type: "scenario",
                title: "Resuelve el escenario",
                scenario: "Si la temperatura corporal sube a 39°C, ¿qué mecanismos se activan?",
                options: ["Escalofríos", "Sudoración", "Aumento de metabolismo", "Ninguno"],
                correct: 1
            }
        ]
    },
    crecimiento: {
        title: "Crecimiento",
        description: "Aumento en tamaño y número de células del organismo.",
        icon: "bi-graph-up-arrow",
        activities: [
            {
                type: "drag-drop",
                title: "Ordena las etapas del crecimiento",
                items: ["División celular", "Crecimiento celular", "Diferenciación", "Maduración"],
                zones: ["Etapa 1", "Etapa 2", "Etapa 3", "Etapa 4"]
            },
            {
                type: "multiple-choice",
                title: "¿Cómo ocurre el crecimiento?",
                question: "¿Cuál es el principal mecanismo de crecimiento en los seres vivos?",
                options: [
                    "Aumento del tamaño celular",
                    "División celular",
                    "Acumulación de agua",
                    "Todas las anteriores"
                ],
                correct: 3
            },
            {
                type: "complete",
                title: "Completa la frase",
                sentence: "La ___ es el proceso mediante el cual una célula se divide en dos.",
                answer: "mitosis"
            },
            {
                type: "matching",
                title: "Une concepto con definición",
                pairs: [
                    {left: "Mitosis", right: "División celular somática"},
                    {left: "Meiosis", right: "División celular germinal"},
                    {left: "Diferenciación", right: "Especialización celular"},
                    {left: "Morfogénesis", right: "Forma del organismo"}
                ]
            },
            {
                type: "true-false",
                title: "Verdadero o Falso",
                statement: "El crecimiento solo ocurre durante la infancia.",
                answer: false
            },
            {
                type: "word-search",
                title: "Encuentra términos de crecimiento",
                words: ["MITOSIS", "CELULA", "TEJIDO", "DESARROLLO"],
                grid: generateWordSearchGrid()
            },
            {
                type: "flip-cards",
                title: "Tarjetas de crecimiento",
                cards: [
                    {front: "División celular", back: "Mitosis"},
                    {front: "Crecimiento en número", back: "Multiplicación celular"},
                    {front: "Crecimiento en tamaño", back: "Hipertrofia"},
                    {front: "Especialización", back: "Diferenciación"}
                ]
            },
            {
                type: "puzzle",
                title: "Arma la palabra",
                pieces: ["C", "R", "E", "C", "I", "M", "I", "E", "N", "T", "O"],
                correct: "CRECIMIENTO"
            },
            {
                type: "classification",
                title: "Clasifica los tipos de crecimiento",
                items: [
                    {name: "Aumento de células", category: "Hiperplasia"},
                    {name: "Aumento de tamaño", category: "Hipertrofia"},
                    {name: "Crecimiento limitado", category: "Determinado"},
                    {name: "Crecimiento continuo", category: "Indeterminado"}
                ]
            },
            {
                type: "graph",
                title: "Interpreta la gráfica",
                description: "Observa la curva de crecimiento y responde",
                question: "¿En qué etapa ocurre el crecimiento más rápido?",
                options: ["Infancia", "Adolescencia", "Adultez", "Vejez"],
                correct: 1
            }
        ]
    },
    desarrollo: {
        title: "Desarrollo",
        description: "Cambios secuenciales que ocurren durante el ciclo de vida.",
        icon: "bi-arrow-repeat",
        activities: [
            {
                type: "drag-drop",
                title: "Ordena las etapas del desarrollo humano",
                items: ["Embrión", "Feto", "Neonato", "Niño", "Adolescente", "Adulto"],
                zones: ["Etapa 1", "Etapa 2", "Etapa 3", "Etapa 4", "Etapa 5", "Etapa 6"]
            },
            {
                type: "multiple-choice",
                title: "¿Qué es el desarrollo?",
                question: "¿Qué caracteriza el desarrollo en los seres vivos?",
                options: [
                    "Solo el aumento de tamaño",
                    "Cambios estructurales y funcionales",
                    "Solo la reproducción",
                    "El metabolismo"
                ],
                correct: 1
            },
            {
                type: "complete",
                title: "Completa la frase",
                sentence: "La ___ es la transformación de un óvulo fecundado en un organismo completo.",
                answer: "embriogénesis"
            },
            {
                type: "matching",
                title: "Une etapa con característica",
                pairs: [
                    {left: "Infancia", right: "Crecimiento rápido"},
                    {left: "Adolescencia", right: "Pubertad"},
                    {left: "Adultez", right: "Plenitud funcional"},
                    {left: "Vejez", right: "Declinación funcional"}
                ]
            },
            {
                type: "true-false",
                title: "Verdadero o Falso",
                statement: "El desarrollo incluye cambios psicológicos y sociales.",
                answer: true
            },
            {
                type: "word-search",
                title: "Encuentra términos de desarrollo",
                words: ["EMBRION", "FETO", "NACIMIENTO", "ADOLESCENCIA"],
                grid: generateWordSearchGrid()
            },
            {
                type: "flip-cards",
                title: "Tarjetas de desarrollo",
                cards: [
                    {front: "Primeras 8 semanas", back: "Embrión"},
                    {front: "Desde 8 semanas hasta nacimiento", back: "Feto"},
                    {front: "Nacimiento hasta 1 año", back: "Lactancia"},
                    {front: "1 año hasta pubertad", back: "Niñez"}
                ]
            },
            {
                type: "puzzle",
                title: "Arma la palabra",
                pieces: ["D", "E", "S", "A", "R", "R", "O", "L", "L", "O"],
                correct: "DESARROLLO"
            },
            {
                type: "classification",
                title: "Clasifica los cambios",
                items: [
                    {name: "Cambio de altura", category: "Físico"},
                    {name: "Desarrollo del lenguaje", category: "Cognitivo"},
                    {name: "Formación de amistades", category: "Social"},
                    {name: "Control emocional", category: "Emocional"}
                ]
            },
            {
                type: "timeline",
                title: "Ordena las etapas del desarrollo",
                events: [
                    {order: 1, text: "Concepción"},
                    {order: 2, text: "Embriogénesis"},
                    {order: 3, text: "Nacimiento"},
                    {order: 4, text: "Pubertad"},
                    {order: 5, text: "Madurez"}
                ]
            }
        ]
    },
    reproduccion: {
        title: "Reproducción",
        description: "Capacidad de generar descendientes y perpetuar la especie.",
        icon: "bi-heart",
        activities: [
            {
                type: "drag-drop",
                title: "Clasifica los tipos de reproducción",
                items: ["Gemelar", "Sexual", "Asexual", "Vivípara"],
                zones: ["Tipo sexual", "Tipo asexual", "Tipo asexual", "Tipo sexual"]
            },
            {
                type: "multiple-choice",
                title: "¿Qué es la reproducción?",
                question: "¿Cuál es el propósito principal de la reproducción?",
                options: [
                    "Crecimiento individual",
                    "Perpetuar la especie",
                    "Obtener energía",
                    "Mantener el equilibrio"
                ],
                correct: 1
            },
            {
                type: "complete",
                title: "Completa la frase",
                sentence: "La reproducción ___ requiere la unión de gametos.",
                answer: "sexual"
            },
            {
                type: "matching",
                title: "Une tipo con característica",
                pairs: [
                    {left: "Asexual", right: "Un solo progenitor"},
                    {left: "Sexual", right: "Dos progenitores"},
                    {left: "Ovíparo", right: "Con huevos"},
                    {left: "Vivíparo", right: "Con crías vivas"}
                ]
            },
            {
                type: "true-false",
                title: "Verdadero o Falso",
                statement: "Todos los seres vivos se reproducen sexualmente.",
                answer: false
            },
            {
                type: "word-search",
                title: "Encuentra términos de reproducción",
                words: ["GAMETO", "OVULO", "ESPERMA", "FECUNDACION"],
                grid: generateWordSearchGrid()
            },
            {
                type: "flip-cards",
                title: "Tarjetas de reproducción",
                cards: [
                    {front: "Célula reproductora femenina", back: "Óvulo"},
                    {front: "Célula reproductora masculina", back: "Espermatozoide"},
                    {front: "Unión de gametos", back: "Fecundación"},
                    {front: "Célula resultante", back: "Cigoto"}
                ]
            },
            {
                type: "puzzle",
                title: "Arma la palabra",
                pieces: ["R", "E", "P", "R", "O", "D", "U", "C", "C", "I", "O", "N"],
                correct: "REPRODUCCION"
            },
            {
                type: "classification",
                title: "Clasifica los organismos",
                items: [
                    {name: "Bacteria", category: "Asexual"},
                    {name: "Humano", category: "Sexual"},
                    {name: "Estrella de mar", category: "Ambos"},
                    {name: "Planta", category: "Ambos"}
                ]
            },
            {
                type: "sequence",
                title: "Ordena el proceso de reproducción sexual",
                steps: [
                    "Producción de gametos",
                    "Fecundación",
                    "Formación del cigoto",
                    "Desarrollo embrionario",
                    "Nacimiento"
                ]
            }
        ]
    },
    irritabilidad: {
        title: "Irritabilidad",
        description: "Capacidad de responder a estímulos del ambiente.",
        icon: "bi-bell",
        activities: [
            {
                type: "drag-drop",
                title: "Asocia estímulo con respuesta",
                items: ["Luz", "Sonido", "Calor", "Dolor"],
                zones: ["Fototropismo", "Reacción auditiva", "Termorregulación", "Retirada refleja"]
            },
            {
                type: "multiple-choice",
                title: "¿Qué es la irritabilidad?",
                question: "¿Qué define la irritabilidad en los seres vivos?",
                options: [
                    "El crecimiento",
                    "La reproducción",
                    "La respuesta a estímulos",
                    "El metabolismo"
                ],
                correct: 2
            },
            {
                type: "complete",
                title: "Completa la frase",
                sentence: "Los ___ son cambios detectables en el ambiente que provocan una respuesta.",
                answer: "estímulos"
            },
            {
                type: "matching",
                title: "Une estímulo con receptor",
                pairs: [
                    {left: "Luz", right: "Fotorreceptores"},
                    {left: "Sonido", right: "Mecanorreceptores"},
                    {left: "Químicos", right: "Quimiorreceptores"},
                    {left: "Temperatura", right: "Termorreceptores"}
                ]
            },
            {
                type: "true-false",
                title: "Verdadero o Falso",
                statement: "Las plantas también responden a estímulos.",
                answer: true
            },
            {
                type: "word-search",
                title: "Encuentra términos de irritabilidad",
                words: ["ESTIMULO", "RESPUESTA", "REFLEJO", "RECEPTOR"],
                grid: generateWordSearchGrid()
            },
            {
                type: "flip-cards",
                title: "Tarjetas de irritabilidad",
                cards: [
                    {front: "Respuesta rápida", back: "Reflejo"},
                    {front: "Hacia la luz", back: "Fototropismo"},
                    {front: "Hacia la gravedad", back: "Gravitropismo"},
                    {front: "Detecta estímulos", back: "Receptor"}
                ]
            },
            {
                type: "puzzle",
                title: "Arma la palabra",
                pieces: ["I", "R", "R", "I", "T", "A", "B", "I", "L", "I", "D", "A", "D"],
                correct: "IRRITABILIDAD"
            },
            {
                type: "classification",
                title: "Clasifica los estímulos",
                items: [
                    {name: "Luz solar", category: "Visual"},
                    {name: "Sonido fuerte", category: "Auditivo"},
                    {name: "Olor", category: "Olfativo"},
                    {name: "Temperatura", category: "Térmico"}
                ]
            },
            {
                type: "scenario",
                title: "Resuelve el escenario",
                scenario: "Una planta en una habitación oscura recibe luz desde un lado. ¿Qué hará?",
                options: [
                    "No responderá",
                    "Se marchitará",
                    "Crecerá hacia la luz",
                    "Crecerá away de la luz"
                ],
                correct: 2
            }
        ]
    },
    adaptacion: {
        title: "Adaptación",
        description: "Cambios que permiten sobrevivir y reproducirse en el ambiente.",
        icon: "bi-evolution",
        activities: [
            {
                type: "drag-drop",
                title: "Asocia adaptación con ejemplo",
                items: ["Camuflaje", "Migración", "Hibernación", "Mimetismo"],
                zones: ["Ocultamiento", "Desplazamiento estacional", "Inactividad", "Imitación"]
            },
            {
                type: "multiple-choice",
                title: "¿Qué es la adaptación?",
                question: "¿Qué representa la adaptación en los seres vivos?",
                options: [
                    "Cambios temporales",
                    "Cambios hereditarios favorables",
                    "Comportamientos aprendidos",
                    "Enfermedades"
                ],
                correct: 1
            },
            {
                type: "complete",
                title: "Completa la frase",
                sentence: "La ___ es el proceso de cambio gradual de las especies a través del tiempo.",
                answer: "evolución"
            },
            {
                type: "matching",
                title: "Une adaptación con ambiente",
                pairs: [
                    {left: "Piel oscura", right: "Ambiente soleado"},
                    {left: "Pelaje grueso", right: "Ambiente frío"},
                    {left: "Aletas", back: "Ambiente acuático"},
                    {left: "Alas", back: "Ambiente aéreo"}
                ]
            },
            {
                type: "true-false",
                title: "Verdadero o Falso",
                statement: "Las adaptaciones ocurren en individuos durante su vida.",
                answer: false
            },
            {
                type: "word-search",
                title: "Encuentra términos de adaptación",
                words: ["EVOLUCION", "SELECCION", "ESPECIE", "AMBIENTE"],
                grid: generateWordSearchGrid()
            },
            {
                type: "flip-cards",
                title: "Tarjetas de adaptación",
                cards: [
                    {front: "Supervivencia del más apto", back: "Selección natural"},
                    {front: "Se parece a otro", back: "Mimetismo"},
                    {front: "Se confunde con el fondo", back: "Camuflaje"},
                    {front: "Estructuras vestigiales", back: "Restos evolutivos"}
                ]
            },
            {
                type: "puzzle",
                title: "Arma la palabra",
                pieces: ["A", "D", "A", "P", "T", "A", "C", "I", "O", "N"],
                correct: "ADAPTACION"
            },
            {
                type: "classification",
                title: "Clasifica las adaptaciones",
                items: [
                    {name: "Garras afiladas", category: "Estructural"},
                    {name: "Caza en grupo", category: "Comportamental"},
                    {name: "Piel impermeable", category: "Fisiológica"},
                    {name: "Migración", category: "Comportamental"}
                ]
            },
            {
                type: "evolution-tree",
                title: "Árbol evolutivo",
                description: "Ordena los organismos según su evolución",
                organisms: [
                    {name: "Bacteria", time: "3500 Ma"},
                    {name: "Algas", time: "2100 Ma"},
                    {name: "Peces", time: "500 Ma"},
                    {name: "Anfibios", time: "360 Ma"},
                    {name: "Reptiles", time: "320 Ma"},
                    {name: "Mamíferos", time: "200 Ma"}
                ]
            }
        ]
    }
};

// Preguntas del Quiz
const quizQuestions = [
    {
        question: "¿Cuál es la unidad básica de la vida?",
        options: ["Átomo", "Molécula", "Célula", "Tejido"],
        correct: 2
    },
    {
        question: "¿Qué propiedad permite a los seres vivos mantener su equilibrio interno?",
        options: ["Metabolismo", "Homeostasis", "Reproducción", "Adaptación"],
        correct: 1
    },
    {
        question: "El proceso de fotosíntesis es:",
        options: ["Catabólico", "Anabólico", "Homeostático", "Adaptativo"],
        correct: 1
    },
    {
        question: "¿Cuál de los siguientes NO es un nivel de organización biológica?",
        options: ["Célula", "Tejido", "Molécula", "Universo"],
        correct: 3
    },
    {
        question: "La capacidad de responder a estímulos se llama:",
        options: ["Metabolismo", "Irritabilidad", "Homeostasis", "Adaptación"],
        correct: 1
    },
    {
        question: "¿Qué tipo de reproducción requiere un solo progenitor?",
        options: ["Sexual", "Asexual", "Vivípara", "Ovípara"],
        correct: 1
    },
    {
        question: "El aumento en tamaño de un organismo se llama:",
        options: ["Desarrollo", "Reproducción", "Crecimiento", "Metabolismo"],
        correct: 2
    },
    {
        question: "¿Qué molécula es la principal fuente de energía celular?",
        options: ["ADN", "Proteína", "ATP", "Glucosa"],
        correct: 2
    },
    {
        question: "La transformación de un óvulo fecundado en un organismo completo es:",
        options: ["Metamorfosis", "Embriogénesis", "Mitosis", "Meiosis"],
        correct: 1
    },
    {
        question: "¿Qué proceso permite la perpetuación de las especies?",
        options: ["Metabolismo", "Crecimiento", "Reproducción", "Adaptación"],
        correct: 2
    },
    {
        question: "Los cambios que permiten sobrevivir en un ambiente se llaman:",
        options: ["Mutaciones", "Adaptaciones", "Metamorfosis", "Homeostasis"],
        correct: 1
    },
    {
        question: "¿Qué sistema regula la temperatura corporal en humanos?",
        options: ["Digestivo", "Respiratorio", "Nervioso", "Todos los anteriores"],
        correct: 3
    },
    {
        question: "La división celular que produce gametos es:",
        options: ["Mitosis", "Meiosis", "Binaria", "Múltiple"],
        correct: 1
    },
    {
        question: "¿Qué propiedad permite a las plantas crecer hacia la luz?",
        options: ["Fototropismo", "Termotropismo", "Quimiotropismo", "Gravitropismo"],
        correct: 0
    },
    {
        question: "El conjunto de reacciones químicas en un ser vivo se llama:",
        options: ["Homeostasis", "Metabolismo", "Crecimiento", "Adaptación"],
        correct: 1
    },
    {
        question: "¿Cuál es el nivel de organización más complejo?",
        options: ["Célula", "Tejido", "Órgano", "Organismo"],
        correct: 3
    },
    {
        question: "La capacidad de mantener constante el pH interno es parte de:",
        options: ["Metabolismo", "Homeostasis", "Reproducción", "Adaptación"],
        correct: 1
    },
    {
        question: "¿Qué tipo de adaptación es el camuflaje?",
        options: ["Fisiológica", "Comportamental", "Estructural", "Temporal"],
        correct: 2
    },
    {
        question: "La pubertad es parte del:",
        options: ["Crecimiento", "Desarrollo", "Metabolismo", "Homeostasis"],
        correct: 1
    },
    {
        question: "¿Qué propiedad NO comparten todos los seres vivos?",
        options: ["Organización", "Metabolismo", "Movimiento", "Reproducción"],
        correct: 2
    }
];

// Variables globales
let currentProperty = null;
let currentActivity = 0;
let quizTimer = null;
let quizTime = 0;
let currentQuestion = 0;
let quizScore = 0;
let shuffledQuestions = [];

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        document.getElementById('loadingScreen').classList.add('hidden');
        showToast('¡Bienvenido! Explora las propiedades de los seres vivos', 'info');
    }, 1500);
});

// Funciones de navegación
function showMenu() {
    hideAllContainers();
    document.getElementById('menuContainer').classList.add('active');
    stopQuizTimer();
}

function showProperty(propertyKey) {
    currentProperty = propertyKey;
    const property = properties[propertyKey];
    
    hideAllContainers();
    document.getElementById('propertyContainer').classList.add('active');
    
    document.getElementById('propertyTitle').textContent = property.title;
    document.getElementById('propertyDescription').textContent = property.description;
    
    generateActivityTabs(property);
    showActivity(0);
}

function showQuiz() {
    hideAllContainers();
    document.getElementById('quizContainer').classList.add('active');
    initializeQuiz();
}

function hideAllContainers() {
    document.querySelectorAll('.main-container').forEach(container => {
        container.classList.remove('active');
    });
}

// Generar tabs de actividades
function generateActivityTabs(property) {
    const tabNav = document.getElementById('tabNav');
    tabNav.innerHTML = '';
    
    for (let i = 0; i < property.activities.length; i++) {
        const tab = document.createElement('button');
        tab.className = 'tab-btn';
        if (i === 0) tab.classList.add('active');
        tab.textContent = `Actividad ${i + 1}`;
        tab.onclick = () => showActivity(i);
        tabNav.appendChild(tab);
    }
}

// Mostrar actividad específica
function showActivity(index) {
    currentActivity = index;
    const property = properties[currentProperty];
    const activity = property.activities[index];
    
    // Actualizar tabs
    document.querySelectorAll('.tab-btn').forEach((tab, i) => {
        tab.classList.toggle('active', i === index);
    });
    
    // Generar contenido de la actividad
    const content = document.getElementById('activitiesContent');
    content.innerHTML = generateActivityHTML(activity);
    
    // Inicializar actividad específica
    initializeActivity(activity);
}

// Generar HTML para diferentes tipos de actividades
function generateActivityHTML(activity) {
    let html = `
        <div class="activity-card">
            <div class="activity-header">
                <div class="activity-number">${currentActivity + 1}</div>
                <h3>${activity.title}</h3>
            </div>
            <div class="activity-content">
    `;
    
    switch(activity.type) {
        case 'drag-drop':
            html += generateDragDropHTML(activity);
            break;
        case 'multiple-choice':
            html += generateMultipleChoiceHTML(activity);
            break;
        case 'complete':
            html += generateCompleteHTML(activity);
            break;
        case 'matching':
            html += generateMatchingHTML(activity);
            break;
        case 'true-false':
            html += generateTrueFalseHTML(activity);
            break;
        case 'word-search':
            html += generateWordSearchHTML(activity);
            break;
        case 'flip-cards':
            html += generateFlipCardsHTML(activity);
            break;
        case 'puzzle':
            html += generatePuzzleHTML(activity);
            break;
        case 'classification':
            html += generateClassificationHTML(activity);
            break;
        case 'timeline':
            html += generateTimelineHTML(activity);
            break;
        case 'sequence':
            html += generateSequenceHTML(activity);
            break;
        case 'scenario':
            html += generateScenarioHTML(activity);
            break;
        case 'graph':
            html += generateGraphHTML(activity);
            break;
        case 'evolution-tree':
            html += generateEvolutionTreeHTML(activity);
            break;
    }
    
    html += `
            </div>
        </div>
    `;
    
    return html;
}

// Generadores de HTML para cada tipo de actividad
function generateDragDropHTML(activity) {
    let html = `
        <div class="drag-container">
            <div class="drag-items">
                <h4>Arrastra estos elementos:</h4>
    `;
    
    activity.items.forEach((item, index) => {
        html += `
            <div class="drag-item" draggable="true" data-item="${item}">
                ${item}
            </div>
        `;
    });
    
    html += `
            </div>
            <div class="drop-zones">
                <h4>Suelta aquí:</h4>
    `;
    
    activity.zones.forEach((zone, index) => {
        html += `
            <div class="drop-zone" data-zone="${zone}" data-correct="${activity.items[index]}">
                ${zone}
            </div>
        `;
    });
    
    html += `
            </div>
        </div>
        <div class="text-center mt-3">
            <button class="btn btn-custom" onclick="checkDragDrop()">
                <i class="bi bi-check-circle"></i> Verificar
            </button>
        </div>
    `;
    
    return html;
}

function generateMultipleChoiceHTML(activity) {
    let html = `
        <div class="question-text">${activity.question}</div>
        <div class="options-container">
    `;
    
    activity.options.forEach((option, index) => {
        html += `
            <div class="answer-option" onclick="selectOption(this, ${index})">
                <span class="option-letter">${String.fromCharCode(65 + index)}.</span>
                ${option}
            </div>
        `;
    });
    
    html += `
        </div>
        <div class="text-center mt-3">
            <button class="btn btn-custom" onclick="checkMultipleChoice(${activity.correct})">
                <i class="bi bi-check-circle"></i> Verificar
            </button>
        </div>
    `;
    
    return html;
}

function generateCompleteHTML(activity) {
    return `
        <div class="complete-activity">
            <p class="lead">${activity.sentence.replace('___', '<input type="text" class="form-control d-inline-block mx-2" style="width: 200px;" id="completeAnswer">')}</p>
            <div class="text-center mt-3">
                <button class="btn btn-custom" onclick="checkComplete('${activity.answer}')">
                    <i class="bi bi-check-circle"></i> Verificar
                </button>
            </div>
        </div>
    `;
}

function generateMatchingHTML(activity) {
    let html = `
        <div class="matching-container">
            <div>
                <h4>Columna A</h4>
    `;
    
    activity.pairs.forEach((pair, index) => {
        html += `
            <div class="matching-item" data-left="${pair.left}" data-right="${pair.right}">
                ${pair.left}
            </div>
        `;
    });
    
    html += `
            </div>
            <div>
                <h4>Columna B</h4>
    `;
    
    // Mezclar la columna derecha
    const shuffledRight = [...activity.pairs].sort(() => Math.random() - 0.5);
    shuffledRight.forEach(pair => {
        html += `
            <div class="matching-item" data-left="${pair.left}" data-right="${pair.right}">
                ${pair.right}
            </div>
        `;
    });
    
    html += `
            </div>
        </div>
        <div class="text-center mt-3">
            <button class="btn btn-custom" onclick="checkMatching()">
                <i class="bi bi-check-circle"></i> Verificar
            </button>
        </div>
    `;
    
    return html;
}

function generateTrueFalseHTML(activity) {
    return `
        <div class="true-false-activity">
            <p class="lead">${activity.statement}</p>
            <div class="text-center mt-3">
                <button class="btn btn-success-custom me-2" onclick="checkTrueFalse(true)">
                    <i class="bi bi-check-circle"></i> Verdadero
                </button>
                <button class="btn btn-secondary-custom" onclick="checkTrueFalse(false)">
                    <i class="bi bi-x-circle"></i> Falso
                </button>
            </div>
        </div>
    `;
}

function generateWordSearchHTML(activity) {
    let html = `
        <div class="word-search-grid">
    `;
    
    for (let i = 0; i < 100; i++) {
        const letter = String.fromCharCode(65 + Math.floor(Math.random() * 26));
        html += `<div class="word-cell">${letter}</div>`;
    }
    
    html += `
        </div>
        <div class="text-center mt-3">
            <p>Encuentra: ${activity.words.join(', ')}</p>
            <button class="btn btn-custom" onclick="checkWordSearch(${JSON.stringify(activity.words).replace(/"/g, '&quot;')})">
                <i class="bi bi-check-circle"></i> Verificar
            </button>
        </div>
    `;
    
    return html;
}

function generateFlipCardsHTML(activity) {
    let html = '<div class="row">';
    
    activity.cards.forEach((card, index) => {
        html += `
            <div class="col-md-6 mb-3">
                <div class="flip-card" onclick="flipCard(this)">
                    <div class="flip-card-inner">
                        <div class="flip-card-front">
                            <h4>${card.front}</h4>
                            <small>Click para voltear</small>
                        </div>
                        <div class="flip-card-back">
                            <h4>${card.back}</h4>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    
    html += '</div>';
    return html;
}

function generatePuzzleHTML(activity) {
    let html = `
        <div class="puzzle-container">
    `;
    
    const shuffledPieces = [...activity.pieces].sort(() => Math.random() - 0.5);
    shuffledPieces.forEach(piece => {
        html += `
            <div class="puzzle-piece" draggable="true" data-piece="${piece}">
                ${piece}
            </div>
        `;
    });
    
    html += `
        </div>
        <div class="text-center mt-3">
            <p>Arma la palabra: ${activity.correct}</p>
            <button class="btn btn-custom" onclick="checkPuzzle('${activity.correct}')">
                <i class="bi bi-check-circle"></i> Verificar
            </button>
        </div>
    `;
    
    return html;
}

function generateClassificationHTML(activity) {
    let html = `
        <div class="classification-activity">
            <div class="row">
                <div class="col-md-6">
                    <h4>Elementos</h4>
    `;
    
    activity.items.forEach(item => {
        html += `
            <div class="activity-card mb-2">
                ${item.name}
            </div>
        `;
    });
    
    html += `
                </div>
                <div class="col-md-6">
                    <h4>Categorías</h4>
    `;
    
    const categories = [...new Set(activity.items.map(item => item.category))];
    categories.forEach(category => {
        html += `
            <div class="drop-zone" data-category="${category}">
                ${category}
            </div>
        `;
    });
    
    html += `
                </div>
            </div>
            <div class="text-center mt-3">
                <button class="btn btn-custom" onclick="checkClassification(${JSON.stringify(activity.items).replace(/"/g, '&quot;')})">
                    <i class="bi bi-check-circle"></i> Verificar
                </button>
            </div>
        </div>
    `;
    
    return html;
}

function generateTimelineHTML(activity) {
    let html = '<div class="timeline">';
    
    const shuffledEvents = [...activity.events].sort(() => Math.random() - 0.5);
    shuffledEvents.forEach(event => {
        html += `
            <div class="timeline-item" draggable="true" data-order="${event.order}">
                <div class="timeline-dot"></div>
                <div class="timeline-content">
                    ${event.text}
                </div>
            </div>
        `;
    });
    
    html += '</div>';
    html += `
        <div class="text-center mt-3">
            <button class="btn btn-custom" onclick="checkTimeline(${JSON.stringify(activity.events).replace(/"/g, '&quot;')})">
                <i class="bi bi-check-circle"></i> Verificar
            </button>
        </div>
    `;
    
    return html;
}

function generateSequenceHTML(activity) {
    let html = `
        <div class="sequence-activity">
            <h4>Ordena los pasos:</h4>
            <div class="drag-container">
    `;
    
    const shuffledSteps = [...activity.steps].sort(() => Math.random() - 0.5);
    shuffledSteps.forEach((step, index) => {
        html += `
            <div class="drag-item" draggable="true" data-step="${step}">
                ${step}
            </div>
        `;
    });
    
    html += `
            </div>
            <div class="text-center mt-3">
                <button class="btn btn-custom" onclick="checkSequence(${JSON.stringify(activity.steps).replace(/"/g, '&quot;')})">
                    <i class="bi bi-check-circle"></i> Verificar
                </button>
            </div>
        </div>
    `;
    
    return html;
}

function generateScenarioHTML(activity) {
    let html = `
        <div class="scenario-activity">
            <div class="alert alert-info">
                <h5>Escenario:</h5>
                <p>${activity.scenario}</p>
            </div>
            <div class="options-container">
    `;
    
    activity.options.forEach((option, index) => {
        html += `
            <div class="answer-option" onclick="selectOption(this, ${index})">
                ${option}
            </div>
        `;
    });
    
    html += `
            </div>
            <div class="text-center mt-3">
                <button class="btn btn-custom" onclick="checkScenario(${activity.correct})">
                    <i class="bi bi-check-circle"></i> Verificar
                </button>
            </div>
        </div>
    `;
    
    return html;
}

function generateGraphHTML(activity) {
    return `
        <div class="graph-activity">
            <div class="alert alert-info">
                <h5>${activity.description}</h5>
                <canvas id="growthChart" width="400" height="200"></canvas>
            </div>
            <p class="lead">${activity.question}</p>
            <div class="options-container">
    `;
    
    activity.options.forEach((option, index) => {
        html += `
            <div class="answer-option" onclick="selectOption(this, ${index})">
                ${option}
            </div>
        `;
    });
    
    html += `
            </div>
            <div class="text-center mt-3">
                <button class="btn btn-custom" onclick="checkGraph(${activity.correct})">
                    <i class="bi bi-check-circle"></i> Verificar
                </button>
            </div>
        </div>
    `;
}

function generateEvolutionTreeHTML(activity) {
    let html = `
        <div class="evolution-tree-activity">
            <h5>${activity.description}</h5>
            <div class="timeline">
    `;
    
    const shuffledOrganisms = [...activity.organisms].sort(() => Math.random() - 0.5);
    shuffledOrganisms.forEach(organism => {
        html += `
            <div class="timeline-item" draggable="true" data-time="${organism.time}">
                <div class="timeline-dot"></div>
                <div class="timeline-content">
                    <strong>${organism.name}</strong><br>
                    <small>${organism.time}</small>
                </div>
            </div>
        `;
    });
    
    html += `
            </div>
            <div class="text-center mt-3">
                <button class="btn btn-custom" onclick="checkEvolutionTree(${JSON.stringify(activity.organisms).replace(/"/g, '&quot;')})">
                    <i class="bi bi-check-circle"></i> Verificar
                </button>
            </div>
        </div>
    `;
    
    return html;
}

// Funciones de inicialización de actividades
function initializeActivity(activity) {
    switch(activity.type) {
        case 'drag-drop':
            initializeDragDrop();
            break;
        case 'matching':
            initializeMatching();
            break;
        case 'word-search':
            initializeWordSearch();
            break;
        case 'puzzle':
            initializePuzzle();
            break;
        case 'classification':
            initializeClassification();
            break;
        case 'timeline':
            initializeTimeline();
            break;
        case 'sequence':
            initializeSequence();
            break;
        case 'graph':
            initializeGraph();
            break;
        case 'evolution-tree':
            initializeEvolutionTree();
            break;
    }
}

// Inicializadores específicos
function initializeDragDrop() {
    const dragItems = document.querySelectorAll('.drag-item');
    const dropZones = document.querySelectorAll('.drop-zone');
    
    dragItems.forEach(item => {
        item.addEventListener('dragstart', handleDragStart);
        item.addEventListener('dragend', handleDragEnd);
    });
    
    dropZones.forEach(zone => {
        zone.addEventListener('dragover', handleDragOver);
        zone.addEventListener('drop', handleDrop);
        zone.addEventListener('dragleave', handleDragLeave);
    });
}

function initializeMatching() {
    const items = document.querySelectorAll('.matching-item');
    let selected = null;
    
    items.forEach(item => {
        item.addEventListener('click', function() {
            if (selected === null) {
                selected = this;
                this.classList.add('selected');
            } else if (selected === this) {
                this.classList.remove('selected');
                selected = null;
            } else {
                // Verificar si es un match
                if (selected.dataset.left === this.dataset.right || 
                    selected.dataset.right === this.dataset.left) {
                    selected.classList.add('matched');
                    this.classList.add('matched');
                    showToast('¡Correcto!', 'success');
                } else {
                    selected.classList.remove('selected');
                    this.classList.add('shake');
                    setTimeout(() => this.classList.remove('shake'), 500);
                }
                selected = null;
            }
        });
    });
}

function initializeWordSearch() {
    const cells = document.querySelectorAll('.word-cell');
    let selected = [];
    
    cells.forEach(cell => {
        cell.addEventListener('click', function() {
            this.classList.toggle('selected');
            if (this.classList.contains('selected')) {
                selected.push(this);
            } else {
                selected = selected.filter(c => c !== this);
            }
        });
    });
}

function initializePuzzle() {
    const pieces = document.querySelectorAll('.puzzle-piece');
    const slots = document.querySelectorAll('.puzzle-slot');
    
    pieces.forEach(piece => {
        piece.addEventListener('dragstart', handleDragStart);
        piece.addEventListener('dragend', handleDragEnd);
    });
    
    slots.forEach(slot => {
        slot.addEventListener('dragover', handleDragOver);
        slot.addEventListener('drop', handleDrop);
        slot.addEventListener('dragleave', handleDragLeave);
    });
}

function initializeClassification() {
    // Implementar lógica de clasificación
}

function initializeTimeline() {
    const items = document.querySelectorAll('.timeline-item');
    
    items.forEach(item => {
        item.addEventListener('dragstart', handleDragStart);
        item.addEventListener('dragend', handleDragEnd);
    });
}

function initializeSequence() {
    initializeDragDrop();
}

function initializeGraph() {
    const canvas = document.getElementById('growthChart');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        // Dibujar una gráfica simple de crecimiento
        ctx.beginPath();
        ctx.moveTo(50, 150);
        ctx.lineTo(100, 140);
        ctx.lineTo(150, 120);
        ctx.lineTo(200, 80);
        ctx.lineTo(250, 90);
        ctx.lineTo(300, 95);
        ctx.lineTo(350, 100);
        ctx.strokeStyle = '#3498db';
        ctx.lineWidth = 3;
        ctx.stroke();
        
        // Etiquetas
        ctx.fillStyle = '#2c3e50';
        ctx.font = '12px Arial';
        ctx.fillText('Infancia', 45, 170);
        ctx.fillText('Adolescencia', 170, 170);
        ctx.fillText('Adultez', 290, 170);
    }
}

function initializeEvolutionTree() {
    initializeTimeline();
}

// Funciones de drag and drop
let draggedElement = null;

function handleDragStart(e) {
    draggedElement = this;
    this.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', this.innerHTML);
}

function handleDragEnd(e) {
    this.classList.remove('dragging');
    draggedElement = null;
}

function handleDragOver(e) {
    if (e.preventDefault) {
        e.preventDefault();
    }
    e.dataTransfer.dropEffect = 'move';
    this.classList.add('drag-over');
    return false;
}

function handleDragLeave(e) {
    this.classList.remove('drag-over');
}

function handleDrop(e) {
    if (e.stopPropagation) {
        e.stopPropagation();
    }
    
    this.classList.remove('drag-over');
    
    if (draggedElement && draggedElement !== this) {
        this.innerHTML = draggedElement.innerHTML;
        this.dataset.value = draggedElement.dataset.item || draggedElement.dataset.step || draggedElement.dataset.piece;
        draggedElement.style.display = 'none';
    }
    
    return false;
}

// Funciones de verificación
function checkDragDrop() {
    const zones = document.querySelectorAll('.drop-zone');
    let correct = 0;
    
    zones.forEach(zone => {
        if (zone.dataset.value === zone.dataset.correct) {
            zone.classList.add('correct');
            correct++;
        } else {
            zone.classList.add('incorrect');
        }
    });
    
    if (correct === zones.length) {
        showToast('¡Excelente! Todas las respuestas son correctas', 'success');
    } else {
        showToast(`Tienes ${correct} de ${zones.length} correctas`, 'error');
    }
}

function selectOption(element, index) {
    document.querySelectorAll('.answer-option').forEach(opt => {
        opt.classList.remove('selected');
    });
    element.classList.add('selected');
    element.dataset.selected = index;
}

function checkMultipleChoice(correct) {
    const selected = document.querySelector('.answer-option.selected');
    if (!selected) {
        showToast('Por favor selecciona una opción', 'error');
        return;
    }
    
    const selectedIndex = parseInt(selected.dataset.selected);
    if (selectedIndex === correct) {
        selected.classList.add('correct');
        showToast('¡Correcto!', 'success');
    } else {
        selected.classList.add('incorrect');
        document.querySelectorAll('.answer-option')[correct].classList.add('correct');
        showToast('Incorrecto. La respuesta correcta está marcada', 'error');
    }
}

function checkComplete(correctAnswer) {
    const answer = document.getElementById('completeAnswer').value.trim().toLowerCase();
    if (answer === correctAnswer.toLowerCase()) {
        showToast('¡Correcto!', 'success');
    } else {
        showToast(`Incorrecto. La respuesta es: ${correctAnswer}`, 'error');
    }
}

function checkMatching() {
    const matched = document.querySelectorAll('.matching-item.matched');
    if (matched.length === 4) {
        showToast('¡Excelente! Todos los pares son correctos', 'success');
    } else {
        showToast(`Tienes ${matched.length} de 4 pares correctos`, 'error');
    }
}

function checkTrueFalse(userAnswer) {
    const property = properties[currentProperty];
    const activity = property.activities[currentActivity];
    
    if (userAnswer === activity.answer) {
        showToast('¡Correcto!', 'success');
    } else {
        showToast('Incorrecto. Revisa tu respuesta', 'error');
    }
}

function checkWordSearch(words) {
    const selected = document.querySelectorAll('.word-cell.selected');
    const found = [];
    
    words.forEach(word => {
        if (selected.length >= word.length) {
            found.push(word);
        }
    });
    
    if (found.length === words.length) {
        showToast('¡Excelente! Encontraste todas las palabras', 'success');
    } else {
        showToast(`Encontraste ${found.length} de ${words.length} palabras`, 'error');
    }
}

function flipCard(card) {
    card.classList.toggle('flipped');
}

function checkPuzzle(correct) {
    const pieces = document.querySelectorAll('.puzzle-piece');
    let formed = '';
    
    pieces.forEach(piece => {
        if (piece.style.display !== 'none') {
            formed += piece.dataset.piece;
        }
    });
    
    if (formed === correct) {
        showToast('¡Correcto! Armastraste la palabra', 'success');
    } else {
        showToast('Sigue intentando', 'error');
    }
}

function checkClassification(items) {
    // Implementar verificación de clasificación
    showToast('Clasificación verificada', 'info');
}

function checkTimeline(events) {
    // Implementar verificación de timeline
    showToast('Timeline verificado', 'info');
}

function checkSequence(steps) {
    // Implementar verificación de secuencia
    showToast('Secuencia verificada', 'info');
}

function checkScenario(correct) {
    checkMultipleChoice(correct);
}

function checkGraph(correct) {
    checkMultipleChoice(correct);
}

function checkEvolutionTree(organisms) {
    // Implementar verificación de árbol evolutivo
    showToast('Árbol evolutivo verificado', 'info');
}

// Funciones del Quiz
function initializeQuiz() {
    // Mezclar preguntas
    shuffledQuestions = [...quizQuestions].sort(() => Math.random() - 0.5);
    currentQuestion = 0;
    quizScore = 0;
    quizTime = 0;
    
    // Mostrar primera pregunta
    showQuestion();
    
    // Iniciar cronómetro
    startQuizTimer();
}

function showQuestion() {
    const question = shuffledQuestions[currentQuestion];
    const content = document.getElementById('quizContent');
    
    let html = `
        <div class="question-card">
            <div class="d-flex justify-content-between align-items-center mb-3">
                <span class="badge-custom">Pregunta ${currentQuestion + 1} de ${shuffledQuestions.length}</span>
                <span class="badge badge-success-custom">Puntos: ${quizScore}</span>
            </div>
            <h4 class="question-text">${question.question}</h4>
            <div class="options-container">
    `;
    
    question.options.forEach((option, index) => {
        html += `
            <div class="answer-option" onclick="selectQuizAnswer(this, ${index})">
                <span class="option-letter">${String.fromCharCode(65 + index)}.</span>
                ${option}
            </div>
        `;
    });
    
    html += `
            </div>
        </div>
    `;
    
    content.innerHTML = html;
    
    // Actualizar barra de progreso
    const progress = ((currentQuestion + 1) / shuffledQuestions.length) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
    
    // Ocultar botón siguiente
    document.getElementById('nextBtn').style.display = 'none';
    document.getElementById('finishBtn').style.display = 'none';
}

function selectQuizAnswer(element, index) {
    // Remover selección anterior
    document.querySelectorAll('.answer-option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    // Marcar nueva selección
    element.classList.add('selected');
    element.dataset.selected = index;
    
    // Mostrar botón siguiente o finalizar
    if (currentQuestion < shuffledQuestions.length - 1) {
        document.getElementById('nextBtn').style.display = 'inline-block';
    } else {
        document.getElementById('finishBtn').style.display = 'inline-block';
    }
}

function nextQuestion() {
    const selected = document.querySelector('.answer-option.selected');
    if (!selected) {
        showToast('Por favor selecciona una respuesta', 'error');
        return;
    }
    
    // Verificar respuesta
    const selectedIndex = parseInt(selected.dataset.selected);
    const question = shuffledQuestions[currentQuestion];
    
    if (selectedIndex === question.correct) {
        quizScore++;
        showToast('¡Correcto!', 'success');
    } else {
        showToast('Incorrecto', 'error');
    }
    
    // Actualizar puntuación
    document.getElementById('scoreDisplay').textContent = quizScore;
    
    // Siguiente pregunta
    currentQuestion++;
    showQuestion();
}

function finishQuiz() {
    // Verificar última respuesta
    const selected = document.querySelector('.answer-option.selected');
    if (selected) {
        const selectedIndex = parseInt(selected.dataset.selected);
        const question = shuffledQuestions[currentQuestion];
        
        if (selectedIndex === question.correct) {
            quizScore++;
        }
    }
    
    // Detener cronómetro
    stopQuizTimer();
    
    // Mostrar resultados
    showResults();
}

function showResults() {
    const percentage = (quizScore / shuffledQuestions.length) * 100;
    let message = '';
    
    if (percentage >= 90) {
        message = '¡Excelente! Tienes un conocimiento sobresaliente';
    } else if (percentage >= 70) {
        message = '¡Muy bien! Tienes un buen conocimiento';
    } else if (percentage >= 50) {
        message = 'Bien, pero puedes mejorar';
    } else {
        message = 'Necesitas repasar más el tema';
    }
    
    document.getElementById('finalScore').textContent = quizScore;
    document.getElementById('resultMessage').textContent = message;
    document.getElementById('resultsModal').classList.add('show');
}

function restartQuiz() {
    document.getElementById('resultsModal').classList.remove('show');
    initializeQuiz();
}

function startQuizTimer() {
    quizTimer = setInterval(() => {
        quizTime++;
        const minutes = Math.floor(quizTime / 60);
        const seconds = quizTime % 60;
        document.getElementById('timerDisplay').textContent = 
            `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }, 1000);
}

function stopQuizTimer() {
    if (quizTimer) {
        clearInterval(quizTimer);
        quizTimer = null;
    }
}

// Funciones utilitarias
function generateWordSearchGrid() {
    // Generar grid para sopa de letras
    return [];
}

function showToast(message, type = 'info') {
    const toastContainer = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast-custom ${type}`;
    
    let icon = '';
    switch(type) {
        case 'success':
            icon = '<i class="bi bi-check-circle-fill text-success"></i>';
            break;
        case 'error':
            icon = '<i class="bi bi-x-circle-fill text-danger"></i>';
            break;
        case 'info':
            icon = '<i class="bi bi-info-circle-fill text-info"></i>';
            break;
    }
    
    toast.innerHTML = `${icon} <span>${message}</span>`;
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideInRight 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}