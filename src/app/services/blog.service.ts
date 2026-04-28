import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { BlogPost, Comment, SortOption } from '../types/interface';

@Injectable({
  providedIn: 'root'
})
export class BlogService {

  private blogPostsSubject = new BehaviorSubject<BlogPost[]>(this.getMockBlogPosts());

  blogPosts$ = this.blogPostsSubject.asObservable();

  getBlogPosts(): Observable<BlogPost[]> {
    return this.blogPosts$;
  }

  getBlogPostById(id: number): BlogPost | undefined {
    return this.blogPostsSubject.value.find(post => post.id === id);
  }



  private getMockBlogPosts(): BlogPost[] {
    return [
      {
        id: 1,
        title: 'The Ultimate Guide to Pet Adoption',
        content: `Adopting a pet is one of the most rewarding experiences you can have. Not only are you giving a loving animal a second chance at happiness, but you're also gaining a loyal companion who will bring joy to your life for years to come.

Before you adopt, it's important to consider what type of pet would be the best fit for your lifestyle. Do you have enough time to walk a dog multiple times a day? Are you prepared for the grooming needs of a long-haired cat? These are all important questions to ask yourself.

When you visit a shelter, take your time getting to know the animals. Many pets may seem shy at first, but with a little patience, their true personalities will shine through. Don't be afraid to ask the shelter staff about the pet's history, temperament, and any special needs they might have.

Remember, adoption is a long-term commitment. Pets can live for 10-20 years or more, so make sure you're ready for that responsibility. But if you are, the love and companionship you'll receive in return is immeasurable.`,
        imageUrl: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=800',
        author: 'Dr. Sarah Mitchell',
        datePublished: new Date('2024-01-15'),
        likes: 45,
        comments: [
          {
            id: 1,
            userId: 1,
            userName: 'John Smith',
            content: 'Great article! This really helped me prepare for adopting my first pet.',
            datePosted: new Date('2024-01-16')
          },
          {
            id: 2,
            userId: 2,
            userName: 'Lisa Brown',
            content: 'Thank you for the helpful tips. I\'m planning to adopt a cat next month.',
            datePosted: new Date('2024-01-18')
          }
        ],
        tags: ['adoption', 'pets', 'guide'],
        status: 'approved'
      },
      {
        id: 2,
        title: 'Understanding Your Pet\'s Behavior',
        content: `Every pet has their own unique personality and way of communicating. Learning to understand your pet's behavior is crucial for building a strong bond and ensuring their well-being.

Dogs communicate through body language, vocalizations, and behavior patterns. A wagging tail doesn't always mean happiness - the position and speed of the wag can tell you a lot about your dog's emotional state. Similarly, cats have their own complex communication system involving purring, meowing, and body postures.

It's important to be patient when your pet is adjusting to a new environment. Many adopted pets may have experienced trauma or neglect, and it can take time for them to feel secure in their new home. Consistency, positive reinforcement, and lots of love are key to helping them adjust.

If you notice any concerning behavioral changes, don't hesitate to consult with a veterinarian or animal behaviorist. Sometimes what appears to be a behavioral issue could actually be a sign of an underlying health problem.`,
        imageUrl: 'https://images.pexels.com/photos/416160/pexels-photo-416160.jpeg?auto=compress&cs=tinysrgb&w=800',
        author: 'Mark Johnson',
        datePublished: new Date('2024-01-20'),
        likes: 32,
        comments: [
          {
            id: 3,
            userId: 3,
            userName: 'Amy Davis',
            content: 'This explains so much about my cat\'s behavior. Very informative!',
            datePosted: new Date('2024-01-21')
          }
        ],
        tags: ['behavior', 'training', 'pets'],
        status: 'rejected'
      },
      {
        id: 3,
        title: 'Creating a Pet-Friendly Home',
        content: `Making your home safe and comfortable for your new pet is essential for their well-being and your peace of mind. Whether you're adopting a dog, cat, or other animal, there are several important steps you should take to pet-proof your space.

Start by getting down to your pet's level - literally. Crawl around your home and look for potential hazards from their perspective. Electrical cords, small objects that could be swallowed, toxic plants, and cleaning supplies should all be secured or removed.

Create designated spaces for your pet, including a comfortable sleeping area, feeding station, and play zone. Cats will need a litter box in a quiet, accessible location, while dogs will need easy access to the outdoors for bathroom breaks.

Consider your pet's specific needs when setting up their space. Older pets may need softer bedding and easier access to food and water, while younger, more energetic pets may need more durable toys and furniture protection.

Don't forget about mental stimulation! Puzzle toys, scratching posts for cats, and interactive games can help keep your pet entertained and prevent destructive behavior.`,
        imageUrl: 'https://images.pexels.com/photos/1170986/pexels-photo-1170986.jpeg?auto=compress&cs=tinysrgb&w=800',
        author: 'Jennifer Lee',
        datePublished: new Date('2024-01-25'),
        likes: 28,
        comments: [],
        tags: ['home', 'safety', 'preparation'],
        status: 'pending'
      }
    ];
  }

