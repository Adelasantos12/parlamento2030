<template>
  <div>
    <div id="faq" class="o-container o-section u-margin-bottom-10">
      <byeasy-header title="Preguntas frecuentes" />
      <div class="o-grid">
        <div class="o-grid__col u-8@sm u-offset-2@sm">
          <h4>
            ¿Si ya existe un buscador en la web parlamentaria oficial,
            para qué necesito la herramienta ByEasy?
          </h4>
          <p>
            El buscador de ByEasy ofrece las mismas posibilidades de
            búsqueda que el de la web oficial (fecha,
            lugar, autor, tipo de acto parlamentario, etc.) pero ofrece algunos
            importantes servicios añadidos: la clasificación en función de los
            ODS, el servicio de alertas personalizadas o la posibilidad de
            descargarte en formatos reutilizables (Excel, csv, etc.) la
            información que te interese.
          </p>
          <h4>
            La categoría “ODS 1” de ByEasy resulta demasiado amplia y
            genérica para serme útil en mi trabajo, ¿qué puedo hacer?
          </h4>
          <p>
            Somos conscientes de que cada organización o cada persona puede
            tener interés en conocer la actividad parlamentaria en un tema mucho
            más específico que el ofrecido por el enfoque amplio del diccionario
            de “ODS 1”. Por ello, esta nueva versión de ByEasy ofrece
            una nueva posibilidad de búsqueda: además de los campos habituales
            de búsqueda (autor, fecha, estado de tramitación parlamentaria,
            palabras clave, etc.) se puede buscar por los términos concretos
            dentro de la base de conocimiento (“prestación por hijo a cargo”,
            “participación infantil”, “prevención de adicciones en menores”,
            etc.), por lo que se puede personalizar mucho la búsqueda.
          </p>
          <p>
            Además, cabe resaltar que las búsquedas se realizan sobre la
            totalidad del texto del acto parlamentario (texto registrado,
            enmiendas, debate parlamentario, texto aprobado, etc.) y no sólo en
            el título del acto como ocurre con otros buscadores que ya existen
            en otras plataformas, por lo que es
            difícil que se pase algo por alto.
          </p>
          <h4>
            Si a mitad de legislatura le surge a mi organización la necesidad de
            incluir un enfoque totalmente nuevo que no habíamos previsto, ¿puede
            ByEasy adaptarse?
          </h4>
          <p>
            Lo ideal es que el contenido de la base de conocimientos con la que
            lanzamos ByEasy sea lo suficientemente amplia y
            comprehensiva como para ser capaz de recoger casi cualquier debate
            político relevante que se vaya a dar en cada una de las temáticas
            tratadas por los ODS, al menos en los próximos años. Cada uno de los
            diccionarios que la conforman ha sido revisado por diferentes
            entidades expertas en la materia. Aun así, si hubiera necesidad de
            un enfoque absolutamente novedoso, existen dos soluciones. En primer
            lugar, incluir nuevos términos en los diccionarios. En segundo
            lugar, la tecnología detrás de ByEasy es libre y abierta,
            de manera que cualquiera pueda replicarla con sus propios
            diccionarios.
          </p>
          <h4>
            Me gusta la idea de ByEasy, pero no veo cómo meter el
            seguimiento de la actividad parlamentaria en mi apretada agenda.
          </h4>
          <p>
            Somos conscientes de ello, por eso, además de las funcionalidades
            que la herramienta ofrece cuando la usas proactivamente, hemos
            incluído la posibilidad de que el usuario se dé de alta a un
            servicio de alertas (SPA: Sistema Personalizado de Alertas), de modo
            que una vez por semana le llegue un e-mail con la actividad
            parlamentaria ocurrida en los últimos 7 días sobre la temática o
            temáticas de su interés.
          </p>
          <h4>
            Está bien saber qué ha pasado en el Parlamento, pero
            ¿me ofrecerá ByEasy la información sobre qué va a pasar en
            las siguientes jornadas en el Parlamento?
          </h4>
          <p>
            Esa es la idea, aunque aún estamos trabajando en ello. En principio,
            la información sobre la agenda parlamentaria será enviada
            semanalmente a través del SPA (Sistema Personalizado de Alertas)
            junto con el resumen de la actividad parlamentaria pasada.
          </p>
          <h4>
            ¡Gracias! He encontrado lo que buscaba, qué puedo hacer con la
            información obtenida.
          </h4>
          <p>
            ByEasy te ofrece la posibilidad de descargarte el resultado
            de tu búsqueda en formatos reutilizables (Excel, csv, etc.).
          </p>
          <h4>
            He realizado una búsqueda y ByEasy me dice que el acto
            parlamentario encontrado también está relacionado con otras
            temáticas (“población gitana”, “fiscalidad”, “migraciones”, etc.) y
            quiero saber por qué.
          </h4>
          <p>
            Uno de los valores añadidos de ByEasy es que es sensible a
            la transversalidad de la mayoría de los asuntos debatidos en
            política y de la propia Agenda 2030, y su buscador es capaz de
            vincular un acto parlamentario con todos los ámbitos y ODS con los
            que está relacionado. Para que el usuario pueda comprender a qué se
            debe la relación con cada tema vinculado, el resultado de cada
            búsqueda ofrece el listado de términos que han sido “activados” para
            cada ámbito temático. Creemos que esta información va a ser de gran
            utilidad y puede deparar interesantes sorpresas (¿Qué tiene que ver
            la reforma de la Ley del Sector Ferroviario con la diversidad
            funcional”? ¿Por qué está relacionada la comparecencia del
            presidente de RTVE con los intereses de las organizaciones
            trabajando con población gitana?).
          </p>
          <h4>
            ¿Y qué pasa con la actividad del Ejecutivo? ¿Y las entidades regionales y locales?
          </h4>
          <p>
            Aunque entendemos la enorme utilidad que tendría ofrecer esta
            información, por ahora ByEasy no va a cubrir
            específicamente la actividad de todas las entidades regionales y
            locales. Indirectamente, ByEasy sí ofrece cierta
            actividad del Ejecutivo (comparecencias, respuestas a preguntas
            parlamentarias, proyectos de ley, etc.).
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ByEasyHeader } from '@/byeasy-uikit';
</script>

<style scoped lang="scss"></style>
