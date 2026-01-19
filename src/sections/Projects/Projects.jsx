import styles from './ProjectsStyles.module.css';
import BTech from '../../assets/viberr.png';
import freshBurger from '../../assets/fresh-burger.png';
import hipster from '../../assets/hipsster.png';
import fitlift from '../../assets/fitlift.png';
import ProjectCard from '../../common/ProjectCard';



function Projects() {
    return (
    <section id='projects' className={styles.container}>
       <h1 className='sectionTitle'>Projects</h1>
         <div className={styles.projectsContainer}> 
           <ProjectCard src={BTech}
           link='https://biltech23.netlify.app/' 
              h3='BTech'
              p='E-Technology App'
           />

           <ProjectCard src={freshBurger}
           link='https://github.com/tom2010/freshBurger' 
              h3='Fresh Burger'
              p='Restaurant App'
           />
           <ProjectCard src={hipster}
           link='https://github.com/tom2010/hipster' 
              h3='Hipster'
              p='Exchange App'
           />
           <ProjectCard src={fitlift}
           link='https://github.com/tom2010/fitlift' 
              h3='Fitlift'
              p='Fitness App'
           />
         </div>
        </section>

    );  
};

export default Projects;