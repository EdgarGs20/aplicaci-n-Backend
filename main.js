/**
 * Sistema de Gestión de Estudiantes con ES6+
 * Autor: [Tu Nombre]
 * Fecha: [Fecha]
 * 
 * Este módulo implementa un gestor de estudiantes utilizando características modernas de JavaScript
 * Incluye funciones para gestionar, filtrar y procesar datos de estudiantes
 */

// =============================================
// DATOS INICIALES Y CONFIGURACIÓN
// =============================================

/**
 * Array inicial de estudiantes con datos de ejemplo
 * @type {Array<Object>}
 */
const estudiantes = [
    { id: 1, nombre: "Ana García", curso: "JavaScript", nota: 85, activo: true },
    { id: 2, nombre: "Carlos López", curso: "React", nota: 92, activo: false },
    { id: 3, nombre: "María Rodríguez", curso: "JavaScript", nota: 78, activo: true },
    { id: 4, nombre: "Juan Martínez", curso: "React", nota: 88, activo: true },
    { id: 5, nombre: "Laura Fernández", curso: "JavaScript", nota: 95, activo: false }
];

// =============================================
// 1. FUNCIONES FLECHA Y MÉTODOS DE ARRAY (25 pts)
// =============================================

/**
 * a) Obtiene un array con solo los nombres de todos los estudiantes
 * @param {Array} listaEstudiantes - Array de objetos estudiante
 * @returns {Array<string>} Array con los nombres de los estudiantes
 */
const obtenerNombres = listaEstudiantes => listaEstudiantes.map(estudiante => estudiante.nombre);

/**
 * b) Filtra y retorna solo los estudiantes activos
 * @param {Array} listaEstudiantes - Array de objetos estudiante
 * @returns {Array<Object>} Array con estudiantes que tienen activo: true
 */
const obtenerEstudiantesActivos = listaEstudiantes => 
    listaEstudiantes.filter(estudiante => estudiante.activo);

/**
 * c) Calcula el promedio de notas de todos los estudiantes
 * @param {Array} listaEstudiantes - Array de objetos estudiante
 * @returns {number} Promedio de notas redondeado a 2 decimales
 */
const calcularPromedioNotas = listaEstudiantes => {
    // Validar que el array no esté vacío para evitar división por cero
    if (listaEstudiantes.length === 0) return 0;
    
    const sumaTotal = listaEstudiantes.reduce((acumulador, estudiante) => 
        acumulador + estudiante.nota, 0);
    
    return Number((sumaTotal / listaEstudiantes.length).toFixed(2));
};

// =============================================
// 2. DESESTRUCTURACIÓN Y TEMPLATE LITERALS (25 pts)
// =============================================

/**
 * a) Función que utiliza desestructuración para mostrar información detallada de un estudiante
 * @param {Object} estudiante - Objeto estudiante con propiedades nombre, curso y nota
 * @returns {string} Cadena formateada con la información del estudiante
 */
const generarInformeEstudiante = estudiante => {
    // Desestructuración de propiedades del objeto estudiante
    const { nombre, curso, nota, activo = false } = estudiante;
    
    // Template literal para formatear el mensaje
    return `🎓 ${nombre} está cursando ${curso} y tiene una nota de ${nota}. 
            Estado: ${activo ? 'Activo ✅' : 'Inactivo ❌'}`;
};

/**
 * b) Función para crear nuevos estudiantes usando spread operator
 * @param {Object} datosBase - Objeto con datos base del estudiante
 * @param {Object} datosAdicionales - Objeto con propiedades adicionales o sobreescritas
 * @returns {Object} Nuevo objeto estudiante combinado
 */
