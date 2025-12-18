import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

export interface TemplateModel {
    id: string;
    name: string;
    body: string;
    schema?: { fields: any[] };
    formValues?: any;
    attachments?: any;
    published?: boolean;
}

@Injectable({ providedIn: 'root' })
export class TemplateService {

    private base = 'http://localhost:3000';
    private _list$ = new BehaviorSubject<TemplateModel[]>([]);
    list$ = this._list$.asObservable();

    constructor(private http: HttpClient) { }

    loadList(): Observable<TemplateModel[]> {
        return this.http.get<TemplateModel[]>(`${this.base}/templates`)
            .pipe(tap(list => this._list$.next(list)));
    }

    getOne(id: string): Observable<TemplateModel> {
        return this.http.get<TemplateModel>(`${this.base}/templates/${id}`);
    }

    create(template: Partial<TemplateModel>) {
        return this.http.post<TemplateModel>(`${this.base}/templates`, template);
    }

    update(id: string, data: any) {
        return this.http.patch<TemplateModel>(`${this.base}/templates/${id}`, data);
    }

    delete(id: string) {
        const updated = this._list$.value.filter(t => t.id !== id);
        this._list$.next(updated);
        return this.http.delete(`${this.base}/templates/${id}`);
    }

    upload(formData: FormData) {
        return this.http.post<{ url: string }>(`${this.base}/upload`, formData);
    }
}
