import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BlogService } from '../../services/blog.service';
import { BlogPost, Comment } from '../../types/interface';
import { KeycloackService } from '../../services/keycloack.service';
import { ReportsService } from '../../services/reports.service';

@Component({
  selector: 'app-blog-detail',
  standalone: false,
  templateUrl: './blog-detail.component.html',
  styleUrl: './blog-detail.component.css'
})
export class BlogDetailComponent {
    blogPost: BlogPost | undefined;
  newComment = '';
  isSubmitting = false;
   showReportModal = false;
    reportReason = '';
      reportDescription = '';


  constructor(
    private route: ActivatedRoute,
    private blogService: BlogService,
    private keyCloakService: KeycloackService,
    private reportService: ReportsService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.blogPost = this.blogService.getBlogPostById(id);
  }

  submitReport(): void {
    
    this.reportService.createReport({
      type: 'blog',
      itemId: this.blogPost!.id,
      itemTitle: this.blogPost!.title,
      reporterId: parseInt( this.keyCloakService.profile!.id),
      reporterName: this.keyCloakService.profile?.firstName + ' ' + this.keyCloakService.profile?.lastName,
      reason: this.reportReason,
      description: this.reportDescription
    });

    this.showReportModal = false;
    this.reportReason = '';
    this.reportDescription = '';
  }

   likeBlogPost(): void {
    this.blogService.likeBlogPost(this.blogPost!.id);
  }

  addComment(): void {
    
    this.isSubmitting = true;
    
    const comment: Comment = {
      id: Date.now(),
      userId:  parseInt( this.keyCloakService.profile!.id),
      userName: this.keyCloakService.profile?.firstName + ' ' + this.keyCloakService.profile?.lastName,
      content: this.newComment,
      datePosted: new Date()
    };
    
    this.blogService.addComment(this.blogPost!.id, comment);
    this.newComment = '';
    this.isSubmitting = false;
  }
}
