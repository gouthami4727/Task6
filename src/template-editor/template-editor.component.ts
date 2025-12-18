

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { TemplateService, TemplateModel } from '../services/template.service';
import { RichTextComponent } from '../shared/rich-text/rich-text.component';
 
@Component({
  selector: 'app-template-editor',
  standalone: true,
  imports: [CommonModule, FormsModule, RichTextComponent],
  templateUrl: './template-editor.component.html',
  styleUrls: ['./template-editor.component.scss']
})
export class TemplateEditorComponent implements OnInit {
 
  template!: TemplateModel;
  loading = true;
  saving = false;
 
  form = {
    candidateName: '',
    joiningDate: '',
    skills: [] as string[],
    employmentType: '',
    resumeUrl: '',
    resumeName: ''
  };
 
  skillsList = ['Angular','Html','Css', 'React', 'Java', 'Spring Boot', 'Node.js'];
 
  constructor(private ts: TemplateService, private router: Router, private route: ActivatedRoute) { }
 
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.ts.getOne(id).subscribe({
      next: tpl => {
        this.template = tpl;
        if (tpl.formValues) this.form = { ...tpl.formValues };
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }
 
  addSkill(skill: string) {
    if (!skill) return;
    if (!this.form.skills.includes(skill)) this.form.skills.push(skill);
  }
 
  removeSkill(skill: string) {
    this.form.skills = this.form.skills.filter(s => s !== skill);
  }
 
  uploadProgress = 0;
uploading = false;
selectedFile: File | null = null;
 
onResumeUpload(event: Event) {
  const input = event.target as HTMLInputElement;
  if (!input.files || input.files.length === 0) return;
 
  this.selectedFile = input.files[0];
  this.startFakeUpload();
}
 
startUpload() {
  if (!this.selectedFile) return;
 
  this.uploading = true;
  this.uploadProgress = 0;
 
  const interval = setInterval(() => {
    this.uploadProgress += 10;
 
    if (this.uploadProgress >= 100) {
      clearInterval(interval);
 
      this.uploading = false;
      this.form.resumeUrl =
        `https://fake-gcs-bucket.storage/${this.selectedFile?.name}`;
    }
  }, 300);
}
 
 
startFakeUpload() {
  if (!this.selectedFile) return;
 
  this.uploading = true;
  this.uploadProgress = 0;
 
  const interval = setInterval(() => {
    this.uploadProgress += 10;
 
    if (this.uploadProgress >= 100) {
      clearInterval(interval);
 
      // Upload completed
      this.uploading = false;
      this.form.resumeUrl =
        `https://fake-gcs-bucket.storage/${this.selectedFile?.name}`;
    }
  }, 300);
}
 
 
  saveTemplate() {
    this.saving = true;
    this.template.formValues = { ...this.form };
    this.ts.update(this.template.id!, this.template).subscribe({
      next: () => { this.saving = false; alert('Template saved!'); },
      error: () => { this.saving = false; alert('Save failed!'); }
    });
  }
 
  previewTemplate() {
    if (!this.template.id) return alert('Please save template first.');
    this.router.navigate([`/templates/${this.template.id}/preview`]);
  }
}
 
 