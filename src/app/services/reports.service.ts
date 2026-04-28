import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Report } from '../types/interface';

@Injectable({
  providedIn: 'root'
})
export class ReportsService {

  private reportsSubject = new BehaviorSubject<Report[]>(this.getMockReports());

  reports$ = this.reportsSubject.asObservable();

  getReports(): Observable<Report[]> {
    return this.reports$;
  }

  createReport(reportData: Omit<Report, 'id' | 'dateReported' | 'status'>): void {
    const reports = this.reportsSubject.value;
    const newReport: Report = {
      ...reportData,
      id: Math.max(...reports.map(r => r.id), 0) + 1,
      dateReported: new Date(),
      status: 'pending'
    };
    this.reportsSubject.next([...reports, newReport]);
  }

  updateReportStatus(id: number, status: 'pending' | 'reviewed' | 'resolved'): void {
    const reports = this.reportsSubject.value;
    const report = reports.find(r => r.id === id);
    if (report) {
      report.status = status;
      this.reportsSubject.next([...reports]);
    }
  }

  deleteReport(id: number): void {
    const reports = this.reportsSubject.value;
    const filteredReports = reports.filter(r => r.id !== id);
    this.reportsSubject.next(filteredReports);
  }

  getReportsByStatus(status: 'pending' | 'reviewed' | 'resolved' | 'all'): Observable<Report[]> {
    return new Observable(observer => {
      this.reports$.subscribe(reports => {
        if (status === 'all') {
          observer.next(reports);
        } else {
          observer.next(reports.filter(report => report.status === status));
        }
      });
    });
  }

  private getMockReports(): Report[] {
    return [
      {
        id: 1,
        type: 'pet',
        itemId: 1,
        itemTitle: 'Buddy - Golden Retriever',
        reporterId: 2,
        reporterName: 'Jane Smith',
        reason: 'inappropriate',
        description: 'The description contains inappropriate language that is not suitable for a family-friendly platform.',
        dateReported: new Date('2024-01-20'),
        status: 'pending'
      },
      {
        id: 2,
        type: 'blog',
        itemId: 2,
        itemTitle: 'Understanding Your Pet\'s Behavior',
        reporterId: 3,
        reporterName: 'Mike Johnson',
        reason: 'misinformation',
        description: 'This blog post contains incorrect information about pet behavior that could be harmful if followed.',
        dateReported: new Date('2024-01-18'),
        status: 'reviewed'
      },
      {
        id: 3,
        type: 'pet',
        itemId: 3,
        itemTitle: 'Max - German Shepherd',
        reporterId: 4,
        reporterName: 'Sarah Davis',
        reason: 'fake',
        description: 'I believe this is a fake listing. The photos appear to be stock images and the contact information seems suspicious.',
        dateReported: new Date('2024-01-15'),
        status: 'resolved'
      },
      {
        id: 4,
        type: 'blog',
        itemId: 1,
        itemTitle: 'The Ultimate Guide to Pet Adoption',
        reporterId: 5,
        reporterName: 'Tom Wilson',
        reason: 'spam',
        description: 'This post seems to be promoting a specific pet store rather than providing genuine adoption advice.',
        dateReported: new Date('2024-01-22'),
        status: 'pending'
      }
    ];
  }
}
