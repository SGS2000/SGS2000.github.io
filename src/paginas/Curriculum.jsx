import { useOutletContext } from "react-router-dom";
import { useState } from 'react';

//CSS
import "../hojas/Curriculum.css";

// Componentes
import TablaLista from '../componentes/TablaLista';
import BarraSeccion from '../componentes/BarraSeccion';

// Imágenes
import imgPython from "../img/curriculum/curriculum-python.png"
import imgR from "../img/curriculum/curriculum-r.png"
import imgSAS from "../img/curriculum/curriculum-sas.png"
import imgExcel from "../img/curriculum/curriculum-excel.png"
import imgPHP from "../img/curriculum/curriculum-php.png"
import imgNode from "../img/curriculum/curriculum-node.png"
import imgPower from "../img/curriculum/curriculum-power.svg"
import imgUNR from "../img/curriculum/curriculum-unr.png"
import imgSAE from "../img/curriculum/curriculum-sae.png"
import imgUNRaf from "../img/curriculum/curriculum-unraf.png"
import imgUBP from "../img/curriculum/curriculum-ubp.png"
import imgQuarto from "../img/curriculum/curriculum-quarto.png"
import imgGrafico from "../img/curriculum/curriculum-grafico.png"
import imgXpandete from "../img/curriculum/curriculum-xpandete.png"
import imgSantander from "../img/curriculum/curriculum-santander.png"
import imgFCE from "../img/curriculum/curriculum-fceye.png"
import imgFBF from "../img/curriculum/curriculum-fbioyf.png"
import imgUCA from "../img/curriculum/curriculum-uca.jpg"
import imgDuck from "../img/curriculum/curriculum-duckdb.png"
import imgUCM from "../img/curriculum/curriculum-uc3m.png"

//Documentos
import tfm from "../doc/TFM_Santiago.pdf"