  getFilteredBlogPosts(searchTerm: string = '', sortBy: SortOption = 'newest', statusFilter = 'all'): Observable<BlogPost[]> {
    return this.blogPosts$.pipe(
      map(posts => {
        let filteredPosts = posts;

        if (statusFilter !== 'all') {
          filteredPosts = filteredPosts.filter(post => post.status === statusFilter);
        }

        // Filter by search term
        if (searchTerm) {
          const term = searchTerm.toLowerCase();
          filteredPosts = filteredPosts.filter(post =>
            post.title.toLowerCase().includes(term) ||
            post.content.toLowerCase().includes(term) ||
            post.author.toLowerCase().includes(term) 
          );
        }

        // Sort posts
        switch (sortBy) {
          case 'newest':
            filteredPosts.sort((a, b) => new Date(b.datePublished).getTime() - new Date(a.datePublished).getTime());
            break;
          case 'most-liked':
            filteredPosts.sort((a, b) => b.likes - a.likes);
            break;
        }

        return filteredPosts;
      })
    );
  }

  createBlogPost(postData: BlogPost): void {
    const posts = this.blogPostsSubject.value;
    const newPost: BlogPost = {
      ...postData,
      id: Math.max(...posts.map(p => p.id), 0) + 1,
      datePublished: new Date(),
      likes: 0,
      comments: [],
      status: 'pending'
    };
    this.blogPostsSubject.next([...posts, newPost]);
  }

  updateBlogPost(id: number, postData: BlogPost): void {
    const posts = this.blogPostsSubject.value;
    const index = posts.findIndex(p => p.id === id);
    if (index !== -1) {
      posts[index] = { ...posts[index], ...postData };
      this.blogPostsSubject.next([...posts]);
    }
  }

  updateBlogPostStatus(id: number, status: 'pending' | 'approved' | 'rejected'): void {
    const posts = this.blogPostsSubject.value;
    const post = posts.find(p => p.id === id);
    if (post) {
      post.status = status;
      this.blogPostsSubject.next([...posts]);
    }
  }

  deleteBlogPost(id: number): void {
    const posts = this.blogPostsSubject.value;
    const post = posts.find(p => p.id === id);
    const filteredPosts = posts.filter(p => p.id !== id);
    this.blogPostsSubject.next(filteredPosts);
  }

  likeBlogPost(postId: number): void {
    const posts = this.blogPostsSubject.value;
    const post = posts.find(p => p.id === postId);
    if (post) {
      post.likes++;
      this.blogPostsSubject.next([...posts]);
    }
  }

  addComment(postId: number, comment: Comment): void {
    const posts = this.blogPostsSubject.value;
    const post = posts.find(p => p.id === postId);
    if (post) {
      post.comments.push(comment);
      this.blogPostsSubject.next([...posts]);
    }
  }
}