const crearNuevoEstudiante = (datosBase, datosAdicionales) => {
    // Usamos Date.now() para generar un ID único temporal
    const estudianteNuevo = {
        id: Date.now(), // ID único basado en timestamp
        ...datosBase,   // Copia todas las propiedades del objeto base
        ...datosAdicionales, // Sobrescribe o agrega propiedades adicionales
        fechaRegistro: new Date().toISOString().split('T')[0] // Fecha de registro
    };
    
    return estudianteNuevo;
};

// =============================================
// 3. PROMESAS Y ASYNC/AWAIT (30 pts)
// =============================================

/**
 * a) Simula la carga de datos de estudiantes desde una fuente externa
 * @param {number} tiempoDelay - Tiempo en milisegundos para simular delay
 * @returns {Promise<Array>} Promesa que resuelve con el array de estudiantes
 */
const simularCargaEstudiantes = (tiempoDelay = 1000) => {
    return new Promise((resolve, reject) => {
        // Validar parámetros de entrada
        if (typeof tiempoDelay !== 'number' || tiempoDelay < 0) {
            reject(new Error('El tiempo de delay debe ser un número positivo'));
            return;
        }
        
        console.log(`⏳ Cargando datos de estudiantes... (${tiempoDelay}ms)`);
        
        setTimeout(() => {
            try {
                // Simulamos una respuesta exitosa
                if (Math.random() > 0.1) { // 90% de éxito para simular casos reales
                    resolve([...estudiantes]); // Devolvemos copia del array
                } else {
                    // Simulamos un error aleatorio
                    throw new Error('Error de conexión en la carga de datos');
                }
            } catch (error) {
                reject(new Error(`Error al cargar estudiantes: ${error.message}`));
            }
        }, tiempoDelay);
    });
};

/**
 * b) Procesa estudiantes usando async/await y filtra por nota mínima
 * @param {number} notaMinima - Nota mínima para filtrar estudiantes
 * @returns {Promise<Array>} Promesa con estudiantes que superan la nota mínima
 */
const obtenerEstudiantesDestacados = async (notaMinima = 80) => {
    try {
        // Validar parámetro de entrada
        if (typeof notaMinima !== 'number' || notaMinima < 0 || notaMinima > 100) {
            throw new Error('La nota mínima debe ser un número entre 0 y 100');
        }
        
        console.log(`🔍 Buscando estudiantes con nota mayor a ${notaMinima}...`);
        
        // Esperar a que se carguen los datos
        const datosEstudiantes = await simularCargaEstudiantes(800);
        
        // Filtrar estudiantes que cumplen con el criterio de nota
        const estudiantesFiltrados = datosEstudiantes.filter(
            estudiante => estudiante.nota >= notaMinima
        );
        
        console.log(`✅ Encontrados ${estudiantesFiltrados.length} estudiantes destacados`);
        return estudiantesFiltrados;
        
    } catch (error) {
        console.error('❌ Error en obtenerEstudiantesDestacados:', error.message);
        throw error; // Re-lanzamos el error para manejo externo
    }
};

// =============================================
// 4. MÓDULOS ES6 (20 pts)
// =============================================

/**
 * Función utilitaria para formatear datos de estudiantes para display
 * @param {Array} listaEstudiantes - Array de estudiantes a formatear
 * @returns {string} Cadena formateada para mostrar
 */
const formatearListaEstudiantes = listaEstudiantes => {
    if (!Array.isArray(listaEstudiantes) || listaEstudiantes.length === 0) {
        return '📭 No hay estudiantes para mostrar';
    }
    
    return listaEstudiantes.map(estudiante => 
        `ID: ${estudiante.id} | ${estudiante.nombre} | ${estudiante.curso} | Nota: ${estudiante.nota} | ${estudiante.activo ? 'Activo' : 'Inactivo'}`
    ).join('\n');
};

// =============================================
// FUNCIONES DE EJECUCIÓN Y DEMOSTRACIÓN
// =============================================

/**
 * Función principal que demuestra todas las funcionalidades
 */
