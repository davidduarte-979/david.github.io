import { Component, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { Skill } from '@core/models/skills';
import { TechCategory } from '@core/models/tech-category.enum';
import { TechStack } from '@core/models/tech-stack';
import { AboutService } from '@core/services/about.service';
import { FileDownloadsService } from '@core/services/file-downloads.service';

@Component({
  selector: 'portfolio-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {
  private downloadsServices = inject(FileDownloadsService);
  private aboutService = inject(AboutService);
  techStack$: Observable<TechStack[]> = this.aboutService.getTechStackAsync();
  skills$: Observable<Skill[]>;
  techCategoryEnum = TechCategory;

  downloadResumen(): void {
    this.downloadsServices.download('/assets/doc/Jesus-Duarte-Resumen.pdf')
      .subscribe(blob => {
        const a = document.createElement('a')
        const objectUrl = URL.createObjectURL(blob)
        a.href = objectUrl
        a.download = 'JesusDuarteResumen.pdf';
        a.click();
        URL.revokeObjectURL(objectUrl);
      });
  }

}
