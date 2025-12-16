
import { Routes } from '@angular/router';
import { TemplateListComponent } from '../template-list/template-list.component';
import { TemplateEditorComponent } from '../template-editor/template-editor.component';
import { TemplatePreviewComponent } from '../template-preview/template-preview.component';

export const routes: Routes = [
  { path: '', redirectTo: 'templates', pathMatch: 'full' },

  // Template list
  { path: 'templates', component: TemplateListComponent },

  // Editor for new template
  { path: 'templates/new/edit', component: TemplateEditorComponent },

  // Editor for existing template
  { path: 'templates/:id/edit', component: TemplateEditorComponent },

  // Preview template
  { path: 'templates/:id/preview', component: TemplatePreviewComponent },

  { path: '**', redirectTo: 'templates' }
];