const demostrarFuncionalidades = async () => {
    console.clear();
    console.log('🚀 DEMOSTRACIÓN DEL SISTEMA DE GESTIÓN DE ESTUDIANTES\n');
    
    try {
        // 1. Demostración de funciones flecha y métodos de array
        console.log('1. 📊 FUNCIONES FLECHA Y MÉTODOS DE ARRAY');
        console.log('Nombres de estudiantes:', obtenerNombres(estudiantes));
        console.log('Estudiantes activos:', obtenerEstudiantesActivos(estudiantes));
        console.log('Promedio de notas:', calcularPromedioNotas(estudiantes));
        
        // 2. Demostración de desestructuración y template literals
        console.log('\n2. 📝 DESESTRUCTURACIÓN Y TEMPLATE LITERALS');
        estudiantes.forEach(est => {
            console.log(generarInformeEstudiante(est));
        });
        
        // Crear nuevo estudiante usando spread operator
        const estudianteBase = { curso: "Node.js", nota: 0, activo: true };
        const datosExtra = { nombre: "Pedro Sánchez", nota: 87 };
        const nuevoEstudiante = crearNuevoEstudiante(estudianteBase, datosExtra);
        console.log('\n➕ Nuevo estudiante creado:', nuevoEstudiante);
        
        // 3. Demostración de promesas y async/await
        console.log('\n3. ⚡ PROMESAS Y ASYNC/AWAIT');
        
        // Procesar estudiantes destacados
        const estudiantesDestacados = await obtenerEstudiantesDestacados(85);
        console.log('🏆 Estudiantes destacados (nota >= 85):');
        console.log(formatearListaEstudiantes(estudiantesDestacados));
        
        // 4. Resumen final
        console.log('\n4. 📈 RESUMEN DEL SISTEMA');
        console.log(`Total estudiantes: ${estudiantes.length}`);
        console.log(`Estudiantes activos: ${obtenerEstudiantesActivos(estudiantes).length}`);
        console.log(`Promedio general: ${calcularPromedioNotas(estudiantes)}`);
        
    } catch (error) {
        console.error('💥 Error durante la demostración:', error.message);
    }
};

// =============================================
// EXPORTACIONES DE MÓDULOS (Simulación)
// =============================================

/**
 * Bloque de exportaciones para módulos ES6
 * En un entorno real, estos estarían en archivos separados
 */

// Exportaciones principales del módulo
export {
    obtenerNombres,
    obtenerEstudiantesActivos,
    calcularPromedioNotas,
    generarInformeEstudiante,
    crearNuevoEstudiante,
    simularCargaEstudiantes,
    obtenerEstudiantesDestacados,
    formatearListaEstudiantes,
    estudiantes // Exportamos los datos para uso externo
};

// Exportación por defecto para importación conveniente
export default {
    obtenerNombres,
    obtenerEstudiantesActivos,
    calcularPromedioNotas,
    generarInformeEstudiante,
    crearNuevoEstudiante,
    simularCargaEstudiantes,
    obtenerEstudiantesDestacados,
    formatearListaEstudiantes,
    estudiantes
};

// =============================================
// EJECUCIÓN INMEDIATA (solo en entorno de prueba)
// =============================================

/**
 * Ejecutar demostración solo si no estamos en un entorno de módulo
 * Esto permite usar el mismo archivo para módulos y para pruebas directas
 */
if (typeof process !== 'undefined' && process.argv && process.argv[1] === __filename) {
    demostrarFuncionalidades();
}

/**
 * Ejemplo de cómo importar en otro módulo:
 * 
 * // Importación de funciones específicas
 * import { obtenerNombres, calcularPromedioNotas } from './gestorEstudiantes.js';
 * 
 * // Importación por defecto
 * import GestorEstudiantes from './gestorEstudiantes.js';
 * 
 * // Uso de las funciones importadas
 * const nombres = obtenerNombres(estudiantes);
 * const promedio = calcularPromedioNotas(estudiantes);
 */