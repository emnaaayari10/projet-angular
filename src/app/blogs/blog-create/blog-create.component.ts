import { Component, OnInit } from '@angular/core';
import { BlogPost } from '../../types/interface';
import { BlogService } from '../../services/blog.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-blog-create',
  standalone: false,
  templateUrl: './blog-create.component.html',
  styleUrl: './blog-create.component.css'
})
export class BlogCreateComponent  implements OnInit {

   blogPost: Partial<BlogPost> = {
    title: '',
    content: '',
    imageUrl: '',
    author: '',
    tags: []
  };

  tagsString = '';
  isEditing = false;
  isSubmitting = false;
  postId: number | null = null;
  isUploadingImage = false;

  constructor(
    private blogService: BlogService,
    private router: Router,
    private route: ActivatedRoute
  ){}

  ngOnInit(): void {
  this.postId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.postId) {
      this.isEditing = true;
      const existingPost = this.blogService.getBlogPostById(this.postId);
      if (existingPost) {
        this.blogPost = { ...existingPost };
        this.tagsString = existingPost.tags.join(', ');
      }
    }
  }
  

   onSubmit(): void {

     if (this.isSubmitting) return;

    this.isSubmitting = true;

    // Parse tags from string
    this.blogPost.tags = this.tagsString
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0);

    if (this.isEditing && this.postId) {
      this.blogService.updateBlogPost(this.postId, this.blogPost as BlogPost);
    } else {
      this.blogService.createBlogPost(this.blogPost as BlogPost);
    }

    setTimeout(() => {
      this.isSubmitting = false;
      this.router.navigate(['/admin/blogs']);
    }, 500);
  }

    onImageFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.isUploadingImage = true;
    
      const reader = new FileReader();
      reader.onload = (e: any) => {
        setTimeout(() => {
      this.blogPost.imageUrl = e.target.result;
      this.isUploadingImage = false;

        }, 1500); // Simulate upload delay
      };
      reader.readAsDataURL(file);
    }
  }

  onCancel(): void {
    this.router.navigate(['/admin/blogs']);
  }

  removeImage(): void {
    this.blogPost.imageUrl = '';
  }

}
