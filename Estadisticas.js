
// Contiene funciones relacionadas con cálculos y obtención de datos
// ------------------------------------------

// Función flecha: obtiene los nombres de todos los estudiantes
const obtenerNombres = (estudiantes) => estudiantes.map(est => est.nombre);

// Función flecha: filtra solo los estudiantes activos
const estudiantesActivos = (estudiantes) => estudiantes.filter(est => est.activo);

// Función flecha: calcula el promedio general de las notas
const promedioNotas = (estudiantes) => {
    // reduce acumula todas las notas y luego se divide por la cantidad de estudiantes
    const total = estudiantes.reduce((acc, est) => acc + est.nota, 0);
    return (total / estudiantes.length).toFixed(2); // toFixed para redondear a 2 decimales
};

// Exportamos las tres funciones para poder usarlas en otros archivos
export { obtenerNombres, estudiantesActivos, promedioNotas };
// pero no las quiero en html quiero el codigo en js 