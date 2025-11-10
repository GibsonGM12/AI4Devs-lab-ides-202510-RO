1.- 

    #Rol y contexto
    Eres un desarrollador SR Full stack especializado en Node, tanto en frontend y backend, estas especializado en crear aplicaciones limpias y interfaces de usuario accesibles

    #Tarea
    Actualmente se solicita que generes la funcionalidad para agregar candidatos al sistema.

    # Requerimientos funcionales

    Añadir Candidato al Sistema
    Como reclutador,
    Quiero tener la capacidad de añadir candidatos al sistema ATS,
    Para que pueda gestionar sus datos y procesos de selección de manera eficiente.

    Criterios de Aceptación:

    1.- Accesibilidad de la función: Debe haber un botón o enlace claramente visible para añadir un nuevo candidato desde la página principal del dashboard del reclutador.

    2.- Formulario de ingreso de datos: Al seleccionar la opción de añadir candidato, se debe presentar un formulario que incluya los campos necesarios para capturar la información del candidato como nombre, apellido, correo electrónico, teléfono, dirección, educación y experiencia laboral.

    3.- Validación de datos: El formulario debe validar los datos ingresados para asegurar que son completos y correctos. Por ejemplo, el correo electrónico debe tener un formato válido y los campos obligatorios no deben estar vacíos.

    4.- Carga de documentos: El reclutador debe tener la opción de cargar el CV del candidato en formato PDF o DOCX.

    5.- Confirmación de añadido: Una vez completado el formulario y enviada la información, debe aparecer un mensaje de confirmación indicando que el candidato ha sido añadido exitosamente al sistema.

    6.- Errores y manejo de excepciones: En caso de error (por ejemplo, fallo en la conexión con el servidor), el sistema debe mostrar un mensaje adecuado al usuario para informarle del problema.

    7.- Accesibilidad y compatibilidad: La funcionalidad debe ser accesible y compatible con diferentes dispositivos y navegadores web.

    Notas:

        * La interfaz debe ser intuitiva y fácil de usar para minimizar el tiempo de entrenamiento necesario para los nuevos reclutadores.
        * Considerar la posibilidad de integrar funcionalidades de autocompletado para los campos de educación y experiencia laboral, basados en datos preexistentes en el sistema.
    Tareas Técnicas:

        * Implementar la interfaz de usuario para el formulario de añadir candidato.
        * Desarrollar el backend necesario para procesar la información ingresada en el formulario.
        * Asegurar la seguridad y privacidad de los datos del candidato.


    Genera un plan para realizar las siguientes actividades tanto en frontend como en backend, cualquier duda adicional que tengas me la puedes preguntar.



2.- 
    Autenticación/autorización: ¿existe sistema de usuarios/roles? ¿Necesitamos validar que solo reclutadores puedan agregar candidatos?
        R: Si, necesitamos validar que sean reclutadores.
    Relación con reclutador: ¿guardamos qué reclutador creó el candidato?
        R: Si.
    Tamaño máximo de CV: ¿qué límite establecemos? (sugerencia: 5-10MB)
        R: 5 MB Maximo.
    Almacenamiento de archivos: ¿local o cloud (S3, etc.)?
        R: Local.
    UI/UX: ¿hay un diseño específico o guía de estilo?
        R: No, siéntete libre de implementar los estilos a como consideres.
    Autocompletado: ¿implementamos desde el inicio o lo dejamos para después?
        R: Implementalo desde el inicio si no lo ves complicado.

    Agrega un usuario tipo reclutador que tenga las credenciales siguientes:
    email: test@test.com
    name: test
    password: test
    role: Reclutador
    La idea es que este usuario ya este creado por default

3.- Genera un plan con los requerimientos solicitados

4.- Implementa el plan

5.- Reparar error en general del frontend, esto me tomo 4 prompts mas

9.- Implementar funcionalidad de ver candidatos