function Curriculum() {

    // Idioma
    const [idioma] = useOutletContext();
    const es = idioma === "es";

    // Manejar seccion
    const [seccion, setSeccion] = useState(1);

    const manejarClic = val => {
        setSeccion(val);

        //Colores de los botones
        const botones = document.querySelectorAll('.btn-secondary');
        botones.forEach(otroBoton => otroBoton.classList.remove('active'));
        botones[val - 1].classList.add('active');

    }

    const mostrarTablas = () => {
        switch (seccion) {
            case 1:
                return (
                    <>
                        <TablaLista
                            titulo={<h2> {es ? 'Estadístico autónomo' : 'Freelance Statistician'} </h2>}
                            imagen={<img src={imgGrafico} className='curriculum-img-ancha' alt='logo grafico'></img>}
                            texto={
                                <>
                                    <p> {es ? "Diversos estudios estadísticos y asistencia técnica para múltiples organismos públicos y privados" : "Data analysis and technical assistance for multiple public and private organizations"}.</p>
                                    <p> {es ? <b>Lugar</b> : <b>Location</b>}:  {es ? "Varios" : "Various"}  </p>
                                    <p> {es ? <b>Duración</b> : <b>Duration</b>}: {es ? "Noviembre de 2022-presente" : "November 2022-present"} </p>
                                </>
                            }
                            key="estadistico"
                        />
                        <TablaLista
                            titulo={<h2> {es ? 'Redactor académico' : 'Academic Writer'} </h2>}
                            imagen={<img src={imgXpandete} className='curriculum-img-ancha' alt='logo xpandete'></img>}
                            texto={
                                <>
                                    <p> {es ? <b>Duración</b> : <b>Duration</b>}: {es ? "Noviembre de 2023-presente" : "November 2023-present"} </p>
                                    <p> {es ? <b>Responsabilidades</b> : <b>Responsibilities</b>}: </p>
                                    <ul>
                                        <li> {es ? "Consultoría estadística para investigación académica y proyectos de clientes, desde el diseño del análisis hasta la interpretación de resultados" : "Statistical consulting for academic research and client projects, from analysis design to results interpretation."}.  </li>
                                        <li> {es ? "Redacción de informes técnicos y contenidos académicos para tesis y publicaciones científicas" : "Writing of technical reports and academic content for theses and scientific publications, translating findings into clear conclusions."}.  </li>
                                        <li> {es ? "Limpieza y organización de bases de datos" : "Database cleaning and organisation"}.  </li>
                                    </ul>
                                </>
                            }
                            key="redactor"
                        />
                        <TablaLista
                            titulo={<h2> {es ? "Docente invitado" : "Guest Professor"} </h2>}
                            imagen={<img src={imgFCE} className='curriculum-img-ancha curriculum-img-redondeada' alt='logo fceye'></img>}
                            texto={
                                <>
                                    <p> {es ? 'Docente invitado en la Diplomatura en Visualización de Datos. Presentación del taller "Visualización de datos textuales"' : 'Guest lecturer at the Data Visualization Associate Degree. Presentation of the "Text Data Visualization" workshop'}.</p>
                                    <p> {es ? <b>Lugar</b> : <b>Location</b>}:  {es ? "Facultad de Ciencias Económicas y Estadística, Universidad Nacional de Rosario" : "Faculty of Economic Sciences and Statistics, National University of Rosario"}  </p>
                                    <p> {es ? <b>Duración</b> : <b>Duration</b>}: {es ? "Septiembre-Noviembre de 2024; Octubre de 2026" : "September-November 2024; October 2026"} </p>
                                </>
                            }
                            key="diplodatos"
                        />
                        <TablaLista
                            titulo={<h2> {es ? 'Profesor universitario asistente' : 'Assistant Professor'} </h2>}
                            imagen={<img src={imgUCA} className='curriculum-img-ancha curriculum-img-redondeada' alt='logo uca'></img>}
                            texto={
                                <>
                                    <p> {es ? "Profesor de las siguientes asignaturas" : "Professor of the following courses"}:</p>
                                    <ul>
                                        <li> {es ? "Estadística Aplicada - Ingeniería Industrial" : "Applied Statistics - Industrial Engineering"} (2024).  </li>
                                        <li> {es ? "Probabilidad y Estadística - Licenciatura en Ciencia de Datos" : "Probability and Statistics - Bachelor's Degree in Data Science"} (2024).  </li>
                                        <li> {es ? "Estadística - Licenciatura en Gestión de Negocios Digitales" : "Statistics - Bachelor's Degree in Digital Business Management"} (2025).  </li>
                                        <li> {es ? "Visualización de Datos - Licenciatura en Ciencia de Datos" : "Data Visualization - Bachelor's Degree in Data Science"} (2025).  </li>
                                    </ul>
                                    <p> {es ? <b>Lugar</b> : <b>Location</b>}:  {es ? "Universidad Católica Argentina | Sede Rosario" : "Pontifical Catholic University of Argentina | Rosario Campus"}  </p>
                                    <p> {es ? <b>Duración</b> : <b>Duration</b>}: {es ? "Agosto de 2024-Agosto de 2025" : "August 2024-August 2025"} </p>
                                    <p> {es ? <b>Responsabilidades</b> : <b>Responsibilities</b>}: </p>
                                    <ul>
                                        <li> {es ? "Enseñanza de múltiples temas de estadística básica e intermedia a más de 100 estudiantes" : "Teaching multiple topics in basic and intermediate statistics to more than 100 students"}.  </li>
                                        <li> {es ? "Elaboración de planes de estudio, materiales didácticos y actividades evaluativas, entre ellos Jupyter Notebooks" : "Developed syllabi, teaching materials and assessment activities, such as Jupyter Notebooks"}.  </li>
                                        <li> {es ? "Participación junto con otros docentes en el diseño del currículo de la Licenciatura en Ciencia de Datos" : "Worked alongside fellow faculty to design the curriculum for the Bachelor's Degree in Data Science"}.  </li>
                                    </ul>
                                </>
                            }
                            key="profesor"
                        />
                        <TablaLista
                            titulo={<h2> {es ? 'Auxiliar docente' : 'Teaching assistant'} </h2>}
                            imagen={<img src={imgFBF} className='curriculum-img-ancha curriculum-img-redondeada' alt='logo fbioyf'></img>}
                            texto={
                                <>
                                    <p> {es ? "Auxiliar docente en el área de Estadística y Procesamiento de Datos" : "Teaching Assistant in the area of Statistics and Data Processing"}.</p>
                                    <p> {es ? <b>Lugar</b> : <b>Location</b>}:  {es ? "Facultad de Ciencias Bioquímicas y Farmacéuticas, Universidad Nacional de Rosario" : "Faculty of Biochemical and Pharmaceutical Sciences, National University of Rosario"}  </p>
                                    <p> {es ? <b>Duración</b> : <b>Duration</b>}: {es ? "Abril de 2024-Agosto de 2025" : "April 2024-August 2025"} </p>
                                    <p> {es ? <b>Responsabilidades</b> : <b>Responsibilities</b>}: </p>
                                    <ul>
                                        <li> {es ? "Colaboración con los docentes del área en la enseñanza de contenidos teóricos y prácticos de estadística y R" : "Collaboration with professors in the teaching of both theory and practice of Statistics and R"}.  </li>
                                        <li> {es ? "Asistencia en la elaboración y corrección de trabajos prácticos y exámenes" : "Assistance in the elaboration and correction of assignments and exams"}.  </li>
                                        <li> {es ? "Participación en actividades de investigación y extensión" : "Participation in research and extension activities"}.  </li>
                                        <li> {es ? "Apoyo técnico en diversas tareas" : "Technical support in various tasks"}.  </li>
                                    </ul>
                                </>
                            }
                            key="auxiliar"
                        />
                        <TablaLista
                            titulo={<h2> {es ? 'Analista de datos' : 'Data Analyst'} </h2>}
                            imagen={<img src={imgUNRaf} className='curriculum-img' alt='logo unraf'></img>}
                            texto={
                                <>
                                    <p> {es ? "Análisis estadístico de datos vinculados al cursado de la Diplomatura en Acompañamiento y Abordaje Territorial de Situaciones de Violencia por Razones de Género, realizado por la Universidad Nacional de Rafaela y el Gobierno de la provincia de Santa Fe" : "Statistical analysis of data related to the development of the Diploma in Territorial Accompaniment and Approach to Situations of Gender-Based Violence, conducted by the National University of Rafaela and the Government of Santa Fe"}.</p>
                                    <p> {es ? <b>Lugar</b> : <b>Location</b>}:  {es ? "Universidad Nacional de Rafaela" : "National University of Rafaela"}  </p>
                                    <p> {es ? <b>Duración</b> : <b>Duration</b>}: {es ? "Abril-Octubre de 2023" : "April-October 2023"} </p>
                                    <p> {es ? <b>Responsabilidades</b> : <b>Responsibilities</b>}: </p>
                                    <ul>
                                        <li> {es ? "Elaboración de informes estadísticos con los principales hallazgos vinculados al cursado de la Diplomatura" : "Writing statistical reports presenting the main findings related to the program"}.  </li>
                                        <li> {es ? "Depuración, formateo y organización de conjuntos de datos" : "Cleansing, formatting, and organizing datasets"}. </li>
                                        <li> {es ? "Confección de mapas, gráficos y otros elementos visuales para comunicar resultados" : "Creation of maps, graphs, and other visual elements to communicate results"}. </li>
                                    </ul>
                                </>
                            }
                            key="analista"
                        />
                        <TablaLista
                            titulo={<h2> {es ? "Colaborador" : "Course Assistant"} </h2>}
                            imagen={<img src={imgFCE} className='curriculum-img-ancha curriculum-img-redondeada' alt='logo fceye'></img>}
                            texto={
                                <>
                                    <p> {es ? 'Colaborador en el curso "Desarrollo de Shiny Apps"' : 'Course Assistant for the "Shiny Apps Development" course'}.</p>
                                    <p> {es ? <b>Lugar</b> : <b>Location</b>}:  {es ? "Facultad de Ciencias Económicas y Estadística, Universidad Nacional de Rosario" : "Faculty of Economic Sciences and Statistics, National University of Rosario"}  </p>
                                    <p> {es ? <b>Duración</b> : <b>Duration</b>}: {es ? "Mayo-Junio de 2022" : "May-June 2022"} </p>
                                    <p> {es ? <b>Responsabilidades</b> : <b>Responsibilities</b>}: </p>
                                    <ul>
                                        <li> {es ? "Elaboración y evaluación de los materiales de estudio." : "Development and evaluation of study materials."}  </li>
                                        <li> {es ? "Asistencia a los estudiantes durante el cursado." : "Assistance to students during the course."} </li>
                                    </ul>
                                </>
                            }
                            key="colaborador"
                        />
                    </>
                )
            case 2:
                return (
                    <>
                        <TablaLista
                            titulo={<h2>{es ? "Máster en Estadística para la Ciencia de Datos" : "Master in Statistics for Data Science"}</h2>}
                            imagen={<img src={imgUCM} className='curriculum-img' alt='logo uc3m'></img>}
                            texto={
                                <>
                                    <p><b><a href={es ? "https://www.uc3m.es/master/estadistica-ciencia-datos" : "https://www.uc3m.es/master/statistics-data-science"} target="_blank" rel="noreferrer">{es ? "Universidad Carlos III de Madrid" : "Charles III University of Madrid"}</a></b> (2025-2026)</p>
                                    <ul>
                                        <li><a href={es ? "https://www.uc3m.es/master/estadistica-ciencia-datos#programa" : "https://www.uc3m.es/master/statistics-data-science#curriculum"} target="_blank" rel="noreferrer"> {es ? "Plan de Estudios" : "Academic Program"}</a></li>
                                        <li><b>{es ? "Promedio" : "Average score"}</b>: {es ? "8,4" : "8.4"} </li>
                                        <li><b>{es ? "Tesis de maestría" : "Master thesis"}</b>: "<a href={tfm} target="_blank" rel='noopener noreferrer'>{es ? 'Percepción de la infancia y la juventud sobre el entorno natural en Inglaterra' : 'Children and Young People’s Perception of the Natural Environment in England'}</a>" (2026)</li>
                                    </ul>
                                </>
                            }
                            key="master"
                        />
                        <TablaLista
                            titulo={<h2>{es ? "Licenciatura en Estadística" : "Bachelor's degree in Statistics"}</h2>}
                            imagen={<img src={imgUNR} className='curriculum-img' alt='logo unr'></img>}
                            texto={
                                <>
                                    <p><b><a href="https://www.fcecon.unr.edu.ar/carreras/grado/licenciatura-en-estadistica" target="_blank" rel="noreferrer">{es ? "Universidad Nacional de Rosario" : "National University of Rosario"}</a></b> (2018-2022)</p>
                                    <ul>
                                        <li><a href="https://drive.google.com/file/d/1Ee23NZetE7OfwouU3SKF79K2KEczODb_/view" target="_blank" rel="noreferrer"> {es ? "Plan de Estudios" : "Academic Program"}</a></li>
                                        <li><b>{es ? "Promedio" : "Average score"}</b>: {es ? "8,06" : "8.06"} </li>
                                        <li><b>{es ? "Tesina de grado" : "Undergraduate thesis"}</b>: "<a href="https://drive.google.com/file/d/1Ien2LBjQIgreExPvRg987AEiQDF7aa0e/view" target="_blank" rel="noreferrer">{es ? 'Clasificación supervisada de textos de ficción según género utilizando bosques aleatorios' : 'Supervised Classification of Fiction Texts by Genre using Random Forests'}</a>" (2023)</li>
                                    </ul>
                                </>
                            }
                            key="licenciatura"
                        />
                    </>
                )
            case 3:
                return (
                    <>
                        <TablaLista
                            titulo={
                                <>
                                    <h3>{es ? "Trabajando con datos más grandes que la memoria en R con Arrow y DuckDB" : "Working with larger than memory data in R with Arrow and DuckDB"}</h3>
                                </>
                            }
                            imagen={<img src={imgDuck} className='curriculum-img' alt='logo'></img>}
                            texto={
                                <>
                                    <p><b>{es ? "LatinR (Noviembre de 2024)" : "LatinR (November 2024)"} </b></p>
                                    <p>{es ? "Uso de los paquetes arrow, duckdb y duckplyr para el análisis de grandes conjuntos de datos mediante la interfaz de tidyverse" : "Use of the arrow, duckdb and duckplyr packages for analysis of large datasets, integrated with the tidyverse interface"}.</p>
                                    <br></br>
                                </>
                            }
                        />
                        <TablaLista
                            titulo={
                                <>
                                    <h3>{es ? "Visualización de datos utilizando R" : "Data visualization using R"}</h3>
                                </>
                            }
                            imagen={<img src={imgR} className='curriculum-img' alt='logo'></img>}
                            texto={
                                <>
                                    <p><b>{es ? "RSG Argentina (Agosto de 2024)" : "RSG Argentina (August 2024)"} </b></p>
                                    <p>{es ? "Gráficos con R Base, ggplot2, Shiny, Cairo y otras librerías" : "Plots with R Base, ggplot2, Shiny, Cairo and other libraries"}.</p>
                                    <br></br>
                                </>
                            }
                        />
                        <TablaLista
                            titulo={
                                <>
                                    <h3>{es ? "Excel: Nuevas herramientas de análisis de datos" : "Excel: New data analysis tools"}</h3>
                                </>
                            }
                            imagen={<img src={imgExcel} className='curriculum-img' alt='logo'></img>}
                            texto={
                                <>
                                    <p><b>{es ? "Facultad de Ciencias Económicas y Estadística, UNR (Junio-Julio de 2024)" : "Faculty of Economics and Statistics, National University of Rosario (June-July 2024)"}</b></p>
                                    <p>{es ? "Power Query, Transformación de datos, Power Pivot, Uso de fórmulas DAX" : "Power Query, Data transformation, Power Pivot, DAX functions"}.</p>
                                    <br></br>
                                </>
                            }
                        />
                        <TablaLista
                            titulo={
                                <>
                                    <h3>{es ? "Curso: Big Data" : "Big Data"}</h3>
                                </>
                            }
                            imagen={<img src={imgSantander} className='curriculum-img' alt='logo'></img>}
                            texto={
                                <>
                                    <p><b>{es ? "Santander Open Academy (Febrero de 2024)" : "Santander Open Academy (February 2024)"}</b></p>
                                    <br></br>
                                </>
                            }
                        />
                        <TablaLista
                            titulo={
                                <>
                                    <h3>{es ? "Creación de reportes reproducibles con Quarto" : "Reproducible Reports with Quarto"}</h3>
                                </>
                            }
                            imagen={<img src={imgQuarto} className='curriculum-img' alt='logo'></img>}
                            texto={
                                <>
                                    <p><b>{es ? "LatinR (Octubre de 2023)" : "LatinR (October 2023)"}</b></p>
                                    <p>{es ? "Elaboración de reportes, parametrización, temas HTML, publicación con GitHub Pages y Netlify" : "Report Creation, Parameterization, HTML Themes, Publishing with GitHub Pages and Netlify"}.</p>
                                    <br></br>
                                </>
                            }
                        />
                        <TablaLista
                            titulo={
                                <>
                                    <h3>{es ? "Implementación de modelos de aprendizaje automático con Python" : "Implementation of Machine Learning Models with Python"}</h3>
                                </>
                            }
                            imagen={<img src={imgPython} className='curriculum-img' alt='logo'></img>}
                            texto={
                                <>
                                    <p><b>{es ? "Sociedad Argentina de Estadística (Octubre de 2023)" : "Argentine Society of Statistics (October 2023)"}</b></p>
                                    <p>{es ? "Rutinas de preprocesamiento con Scikit-Learn, búsqueda de hiperparámetros utilizando GridSearchCV y Optimización Bayesiana, análisis de errores" : "Pre-Processing Routines with Scikit-Learn, hyperparameter Tuning Using GridSearchCV and Bayesian Optimization, error analysis"}.</p>
                                    <br></br>
                                </>
                            }
                        />
                        <TablaLista
                            titulo={
                                <>
                                    <h3>{es ? "Curso: Internet de las cosas" : "Internet of Things"}</h3>
                                </>
                            }
                            imagen={<img src={imgUBP} className='curriculum-img' alt='logo'></img>}
                            texto={
                                <>
                                    <p><b>{es ? "Universidad Blas Pascal (Agosto-Septiembre de 2023)" : "Blas Pascal University (August-September 2023)"}</b></p>
                                    <br></br>
                                </>
                            }
                        />
                        <TablaLista
                            titulo={
                                <>
                                    <h3>{es ? "Full Stack - Desarrollo Web (JavaScript/Node.JS)" : "Full Stack - Web Development (JavaScript/Node.js)"}</h3>
                                </>
                            }
                            imagen={<img src={imgNode} className='curriculum-img' alt='logo'></img>}
                            texto={
                                <>
                                    <p><b>{es ? "Agencia de Habilidades para el Futuro (Marzo-Junio de 2023)" : "Agencia de Habilidades para el Futuro (March-June 2023)"}</b></p>
                                    <p>{es ? "HTML y CSS, JavaScript, Node.js, REST, Express JS" : "HTML and CSS, JavaScript, Node.js, REST, Express JS"}.</p>
                                    <br></br>
                                </>
                            }
                        />
                        <TablaLista
                            titulo={
                                <>
                                    <h3>{es ? "Estadística bayesiana con aplicaciones en R y Python" : "Bayesian statistics with R and Python"}</h3>
                                </>
                            }
                            imagen={<img src={imgSAE} className='curriculum-img' alt='logo'></img>}
                            texto={
                                <>
                                    <p><b>{es ? "Sociedad Argentina de Estadística (Noviembre de 2022)" : "Argentine Society of Statistics (November 2022)"}</b></p>
                                    <p>{es ? "Inferencia bayesiana, Regresión lineal, Modelos lineales generalizados, WinBUGS" :
                                        "Bayesian inference, Regression, Generalized linear models, WinBUGS"}.</p>
                                    <br></br>
                                </>
                            }
                        />
                        <TablaLista
                            titulo={
                                <>
                                    <h3>Data analytics</h3>
                                </>
                            }
                            imagen={<img src={imgPower} className='curriculum-img' alt='logo'></img>}
                            texto={
                                <>
                                    <p><b>Perfil e-learning {es ? "(Septiembre-Noviembre de 2022)" : "(September-November 2022)"}</b></p>
                                    <p>{es ? "Data storytelling, visualización de datos con Power BI, SQL." : "Data storytelling, data visualization with Power BI, SQL."}</p>
                                    <br></br>
                                </>
                            }
                        />
                        <TablaLista
                            titulo={
                                <>
                                    <h3>PHP Full Stack</h3>
                                </>
                            }
                            imagen={<img src={imgPHP} className='curriculum-img' alt='logo'></img>}
                            texto={
                                <>
                                    <p><b>Agencia de Habilidades para el Futuro {es ? "(Agosto-Diciembre de 2021)" : "(August-December 2021)"}</b></p>
                                    <p>{es ? "Desarrollo web, HTML y CSS, JavaScript, Git y GitHub, conexión con bases de datos." : "Web development, HTML and CSS, JavaScript, Git and GitHub, connection with databases."}</p>
                                    <p>
                                        <b>{es ? "Proyectos:" : "Projects:"}</b>{" "}
                                        <a href="https://github.com/SGS2000/tpintegrador" target="_blank" rel="noopener noreferrer">
                                            {es ? "Sitio web básico con HTML, CSS y JS" : "Basic website with HTML, CSS and JS"}
                                        </a>
                                        {" | "}
                                        <a href="https://sgs2000.github.io/#/portafolio/sitiophp">
                                            {es ? "Sistema de registro de usuarios" : "User registration system"}
                                        </a>
                                    </p>
                                    <br></br>
                                </>
                            }
                        />
                        <TablaLista
                            titulo={
                                <>
                                    <h3>{es ? "Procesamiento avanzado de la Información" : "Advanced Data Processing"}</h3>
                                </>
                            }
                            imagen={<img src={imgUNR} className='curriculum-img' alt='logo'></img>}
                            texto={
                                <>
                                    <p><b>{es ? "Facultad de Ciencias Económicas y Estadística, UNR (Septiembre-Octubre de 2021)" : "Faculty of Economics and Statistics, National University of Rosario (September-October 2021)"}</b></p>
                                    <p>{es ? "Minería de datos, limpieza de datos, Big Data, técnicas de Machine Learning." : "Data mining, data cleansing, Big Data, Machine Learning."}</p>
                                    <br></br>
                                </>
                            }
                        />
                        <TablaLista
                            titulo={
                                <>
                                    <h3>{es ? "Estadística Bayesiana" : "Bayesian Statistics"}</h3>
                                </>
                            }
                            imagen={<img src={imgUNR} className='curriculum-img' alt='logo'></img>}
                            texto={
                                <>
                                    <p><b>{es ? "Facultad de Ciencias Económicas y Estadística, UNR (Mayo-Septiembre de 2021)" : "Faculty of Economics and Statistics, National University of Rosario (May-September 2021)"}</b></p>
                                    <p>{es ? "Inferencia bayesiana, distribuciones conjugadas, modelos bayesianos, RStan" : "Bayesian inference, Conjugate distributions, Bayesian models, RStan"}.</p>
                                    <br></br>
                                </>
                            }
                        />
                        <TablaLista
                            titulo={
                                <>
                                    <h3>{es ? "Curso avanzado de R" : "Advanced R"}</h3>
                                </>
                            }
                            imagen={<img src={imgR} className='curriculum-img' alt='logo'></img>}
                            texto={
                                <>
                                    <p><b>{es ? "Facultad de Ciencias Económicas y Estadística, UNR (Agosto-Septiembre de 2020)" : "Faculty of Economics and Statistics, National University of Rosario (August-September 2020)"} </b></p>
                                    <p>{es ? "Funciones, Creación de paquetes, R Markdown, Datos georreferenciados, Shiny" : "Functions, Packages, R Markdown, Georeferenced data, Shiny"}.</p>
                                    <br></br>
                                </>
                            }
                        />
                        <TablaLista
                            titulo={
                                <>
                                    <h3>{es ? "Funciones y herramientas avanzadas con Microsoft Excel" : "Advanced functions and tools with Microsoft Excel"}</h3>
                                </>
                            }
                            imagen={<img src={imgExcel} className='curriculum-img' alt='logo'></img>}
                            texto={
                                <>
                                    <p><b>FACES Consultores ({es ? "Junio de 2020" : "June 2020"})</b></p>
                                    <p>{es ? "Tipos de errores, Función AGREGAR, Filtros avanzados, Análisis de hipótesis" : "Types of errors, AGGREGATE function, Advanced filters, Hypothesis testing"}.</p>
                                    <br></br>
                                </>
                            }
                        />
                        <TablaLista
                            titulo={
                                <>
                                    <h3>Introduction to ANOVA, Regression and Logistic Regression</h3>
                                </>
                            }
                            imagen={<img src={imgSAS} className='curriculum-img' alt='logo'></img>}
                            texto={
                                <>
                                    <p><b>SAS ({es ? "Abril de 2020" : "April 2020"})</b></p>
                                    <p>{es ? "ANOVA y Regresión, Tests de hipótesis, Análisis de los residuos,  Datos categóricos" : "ANOVA and Regression, Hypothesis testing, Residual analysis, Categorical data"}.</p>
                                </>
                            }
                        />
                    </>
                )
            case 4:
                return (
                    <>
                        <TablaLista
                            titulo={
                                <h2>{es ? "Estadística y matemática" : "Mathematics and Statistical Theory"}</h2>
                            }
                            texto={
                                <>
                                    <div className='tabla-lista-doble'>
                                        <ul>
                                            <li>{es ? "Probabilidad e inferencia" : "Probability and inference"}</li>
                                            <li>{es ? "Estadística bayesiana" : "Bayesian statistics"}</li>
                                            <li>{es ? "Álgebra lineal" : "Linear algebra"}</li>
                                            <li>{es ? "Métodos numéricos" : "Numerical methods"}</li>
                                            <li>{es ? "Análisis de redes" : "Network analysis"}</li>
                                            <li>{es ? "Métodos de optimización" : "Optimization methods"}</li>
                                            <li>{es ? "Procesos estocásticos" : "Stochastic processes"}</li>
                                        </ul>
                                        <ul>
                                            <li>{es ? "Modelos estadísticos" : "Statistical models"}</li>
                                            <li>{es ? "Análisis multivariado" : "Multivariate analysis"}</li>
                                            <li>{es ? "Muestreo" : "Statistical sampling"}</li>
                                            <li>{es ? "Diseño de experimentos" : "Design of experiments"}</li>
                                            <li>{es ? "Series de tiempo" : "Time series"}</li>
                                            <li>{es ? "Análisis de supervivencia" : "Survival analysis"}</li>
                                            <li>{es ? "Bioestadística" : "Biostatistics"}</li>
                                            <li>{es ? "Econometría" : "Econometrics"}</li>
                                        </ul>
                                    </div>
                                </>
                            }
                            key="estadistica"
                        />
                        <TablaLista
                            titulo={
                                <h2>{es ? "Ciencia de datos" : "Data Science"}</h2>
                            }
                            texto={
                                <ul>
                                    <li>{es ? "Aprendizaje automático" : "Machine learning"}</li>
                                    <li>{es ? "Redes neuronales" : "Neural networks"}</li>
                                    <li>{es ? "Procesamiento de datos" : "Data processing"}</li>
                                    <li>{es ? "Ingeniería de atributos" : "Feature engineering"}</li>
                                    <li>{es ? "Visualización de datos" : "Data visualization"}</li>
                                    <li>{es ? "Simulaciones" : "Simulations"}</li>
                                    <li>{es ? "Investigación reproducible" : "Reproducible research"}</li>
                                </ul>
                            }
                            key="datascience"
                        />
                        <TablaLista
                            titulo={
                                <h3>{es ? "Idiomas" : "Languages"} </h3>
                            }
                            texto={
                                <ul>
                                    <li> <b>{es ? "Español" : "Spanish"}</b> - {es ? "Hablante nativo" : "Native speaker"}</li>
                                    <li> <b>{es ? "Inglés" : "English"}</b> - {es ? "Nivel avanzado (C1)" : "Advanced level (C1)"}</li>
                                    <details>
                                        <summary> {es ? "Certificados" : "Certificates"} </summary>
                                        <ul>
                                            <li>B2 First (Cambridge English) - Score 184 (2017) </li>
                                            <li>GESE (Trinity College London) - Grade 9 (2017) </li>
                                        </ul>
                                    </details>
                                    <li> <b>{es ? "Francés" : "French"}</b> - {es ? "Nivel intermedio" : "Intermediate level"} </li>
                                    <li> <b>{es ? "Portugués" : "Portuguese"}</b> - {es ? "Nivel intermedio" : "Intermediate level"}</li>
                                    <li> <b>{es ? "Italiano" : "Italian"}</b> - {es ? "Nivel básico" : "Basic level"}</li>
                                </ul>
                            }
                            key="idiomas"
                        />
                        <TablaLista
                            titulo={
                                <h3> {es ? "Programación" : "Programming"} </h3>
                            }
                            texto={
                                <div className='tabla-lista-doble'>
                                    <ul>
                                        <li>R</li>
                                        <details>
                                            <summary> {es ? "Ver más" : "See more"} </summary>
                                            <ul>
                                                <li>Tidyverse / Tidymodels</li>
                                                <li>R Markdown / Quarto</li>
                                                <li>Shiny Apps</li>
                                                <li>Rcpp</li>
                                            </ul>
                                        </details>
                                        <li>Python</li>
                                        <details>
                                            <summary> {es ? "Ver más" : "See more"} </summary>
                                            <ul>
                                                <li>Numpy / Pandas / Polars</li>
                                                <li>Statsmodels / SciPy / gurobipy</li>
                                                <li>Scikit-learn / TensorFlow / Keras / Fairlearn</li>
                                                <li>Matplotlib / Seaborn / Plotly / Vega-Altair</li>
                                                <li>NLTK</li>
                                            </ul>
                                        </details>
                                        <li>Java</li>
                                        <li>MATLAB</li>
                                    </ul>

                                    <ul>
                                        <li>HTML</li>
                                        <li>CSS</li>
                                        <ul>
                                            <li>Bootstrap</li>
                                        </ul>
                                        <li>JavaScript</li>
                                        <ul>
                                            <li>React / Node.js</li>
                                        </ul>
                                        <li>PHP</li>
                                        <ul>
                                            <li>Laravel</li>
                                        </ul>
                                    </ul>
                                </div>
                            }
                            key="lenguajes"
                        />
                        <TablaLista
                            titulo={
                                <h3> {es ? "Software estadístico" : "Statistical software"} </h3>
                            }

                            texto={
                                <ul>
                                    <li>SAS</li>
                                    <li>Minitab</li>
                                    <li>Statgraphics</li>
                                    <li>SPSS</li>
                                    <li>Stata</li>
                                    <li>Infostat</li>
                                    <li>WinBUGS / OpenBUGS</li>
                                </ul>
                            }
                            key="software"
                        />
                        <TablaLista
                            titulo={
                                <h3> {es ? "Bases de datos y Cloud" : "Databases and Cloud"} </h3>
                            }

                            texto={
                                <ul>
                                    <li>SQL (MySQL, DuckDB, SQLite)</li>
                                    <li>NoSQL (MongoDB, PyMongo)</li>
                                    <li>Microsoft Azure</li>
                                </ul>
                            }
                            key="dbcloud"
                        />
                        <TablaLista
                            titulo={
                                <h3> {es ? "Otras herramientas" : "Other knowledge"}  </h3>
                            }
                            texto={
                                <div className='tabla-lista-doble'>
                                    <ul>
                                        <li>Power BI</li>
                                        <li>Tableau</li>
                                        <li>Qlik</li>
                                        <li>Microsoft Office</li>
                                        <details>
                                            <summary> {es ? "Ver más" : "See more"} </summary>
                                            <ul>
                                                <li>Word / PowerPoint / Publisher</li>
                                                <li>Excel / Power Query / Power Pivot</li>
                                                <li>Access</li>
                                            </ul>
                                        </details>
                                        <li>Google Docs</li>
                                        <li>Prezi</li>
                                    </ul>
                                    <ul>
                                        <li>LaTeX</li>
                                        <li>Jupyter Notebooks</li>
                                        <li>Git / GitHub</li>
                                        <li>Docker</li>
                                        <li>Adobe Premiere Pro / After Effects</li>
                                        <li>Adobe Photoshop</li>
                                        <li>Web Scraping / Selenium</li>
                                    </ul>
                                </div>
                            }
                            key="herramientas"
                        />
                    </>
                )

            default:
                console.log("Error");
        }
    }

    return (
        <>
            <h1>Curriculum</h1>
            <BarraSeccion
                manejarClic={manejarClic}
            />
            {mostrarTablas()}
        </>
    );
}

export default Curriculum;