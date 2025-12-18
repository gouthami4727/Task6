import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { TemplateService, TemplateModel } from '../services/template.service';

@Component({
  selector: 'app-template-preview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './template-preview.component.html',
  styleUrls: ['./template-preview.component.scss']
})
export class TemplatePreviewComponent implements OnInit {

  template!: TemplateModel;
  loading = true;

  candidate = {
    candidateName: '',
    joiningDate: '',
    skills: [] as string[],
    employmentType: '',
    resumeUrl: '',
    resumeName: ''
  };

  constructor(private route: ActivatedRoute, private ts: TemplateService) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.ts.getOne(id).subscribe({
      next: tpl => {
        this.template = tpl;
        if (tpl.formValues) this.candidate = { ...tpl.formValues };
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }
}
