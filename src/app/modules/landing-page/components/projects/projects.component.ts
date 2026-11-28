import { Component, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Project } from 'src/app/core/models/project';

import { ServiceProjects } from '@core/services/projects/project.service';

@Component({
  selector: 'portfolio-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss'],
})
export class ProjectsComponent {
  private service = inject(ServiceProjects);

  readonly title = 'Projects';
  readonly text = 'Summarizing hard work, concepts, technological stacks, frameworks, preprocessors, and databases. In this section, I present a compilation of my personal and professional projects. It represents the result of my hard work, diverse skill set, and innovative ideas, and demonstrates the use of various technologies, frameworks, preprocessors, and databases.';
  readonly projects$: Observable<Project[]> = this.service.getProjectsLocal();

  error = null;
  isLoading = false;
}
