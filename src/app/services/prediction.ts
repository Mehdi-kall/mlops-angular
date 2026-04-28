import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PredictionService {
  private apiUrl = 'http://localhost:8000';

  constructor(private http: HttpClient) {}

  classify(data: any[]): Observable<any> {
    return this.http.post(`${this.apiUrl}/predict/classification`, { data });
  }

  regress(data: any[]): Observable<any> {
    return this.http.post(`${this.apiUrl}/predict/regression`, { data });
  }

  cluster(data: any[]): Observable<any> {
    return this.http.post(`${this.apiUrl}/predict/clustering`, { data });
  }

  timeseries(data: any[]): Observable<any> {
    return this.http.post(`${this.apiUrl}/predict/timeseries`, { data });
  }

  saveResult(payload: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/results/save`, payload);
  }

  triggerETL(): Observable<any> {
    return this.http.post(`${this.apiUrl}/run/etl`, {});
  }

  getETLStatus(dagRunId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/run/etl/status/${dagRunId}`);
  }

  getHistory(userId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/results/history/${userId}`);
  }
}
