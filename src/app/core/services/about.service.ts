import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { TechStack } from '@core/models/tech-stack';
import { map, switchMap } from 'rxjs/operators';
import { SkillsService } from './skills/skills.service';
import { TECH_CATEGORY_JSON } from '@core/endpoints';

@Injectable({
  providedIn: 'root'
})
export class AboutService {
  private http = inject(HttpClient);
  private skills = inject(SkillsService)

  getTechStackAsync() {
    return this.skills.getSkillsLocal()
      .pipe(switchMap((skills) => this.http.get<TechStack[]>(TECH_CATEGORY_JSON)
        .pipe(map((TechCategory) => TechCategory.map(element => ({ ...element, skills }))))
      ))
  }
}
